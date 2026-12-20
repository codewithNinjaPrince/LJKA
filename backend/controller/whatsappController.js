import { sendWhatsAppTemplate } from "../config/whatsappService.js";

export const verifyWhatsAppWebhook = (req, res) => {
  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
};

export const receiveWhatsAppWebhook = (req, res) => {
  // Always acknowledge Meta quickly
  return res.sendStatus(200);
};


// This is intentionally available only to a locally running backend. It uses
// the server's environment variables, so Meta credentials are never accepted
// from or returned to the browser/terminal request.
export const sendLocalPaymentPendingTemplateTest = async (req, res) => {
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    return res.sendStatus(404);
  }

  const to = String(req.body?.to || "").trim();
  const memberName = String(req.body?.memberName || "LJKA Member").trim() || "LJKA Member";
  const amount = String(req.body?.amount || process.env.VYAWASTHA_ANNUAL_AMOUNT || "251").trim();
  if (!to) {
    return res.status(400).json({ success: false, message: "WhatsApp number is required" });
  }

  try {
    await sendWhatsAppTemplate({
      to,
      templateName: "ljka_kyc_completion_payment_pending",
      languageCode: "hi",
      bodyParameters: [memberName, amount],
    });
    return res.json({ success: true, message: "Meta accepted the local KYC payment-template test" });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message || "Unable to send the welcome-template test",
    });
  }
};
