const WHATSAPP_API_VERSION = "v24.0";

const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;

const WHATSAPP_API_URL =
  `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${PHONE_NUMBER_ID}/messages`;

export const sendWhatsAppTemplate = async ({
  to,
  templateName,
  languageCode = "en_US",
  bodyParameters = [],
}) => {
  if (!PHONE_NUMBER_ID) {
    throw new Error("WHATSAPP_PHONE_NUMBER_ID is not configured");
  }

  if (!ACCESS_TOKEN) {
    throw new Error("WHATSAPP_ACCESS_TOKEN is not configured");
  }

  if (!to) {
    throw new Error("WhatsApp recipient number is required");
  }

  if (!templateName) {
    throw new Error("WhatsApp template name is required");
  }

  const requestBody = {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: templateName,
      language: {
        code: languageCode,
      },
      ...(bodyParameters.length > 0 && {
        components: [
          {
            type: "body",
            parameters: bodyParameters.map((value) => ({
              type: "text",
              text: String(value),
            })),
          },
        ],
      }),
    },
  };

  console.log("WhatsApp API URL:", WHATSAPP_API_URL);
  console.log("WhatsApp request:", {
    to,
    templateName,
    languageCode,
    bodyParameters,
  });

  const response = await fetch(WHATSAPP_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("WhatsApp API error:", {
      status: response.status,
      statusText: response.statusText,
      data,
    });

    const metaError = data?.error;

    const errorMessage =
      metaError?.message ||
      data?.message ||
      "Failed to send WhatsApp message";

    const error = new Error(errorMessage);

    error.status = response.status;
    error.metaError = metaError || data;

    throw error;
  }

  console.log("WhatsApp message sent successfully:", data);

  return data;
};