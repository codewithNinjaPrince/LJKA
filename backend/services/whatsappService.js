const WHATSAPP_API_VERSION = "v24.0";

const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;

const WHATSAPP_API_URL =
  `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${PHONE_NUMBER_ID}/messages`;

export const sendWhatsAppTemplate = async ({
  to,
  templateName,
  languageCode = "en",
  bodyParameters = [],
}) => {
  if (!PHONE_NUMBER_ID) {
    throw new Error("WHATSAPP_PHONE_NUMBER_ID is not configured");
  }

  if (!ACCESS_TOKEN) {
    throw new Error("WHATSAPP_ACCESS_TOKEN is not configured");
  }

  const response = await fetch(WHATSAPP_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: templateName,
        language: {
          code: languageCode,
        },
        components:
          bodyParameters.length > 0
            ? [
                {
                  type: "body",
                  parameters: bodyParameters.map((value) => ({
                    type: "text",
                    text: String(value),
                  })),
                },
              ]
            : undefined,
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("WhatsApp API error:", data);

    throw new Error(
      data?.error?.message || "Failed to send WhatsApp message"
    );
  }

  console.log("WhatsApp message sent:", data);

  return data;
};