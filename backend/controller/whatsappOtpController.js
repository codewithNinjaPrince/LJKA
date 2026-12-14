export const testWhatsApp = async (req, res) => {
  try {
    const response = await fetch(
      `https://graph.facebook.com/v24.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("WhatsApp phone check error:", data);

      return res.status(response.status).json({
        success: false,
        message: data?.error?.message || "WhatsApp API error",
        error: data,
      });
    }

    return res.status(200).json({
      success: true,
      message: "WhatsApp production phone connected",
      data,
    });
  } catch (error) {
    console.error("WhatsApp phone check error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};