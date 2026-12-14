import { sendWhatsAppTemplate } from "../services/whatsappService.js";

export const testWhatsApp = async (req, res) => {
  try {
    const { to } = req.body;

    if (!to) {
      return res.status(400).json({
        success: false,
        message: "WhatsApp number is required",
      });
    }

    const result = await sendWhatsAppTemplate({
      to,
      templateName: "hello_world",
      languageCode: "en_US",
    });

    return res.status(200).json({
      success: true,
      message: "WhatsApp test message sent",
      result,
    });
  } catch (error) {
    console.error("WhatsApp test error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};