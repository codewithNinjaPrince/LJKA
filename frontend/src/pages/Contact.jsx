import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaShieldAlt,
  FaSpinner,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";
import { toastError, toastSuccess } from "../utils/toast";

// ======================================================
// CONTACT PAGE TRANSLATIONS
// ======================================================

const CONTACT_CONTENT = {
  en: {
    // Hero
    getInTouch: "Get in Touch",
    heroTitle: "We are here to help you.",
    heroDescription:
      "Have a question about LJKA, membership, Sahyog, or any other support? Send us your query and our team will assist you.",

    // Contact options
    callUs: "Call Us",
    callDescription: "Speak with our support team.",

    emailUs: "Email Us",
    emailDescription: "Send us your question or query.",

    whatsappChannel: "WhatsApp Channel",
    whatsappDescription:
      "Follow the official LJKA WhatsApp Channel.",
    joinChannel: "Join LJKA Channel",

    // Form information
    sendMessageTitle: "Send us a message",
    sendMessageDescription:
      "Share your query with us. Our team will review your message and get back to you as soon as possible.",

    messageMatters: "Your message matters",
    contactDetailsNote:
      "Please provide correct contact details so our team can respond to your query.",

    requiredBefore: "Fields marked with",
    requiredAfter: "are required.",

    // Form fields
    fullName: "Full Name",
    namePlaceholder: "Enter your name",

    mobileNumber: "Mobile Number",
    orEmail: "(or email)",
    phonePlaceholder: "10-digit mobile number",

    emailAddress: "Email Address",
    orMobile: "(or mobile)",
    emailPlaceholder: "Enter your email",

    subject: "Subject",
    subjectPlaceholder: "What is your query about?",

    message: "Your Message",
    messagePlaceholder: "Write your message here...",

    requiredNote:
      "Required fields must be completed and please provide at least one contact method.",

    sendButton: "Send Message",
    sending: "Sending...",

    // Validation messages
    nameRequired: "Please enter your full name",
    nameInvalid: "Please enter a valid name",

    contactRequired:
      "Please provide either a mobile number or email address",

    phoneInvalid:
      "Please enter a valid 10-digit mobile number",

    emailInvalid:
      "Please enter a valid email address",

    subjectRequired:
      "Please enter the subject of your query",

    subjectShort:
      "Subject must contain at least 3 characters",

    messageRequired: "Please write your message",

    messageShort:
      "Please provide more details in your message",

    // API messages
    success:
      "Your message has been sent successfully!",

    failed:
      "Failed to send your message. Please try again.",

    generalError:
      "Something went wrong. Please try again later.",

    // Accessibility
    whatsappAria: "Open LJKA WhatsApp Channel",
    instagramAria: "Open LJKA Instagram",
    facebookAria: "Open LJKA Facebook Page",
  },

  hi: {
    // Hero
    getInTouch: "संपर्क करें",
    heroTitle: "हम आपकी सहायता के लिए हैं।",
    heroDescription:
      "क्या आपको LJKA, सदस्यता, सहयोग या किसी अन्य विषय में सहायता चाहिए? अपनी समस्या या प्रश्न हमें भेजें, हमारी टीम आपकी सहायता करेगी।",

    // Contact options
    callUs: "हमें कॉल करें",
    callDescription: "हमारी सहायता टीम से बात करें।",

    emailUs: "हमें ईमेल करें",
    emailDescription: "अपना प्रश्न या जानकारी हमें भेजें।",

    whatsappChannel: "व्हाट्सऐप चैनल",
    whatsappDescription:
      "LJKA के आधिकारिक व्हाट्सऐप चैनल को फॉलो करें।",
    joinChannel: "LJKA चैनल से जुड़ें",

    // Form information
    sendMessageTitle: "हमें संदेश भेजें",
    sendMessageDescription:
      "अपना प्रश्न या समस्या हमारे साथ साझा करें। हमारी टीम आपके संदेश की समीक्षा करके जल्द से जल्द आपसे संपर्क करेगी।",

    messageMatters: "आपका संदेश हमारे लिए महत्वपूर्ण है",
    contactDetailsNote:
      "कृपया सही संपर्क जानकारी दें, ताकि हमारी टीम आपके प्रश्न का उत्तर दे सके।",

    requiredBefore: "चिह्नित",
    requiredAfter: "वाले फ़ील्ड अनिवार्य हैं।",

    // Form fields
    fullName: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",

    mobileNumber: "मोबाइल नंबर",
    orEmail: "(या ईमेल)",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर",

    emailAddress: "ईमेल पता",
    orMobile: "(या मोबाइल)",
    emailPlaceholder: "अपना ईमेल पता दर्ज करें",

    subject: "विषय",
    subjectPlaceholder: "आपका प्रश्न किस विषय में है?",

    message: "आपका संदेश",
    messagePlaceholder: "अपना संदेश यहाँ लिखें...",

    requiredNote:
      "अनिवार्य फ़ील्ड भरें और संपर्क के लिए मोबाइल नंबर या ईमेल में से कम से कम एक जानकारी दें।",

    sendButton: "संदेश भेजें",
    sending: "भेजा जा रहा है...",

    // Validation messages
    nameRequired: "कृपया अपना पूरा नाम दर्ज करें",
    nameInvalid: "कृपया एक मान्य नाम दर्ज करें",

    contactRequired:
      "कृपया मोबाइल नंबर या ईमेल पता दर्ज करें",

    phoneInvalid:
      "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें",

    emailInvalid:
      "कृपया एक मान्य ईमेल पता दर्ज करें",

    subjectRequired:
      "कृपया अपने प्रश्न का विषय दर्ज करें",

    subjectShort:
      "विषय में कम से कम 3 अक्षर होने चाहिए",

    messageRequired: "कृपया अपना संदेश लिखें",

    messageShort:
      "कृपया अपने संदेश में अधिक जानकारी दें",

    // API messages
    success:
      "आपका संदेश सफलतापूर्वक भेज दिया गया है!",

    failed:
      "आपका संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें।",

    generalError:
      "कुछ गलत हो गया। कृपया बाद में पुनः प्रयास करें।",

    // Accessibility
    whatsappAria: "LJKA का व्हाट्सऐप चैनल खोलें",
    instagramAria: "LJKA का इंस्टाग्राम पेज खोलें",
    facebookAria: "LJKA का फेसबुक पेज खोलें",
  },
};

// ======================================================
// INITIAL FORM DATA
// ======================================================

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

// ======================================================
// CONTACT PAGE
// ======================================================

const Contact = () => {
  const { language } = useLanguage();

  const t = CONTACT_CONTENT[language] || CONTACT_CONTENT.hi;

  const [formData, setFormData] = useState({
    ...INITIAL_FORM_DATA,
  });

  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // ======================================================
  // HANDLE INPUT CHANGE
  // ======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        [name]: numericValue,
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "email" ? value : value.toUpperCase(),
    }));
  };

  // ======================================================
  // FORM VALIDATION
  // ======================================================

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name) {
      toastError(t.nameRequired);
      return false;
    }

    if (name.length < 2) {
      toastError(t.nameInvalid);
      return false;
    }

    // At least one contact method is required
    if (!email && !phone) {
      toastError(t.contactRequired);
      return false;
    }

    // Validate phone only if provided
    if (phone && !/^[6-9]\d{9}$/.test(phone)) {
      toastError(t.phoneInvalid);
      return false;
    }

    // Validate email only if provided
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      toastError(t.emailInvalid);
      return false;
    }

    if (!subject) {
      toastError(t.subjectRequired);
      return false;
    }

    if (subject.length < 3) {
      toastError(t.subjectShort);
      return false;
    }

    if (!message) {
      toastError(t.messageRequired);
      return false;
    }

    if (message.length < 10) {
      toastError(t.messageShort);
      return false;
    }

    return true;
  };

  // ======================================================
  // SUBMIT CONTACT FORM
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${backendUrl}/api/contact/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim().toUpperCase(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.subject.trim().toUpperCase(),
            message: formData.message.trim().toUpperCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || t.failed);
      }

      // Show success message in selected language
      toastSuccess(t.success);

      // Reset form
      setFormData({
        ...INITIAL_FORM_DATA,
      });
    } catch (error) {
      console.error("Contact form submission error:", error);

      toastError(error.message || t.generalError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--ljka-bg)]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="border-b border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-6 lg:px-8">
          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/25 bg-[var(--ljka-gold-light)]/45 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ljka-gold)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
                {t.getInTouch}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
              {t.heroTitle}
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
              {t.heroDescription}
            </p>

          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT OPTIONS
      ========================================================= */}

      <section className="mx-auto max-w-[1440px] px-5 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">

          {/* PHONE */}

          <a
            href="tel:+919194068237"
            className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
              <FaPhoneAlt />
            </div>

            <div className="min-w-0">
              <h3 className="text-base font-bold text-[var(--ljka-text)]">
                {t.callUs}
              </h3>

              <p className="mt-1 text-xs text-[var(--ljka-muted)]">
                {t.callDescription}
              </p>

              <p className="mt-1.5 text-sm font-semibold text-[var(--ljka-primary)]">
                +91 9194068234 · +91 9194068235 ·
                {" "}+91 9194068236 · +91 9194068237
              </p>
            </div>
          </a>

          {/* EMAIL */}

          <a
            href="mailto:support@ljka.in"
            className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-gold-light)]/55 text-[var(--ljka-gold-dark)] transition group-hover:bg-[var(--ljka-gold)] group-hover:text-[var(--ljka-primary)]">
              <FaEnvelope />
            </div>

            <div className="min-w-0">
              <h3 className="text-base font-bold text-[var(--ljka-text)]">
                {t.emailUs}
              </h3>

              <p className="mt-1 text-xs text-[var(--ljka-muted)]">
                {t.emailDescription}
              </p>

              <p className="mt-1.5 break-all text-sm font-semibold text-[var(--ljka-primary)]">
                support@ljka.in
              </p>
            </div>
          </a>

          {/* WHATSAPP CHANNEL */}

          <a
            href="https://whatsapp.com/channel/0029Vb9RkLj29757RHY52m39"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappAria}
            className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
              <FaWhatsapp />
            </div>

            <div className="min-w-0">
              <h3 className="text-base font-bold text-[var(--ljka-text)]">
                {t.whatsappChannel}
              </h3>

              <p className="mt-1 text-xs text-[var(--ljka-muted)]">
                {t.whatsappDescription}
              </p>

              <p className="mt-1.5 text-sm font-semibold text-[var(--ljka-primary)]">
                {t.joinChannel}
              </p>
            </div>
          </a>

        </div>
      </section>

      {/* =========================================================
          CONTACT FORM
      ========================================================= */}

      <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] shadow-[var(--ljka-shadow-md)] lg:grid-cols-[0.75fr_1.75fr]">

          {/* LEFT INFORMATION */}

          <div className="bg-[var(--ljka-primary-bg)] p-6 sm:p-7 lg:p-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--ljka-primary)] text-white">
              <FaShieldAlt />
            </div>

            <h2 className="mt-4 text-2xl font-bold text-[var(--ljka-primary)]">
              {t.sendMessageTitle}
            </h2>

            <p className="mt-3 text-sm leading-6 text-[var(--ljka-muted)]">
              {t.sendMessageDescription}
            </p>

            <div className="mt-6 border-t border-[var(--ljka-border)] pt-5">
              <div className="flex items-start gap-3">

                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ljka-gold-light)] text-xs text-[var(--ljka-gold-dark)]">
                  <FaShieldAlt />
                </div>

                <div>
                  <p className="text-sm font-bold text-[var(--ljka-text)]">
                    {t.messageMatters}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[var(--ljka-muted)]">
                    {t.contactDetailsNote}
                  </p>
                </div>

              </div>
            </div>

            <p className="mt-6 text-xs font-medium text-[var(--ljka-muted)]">
              {t.requiredBefore}{" "}
              <span className="font-bold text-red-500">*</span>{" "}
              {t.requiredAfter}
            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-7 lg:p-8"
          >

            {/* NAME + PHONE + EMAIL */}

            <div className="grid gap-4 md:grid-cols-3">

              {/* NAME */}

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]"
                >
                  {t.fullName}{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.namePlaceholder}
                  disabled={loading}
                  className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {/* PHONE */}

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]"
                >
                  {t.mobileNumber}{" "}

                  <span className="text-[var(--ljka-muted)]">
                    {t.orEmail}
                  </span>
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.phonePlaceholder}
                  inputMode="numeric"
                  maxLength={10}
                  disabled={loading}
                  className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]"
                >
                  {t.emailAddress}{" "}

                  <span className="text-[var(--ljka-muted)]">
                    {t.orMobile}
                  </span>
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.emailPlaceholder}
                  disabled={loading}
                  className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

            </div>

            {/* SUBJECT */}

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]"
              >
                {t.subject}{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder={t.subjectPlaceholder}
                disabled={loading}
                className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* MESSAGE */}

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]"
              >
                {t.message}{" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder={t.messagePlaceholder}
                disabled={loading}
                className="w-full resize-none rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm leading-6 text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* SUBMIT */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

              <p className="text-xs text-[var(--ljka-muted)]">
                <span className="font-bold text-red-500">*</span>{" "}
                {t.requiredNote}
              </p>

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex min-w-[170px] items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--ljka-primary-dark)] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    {t.sending}
                  </>
                ) : (
                  <>
                    {t.sendButton}

                    <FaPaperPlane className="text-xs transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

            </div>

          </form>
        </div>
      </section>

      {/* =========================================================
          SOCIAL MEDIA
      ========================================================= */}

      <section className="border-t border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-3 px-5 py-6 sm:px-6 lg:px-8">

          {/* INSTAGRAM */}

          <a
            href="https://www.instagram.com/ljk_association?stkn=MTNqZGwzYzlwcA%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.instagramAria}
            className="rounded-lg border border-[var(--ljka-border)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-primary)] hover:bg-[var(--ljka-primary)] hover:text-white"
          >
            <FaInstagram
              className="text-base"
              aria-hidden="true"
            />
          </a>

          {/* FACEBOOK */}

          <a
            href="https://www.facebook.com/share/1JXzuNSZmp/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.facebookAria}
            className="rounded-lg border border-[var(--ljka-border)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-primary)] hover:bg-[var(--ljka-primary)] hover:text-white"
          >
            <FaFacebookF
              className="text-base"
              aria-hidden="true"
            />
          </a>

        </div>
      </section>

    </main>
  );
};

export default Contact;

// import React, { useState } from "react";
// import {
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaPhoneAlt,
//   FaWhatsapp,
//   FaPaperPlane,
//   FaShieldAlt,
//   FaSpinner,
//   FaFacebookF,
//   FaInstagram,
// } from "react-icons/fa";
// import { toastError, toastSuccess } from "../utils/toast";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "phone") {
//       const numericValue = value.replace(/\D/g, "").slice(0, 10);

//       setFormData((prev) => ({
//         ...prev,
//         [name]: numericValue,
//       }));

//       return;
//     }

//     setFormData((prev) => ({
//       ...prev,
//         [name]: name === "email" ? value : value.toUpperCase(),
//     }));
//   };

//   const validateForm = () => {
//     const name = formData.name.trim();
//     const email = formData.email.trim();
//     const phone = formData.phone.trim();
//     const subject = formData.subject.trim();
//     const message = formData.message.trim();

//     if (!name) {
//       toastError("Please enter your full name");
//       return false;
//     }

//     if (name.length < 2) {
//       toastError("Please enter a valid name");
//       return false;
//     }

//     // At least one contact method is required
//     if (!email && !phone) {
//       toastError(
//         "Please provide either a mobile number or email address"
//       );
//       return false;
//     }

//     // Validate phone only if provided
//     if (phone && !/^[6-9]\d{9}$/.test(phone)) {
//       toastError("Please enter a valid 10-digit mobile number");
//       return false;
//     }

//     // Validate email only if provided
//     if (email && !/^\S+@\S+\.\S+$/.test(email)) {
//       toastError("Please enter a valid email address");
//       return false;
//     }

//     if (!subject) {
//       toastError("Please enter the subject of your query");
//       return false;
//     }

//     if (subject.length < 3) {
//       toastError("Subject must contain at least 3 characters");
//       return false;
//     }

//     if (!message) {
//       toastError("Please write your message");
//       return false;
//     }

//     if (message.length < 10) {
//       toastError("Please provide more details in your message");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     if (!validateForm()) return;

//     try {
//       setLoading(true);

//       const response = await fetch(
//         `${backendUrl}/api/contact/submit`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             name: formData.name.trim().toUpperCase(),
//             email: formData.email.trim(),
//             phone: formData.phone.trim(),
//             subject: formData.subject.trim().toUpperCase(),
//             message: formData.message.trim().toUpperCase(),
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Failed to send your message. Please try again."
//         );
//       }

//       toastSuccess(
//         data.message || "Your message has been sent successfully!"
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         subject: "",
//         message: "",
//       });
//     } catch (error) {
//       console.error("Contact form submission error:", error);

//       toastError(
//         error.message ||
//         "Something went wrong. Please try again later."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-[var(--ljka-bg)]">
//       {/* =========================================================
//           HERO
//       ========================================================= */}

//       <section className="border-b border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)]">
//         <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-6 lg:px-8">
//           <div className="max-w-4xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/25 bg-[var(--ljka-gold-light)]/45 px-3 py-1.5">
//               <span className="h-1.5 w-1.5 rounded-full bg-[var(--ljka-gold)]" />

//               <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
//                 Get in Touch
//               </span>
//             </div>

//             <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
//               We are here to help you.
//             </h1>

//             <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               Have a question about LJKA, membership, Sahyog, or any other
//               support? Send us your query and our team will assist you.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           CONTACT OPTIONS
//       ========================================================= */}

//       <section className="mx-auto max-w-[1440px] px-5 py-6 sm:px-6 lg:px-8">
//         <div className="grid gap-4 md:grid-cols-3">
//           {/* PHONE */}

//           <a
//             href="tel:+9194068237"
//             className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
//           >
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
//               <FaPhoneAlt />
//             </div>

//             <div>
//               <h3 className="text-base font-bold text-[var(--ljka-text)]">
//                 Call Us
//               </h3>

//               <p className="mt-1 text-xs text-[var(--ljka-muted)]">
//                 Speak with our support team.
//               </p>

//               <p className="mt-1.5 text-sm font-semibold text-[var(--ljka-primary)]">
//                 +91 9194068234 · +91 9194068235 · +91 9194068236 · +91 9194068237
//               </p>
//             </div>
//           </a>

//           {/* EMAIL */}

//           <a
//             href="mailto:support@ljka.in"
//             className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
//           >
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-gold-light)]/55 text-[var(--ljka-gold-dark)] transition group-hover:bg-[var(--ljka-gold)] group-hover:text-[var(--ljka-primary)]">
//               <FaEnvelope />
//             </div>

//             <div className="min-w-0">
//               <h3 className="text-base font-bold text-[var(--ljka-text)]">
//                 Email Us
//               </h3>

//               <p className="mt-1 text-xs text-[var(--ljka-muted)]">
//                 Send us your question or query.
//               </p>

//               <p className="mt-1.5 break-all text-sm font-semibold text-[var(--ljka-primary)]">
//                 support@ljka.in
//               </p>
//             </div>
//           </a>

//           {/* WHATSAPP CHANNEL */}
//           <a
//             href="https://whatsapp.com/channel/0029Vb9RkLj29757RHY52m39"
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-label="Open LJKA WhatsApp Channel"
//             className="group flex items-center gap-4 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] p-4 shadow-[var(--ljka-shadow-sm)] transition hover:-translate-y-0.5 hover:border-[var(--ljka-primary)]/30 hover:shadow-[var(--ljka-shadow-md)]"
//           >
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
//               <FaWhatsapp />
//             </div>
//             <div className="min-w-0">
//               <h3 className="text-base font-bold text-[var(--ljka-text)]">
//                 WhatsApp Channel
//               </h3>
//               <p className="mt-1 text-xs text-[var(--ljka-muted)]">
//                 Follow the official LJKA WhatsApp Channel.
//               </p>
//               <p className="mt-1.5 text-sm font-semibold text-[var(--ljka-primary)]">
//                 Join LJKA Channel
//               </p>
//             </div>
//           </a>
//         </div>
//       </section>

//       {/* =========================================================
//           CONTACT FORM
//       ========================================================= */}

//       <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-6 lg:px-8">
//         <div className="grid overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-[var(--ljka-card)] shadow-[var(--ljka-shadow-md)] lg:grid-cols-[0.75fr_1.75fr]">
//           {/* LEFT INFORMATION */}

//           <div className="bg-[var(--ljka-primary-bg)] p-6 sm:p-7 lg:p-8">
//             <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--ljka-primary)] text-white">
//               <FaShieldAlt />
//             </div>

//             <h2 className="mt-4 text-2xl font-bold text-[var(--ljka-primary)]">
//               Send us a message
//             </h2>

//             <p className="mt-3 text-sm leading-6 text-[var(--ljka-muted)]">
//               Share your query with us. Our team will review your message and
//               get back to you as soon as possible.
//             </p>

//             <div className="mt-6 border-t border-[var(--ljka-border)] pt-5">
//               <div className="flex items-start gap-3">
//                 <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ljka-gold-light)] text-xs text-[var(--ljka-gold-dark)]">
//                   <FaShieldAlt />
//                 </div>

//                 <div>
//                   <p className="text-sm font-bold text-[var(--ljka-text)]">
//                     Your message matters
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-[var(--ljka-muted)]">
//                     Please provide correct contact details so our team can
//                     respond to your query.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <p className="mt-6 text-xs font-medium text-[var(--ljka-muted)]">
//               Fields marked with{" "}
//               <span className="font-bold text-red-500">*</span> are required.
//             </p>
//           </div>

//           {/* FORM */}

//           <form
//             onSubmit={handleSubmit}
//             noValidate
//             className="p-6 sm:p-7 lg:p-8"
//           >
//             {/* NAME + PHONE + EMAIL */}

//             <div className="grid gap-4 md:grid-cols-3">
//               {/* NAME */}

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]">
//                   Full Name{" "}
//                   <span className="text-red-500">*</span>
//                 </label>

//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter your name"
//                   disabled={loading}
//                   className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//                 />
//               </div>

//               {/* PHONE */}

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]">
//                   Mobile Number{" "}
//                   <span className="text-[var(--ljka-muted)]">
//                     (or email)
//                   </span>
//                 </label>

//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="10-digit mobile number"
//                   inputMode="numeric"
//                   maxLength={10}
//                   disabled={loading}
//                   className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//                 />
//               </div>

//               {/* EMAIL */}

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]">
//                   Email Address{" "}
//                   <span className="text-[var(--ljka-muted)]">
//                     (or mobile)
//                   </span>
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   disabled={loading}
//                   className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//                 />
//               </div>
//             </div>

//             {/* SUBJECT */}

//             <div className="mt-4">
//               <label className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]">
//                 Subject{" "}
//                 <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleChange}
//                 placeholder="What is your query about?"
//                 disabled={loading}
//                 className="w-full rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//               />
//             </div>

//             {/* MESSAGE */}

//             <div className="mt-4">
//               <label className="mb-1.5 block text-xs font-bold text-[var(--ljka-text)]">
//                 Your Message{" "}
//                 <span className="text-red-500">*</span>
//               </label>

//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows={5}
//                 placeholder="Write your message here..."
//                 disabled={loading}
//                 className="w-full resize-none rounded-lg border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-3.5 py-3 text-sm leading-6 text-[var(--ljka-text)] outline-none transition placeholder:text-[var(--ljka-text-light)] focus:border-[var(--ljka-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//               />
//             </div>

//             {/* SUBMIT */}

//             <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
//               <p className="text-xs text-[var(--ljka-muted)]">
//                 <span className="font-bold text-red-500">*</span>{" "}
//                 Required fields must be completed and please provide at least one contact method.
//               </p>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="group inline-flex min-w-[170px] items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--ljka-primary-dark)] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
//               >
//                 {loading ? (
//                   <>
//                     <FaSpinner className="animate-spin" />
//                     Sending...
//                   </>
//                 ) : (
//                   <>
//                     Send Message
//                     <FaPaperPlane className="text-xs transition-transform group-hover:translate-x-0.5" />
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </section>
//       <section className="border-t border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)]">
//         <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-3 px-5 py-6 sm:px-6 lg:px-8">
//           <a
//             href="https://www.instagram.com/ljk_association?stkn=MTNqZGwzYzlwcA%3D%3D"
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-label="Open LJKA Instagram"
//             className="rounded-lg border border-[var(--ljka-border)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-primary)] hover:bg-[var(--ljka-primary)] hover:text-white"
//           >
//             <FaInstagram className="text-base" aria-hidden="true" />
//           </a>

//           <a
//             href="https://www.facebook.com/share/1JXzuNSZmp/"
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-label="Open LJKA Facebook Page"
//             className="rounded-lg border border-[var(--ljka-border)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-primary)] hover:bg-[var(--ljka-primary)] hover:text-white"
//           >
//             <FaFacebookF className="text-base" aria-hidden="true" />
//           </a>
//         </div>
//       </section>

//     </main>
//   );
// };

// export default Contact;
