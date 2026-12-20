import User from "../models/userModel.js";
import { sendWhatsAppTemplate } from "../config/whatsappService.js";
import WhatsAppMessageLog from "../models/whatsAppMessageLogModel.js";

const PORTAL_PAYMENT_URL = "https://www.ljka.in/user/vyawastha-shulk";
const PAYMENT_SUCCESS_TEMPLATE = "ljka_payment_success";
const formatDate = (date) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata" }).format(new Date(date));
const maskMobile = (mobile) => {
  const digits = String(mobile || "").replace(/\D/g, "");
  return digits.length >= 4 ? `******${digits.slice(-4)}` : "";
};

const sendOnce = async ({ user, statusField, sentAtField, errorField, templateName, parameters }) => {
  if (!user?.whatsappConsentAcceptedAt) return false;
  const claimed = await User.findOneAndUpdate({ _id: user._id, [statusField]: { $in: ["not_sent", null] } }, { $set: { [statusField]: "attempted", [errorField]: "" } }, { new: true });
  if (!claimed) return false;
  const values = parameters(claimed).map(String);
  const log = await WhatsAppMessageLog.create({ userId: claimed._id, memberName: claimed.fullName, memberId: claimed.memberId, recipientMasked: maskMobile(claimed.mobile), templateName, languageCode: "hi", parameters: values, status: "requested", requestedAt: new Date() });
  try {
    const result = await sendWhatsAppTemplate({ to: claimed.mobile, templateName, languageCode: "hi", bodyParameters: values });
    await User.updateOne({ _id: claimed._id }, { $set: { [statusField]: "accepted", [sentAtField]: new Date(), [errorField]: "" } });
    await WhatsAppMessageLog.updateOne({ _id: log._id }, { $set: { status: "accepted", sentAt: new Date(), metaMessageId: result?.messages?.[0]?.id || "" } });
    return true;
  } catch (error) {
    console.error("WhatsApp membership template request failed");
    await User.updateOne({ _id: claimed._id }, { $set: { [statusField]: "failed", [errorField]: String(error.message || "Unable to send").slice(0, 500) } });
    await WhatsAppMessageLog.updateOne({ _id: log._id }, { $set: { status: "failed", error: String(error.message || "Unable to send").slice(0, 500) } });
    return false;
  }
};

export const sendKycPaymentPendingMessageOnce = (user, amount) => sendOnce({ user, statusField: "whatsappKycPaymentPendingStatus", sentAtField: "whatsappKycPaymentPendingSentAt", errorField: "whatsappKycPaymentPendingError", templateName: "ljka_kyc_completion_payment_pending", parameters: (member) => [member.fullName, String(amount)] });

export const sendMembershipActivatedMessageOnce = (user, amount) => sendOnce({ user, statusField: "whatsappMembershipActivatedStatus", sentAtField: "whatsappMembershipActivatedSentAt", errorField: "whatsappMembershipActivatedError", templateName: PAYMENT_SUCCESS_TEMPLATE, parameters: (member) => [member.fullName, member.memberId, String(amount), formatDate(member.membershipStartDate), formatDate(member.membershipExpiresAt), PORTAL_PAYMENT_URL] });

const statusFieldForTemplate = (templateName) => templateName === "ljka_kyc_completion_payment_pending" ? "whatsappKycPaymentPendingStatus" : "whatsappMembershipActivatedStatus";

export const retryWhatsAppMessageLog = async (log) => {
  const user = await User.findById(log.userId);
  if (!user?.mobile) throw new Error("Member phone number is unavailable");
  const claimed = await WhatsAppMessageLog.updateOne({ _id: log._id, status: "failed" }, { $set: { status: "requested", error: "", requestedAt: new Date() }, $inc: { retryCount: 1 } });
  if (claimed.modifiedCount !== 1) throw new Error("This message is no longer available for retry");
  const templateName = log.templateName === "ljka_kyc_completion_payment_pending"
    ? log.templateName
    : PAYMENT_SUCCESS_TEMPLATE;
  try {
    const result = await sendWhatsAppTemplate({ to: user.mobile, templateName, languageCode: log.languageCode || "hi", bodyParameters: log.parameters });
    if (templateName !== log.templateName) await WhatsAppMessageLog.updateOne({ _id: log._id }, { $set: { templateName } });
    await WhatsAppMessageLog.updateOne({ _id: log._id }, { $set: { status: "accepted", sentAt: new Date(), metaMessageId: result?.messages?.[0]?.id || "", error: "" } });
    await User.updateOne({ _id: user._id }, { $set: { [statusFieldForTemplate(log.templateName)]: "accepted" } });
    return true;
  } catch (error) {
    await WhatsAppMessageLog.updateOne({ _id: log._id }, { $set: { status: "failed", error: String(error.message || "Unable to send").slice(0, 500) } });
    throw error;
  }
};

