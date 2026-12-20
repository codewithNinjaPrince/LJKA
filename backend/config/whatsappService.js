const WHATSAPP_API_VERSION = "v24.0";

const normalizeRecipient = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  // Member profiles store Indian numbers as 10 digits; Meta requires the
  // country code but no plus sign for the Cloud API recipient field.
  return /^[6-9]\d{9}$/.test(digits) ? `91${digits}` : digits;
};

export const sendWhatsAppTemplate = async ({
  to,
  templateName,
  languageCode = "hi",
  namedBodyParameters = [],
  bodyParameters = [],
}) => {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = normalizeRecipient(to);

  if (!phoneNumberId) throw new Error("WHATSAPP_PHONE_NUMBER_ID is not configured");
  if (!accessToken) throw new Error("WHATSAPP_ACCESS_TOKEN is not configured");
  if (!recipient) throw new Error("WhatsApp recipient number is required");
  if (!templateName) throw new Error("WhatsApp template name is required");

  const payload = {
    messaging_product: "whatsapp",
    to: recipient,
    type: "template",
    template: {
      name: templateName,
      language: { code: languageCode },
      ...((namedBodyParameters.length > 0 || bodyParameters.length > 0) ? {
        components: [{
          type: "body",
          parameters: namedBodyParameters.length > 0
            ? namedBodyParameters.map(({ name, value }) => ({ type: "text", parameter_name: name, text: String(value) }))
            : bodyParameters.map((value) => ({ type: "text", text: String(value) })),
        }],
      } : {}),
    },
  };

  const response = await fetch(
    `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(result?.error?.message || "Failed to send WhatsApp message");
    error.status = response.status;
    error.metaError = result?.error || result;
    throw error;
  }

  return result;
};
