// import { sendWhatsAppTemplate } from "../services/whatsappService.js";

// export const testWhatsApp = async (req, res) => {
//   try {
//     const { to } = req.body;

//     if (!to) {
//       return res.status(400).json({
//         success: false,
//         message: "WhatsApp number is required",
//       });
//     }

//     const result = await sendWhatsAppTemplate({
//       to,
//       templateName: "kyc_completed_payment",
//       languageCode: "en_US",
//       bodyParameters: [
//         "Prince",
//         "LJKA12345",
//       ],
//     });

//     return res.status(200).json({
//       success: true,
//       message: "KYC payment template sent",
//       result,
//     });
//   } catch (error) {
//     console.error("WhatsApp template test error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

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
      templateName: "kyc_completed_payment",
      languageCode: "en_US",
      bodyParameters: [
        "Prince",
        "LJKA12345",
      ],
    });

    return res.status(200).json({
      success: true,
      message: "KYC payment template sent",
      result,
    });
  } catch (error) {
    console.error("WhatsApp template test error:", error);

    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      metaError: error.metaError || null,
    });
  }
};