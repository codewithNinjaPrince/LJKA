import User from "../models/userModel.js";
import { sendWhatsAppTemplate } from "../config/whatsappService.js";

// Atomically claims a single Meta send. Once claimed, this is never retried
// automatically, which protects members from duplicate welcome messages.
export const sendWelcomeMessageOnce = async (user) => {
  if (!user?.kycCompleted || !user?.whatsappConsentAcceptedAt) return false;

  const claimed = await User.findOneAndUpdate(
    { _id: user._id, whatsappWelcomeMessageStatus: { $in: ["not_sent", null] } },
    { $set: { whatsappWelcomeMessageStatus: "attempted", whatsappWelcomeMessageAttemptedAt: new Date() } },
    { new: true }
  );
  if (!claimed) return false;

  try {
    const result = await sendWhatsAppTemplate({
      to: claimed.mobile,
      templateName: "ljka_welcome",
      languageCode: "hi",
      namedBodyParameters: [{ name: "member_name", value: claimed.fullName }],
    });
    await User.updateOne(
      { _id: claimed._id },
      { $set: { whatsappWelcomeMessageStatus: "accepted", whatsappWelcomeMessageSentAt: new Date(), whatsappWelcomeMessageId: result?.messages?.[0]?.id || "", whatsappWelcomeMessageError: "" } }
    );
    return true;
  } catch (error) {
    // Do not log personal contact data or Meta response payloads.
    console.error("WhatsApp welcome message request failed");
    await User.updateOne(
      { _id: claimed._id },
      { $set: { whatsappWelcomeMessageStatus: "failed", whatsappWelcomeMessageError: String(error.message || "Unable to send").slice(0, 500) } }
    );
    return false;
  }
};
