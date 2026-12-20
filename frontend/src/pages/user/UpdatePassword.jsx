import React, {
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  FaEye,
  FaEyeSlash,
  FaLock,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import { LJKAContext } from "../../context/LJKAContext";
import { useLanguage } from "../../context/LanguageContext";

import {
  toastError,
  toastSuccess,
} from "../../utils/toast";

const STORAGE_KEY = "ljka_password_change_verification";

/* =====================================================
   BILINGUAL CONTENT
===================================================== */

const content = {
  en: {
    // Left Information
    accountSecurity: "Account Security",

    securityHeading: "Keep your LJKA account secure.",

    securityDescription:
      "Change your password regularly and keep your membership account protected from unauthorized access.",

    verifyTitle: "Verify your current password",

    verifyDescription:
      "Only the account owner can continue.",

    strongPasswordTitle: "Create a strong password",

    strongPasswordDescription:
      "Use at least 6 characters with a letter and a number.",

    protectedTitle: "Protected password update",

    protectedDescription:
      "Your password is securely hashed before being stored.",

    // Form Header
    updatePassword: "Update Password",

    verifySubtitle:
      "Verify your current password to continue",

    createSubtitle:
      "Create your new secure password",

    // Form Fields
    currentPassword: "Current Password",
    currentPlaceholder: "Enter your current password",

    newPassword: "New Password",
    newPlaceholder: "Enter your new password",

    confirmPassword: "Confirm New Password",
    confirmPlaceholder: "Confirm your new password",

    // Password Requirements
    requirements: "Password requirements",
    minLength: "At least 6 characters",
    minLetter: "At least one letter",
    minNumber: "At least one number",

    passwordsMatch: "Passwords match",

    // Buttons
    verifyButton: "Verify Current Password",
    verifying: "Verifying...",
    back: "Back",
    updating: "Updating...",

    showPassword: "Show password",
    hidePassword: "Hide password",

    // Toast Messages
    currentRequired: "Current password is required",

    unableVerify: "Unable to verify password",

    verificationFailed: "Password verification failed",

    verificationSuccess:
      "Current password verified successfully",

    unableVerifyCurrent:
      "Unable to verify current password",

    newRequired: "New password is required",

    passwordRulesError:
      "Password must be at least 6 characters and include a letter and a number",

    confirmRequired: "Please confirm your password",

    passwordMismatch: "Passwords do not match",

    verificationExpired:
      "Password verification expired. Please verify your current password again.",

    unableUpdate: "Unable to update password",

    updateSuccess: "Password updated successfully",
  },

  hi: {
    // Left Information
    accountSecurity: "खाता सुरक्षा",

    securityHeading: "अपने LJKA खाते को सुरक्षित रखें।",

    securityDescription:
      "अपने पासवर्ड को नियमित रूप से बदलें और अपने सदस्य खाते को अनधिकृत पहुँच से सुरक्षित रखें।",

    verifyTitle: "वर्तमान पासवर्ड सत्यापित करें",

    verifyDescription:
      "केवल खाता धारक ही आगे बढ़ सकता है।",

    strongPasswordTitle: "मजबूत पासवर्ड बनाएँ",

    strongPasswordDescription:
      "कम से कम 6 अक्षरों का पासवर्ड बनाएँ, जिसमें एक अक्षर और एक अंक शामिल हो।",

    protectedTitle: "सुरक्षित पासवर्ड अपडेट",

    protectedDescription:
      "आपके पासवर्ड को सुरक्षित हैशिंग के बाद ही संग्रहीत किया जाता है।",

    // Form Header
    updatePassword: "पासवर्ड बदलें",

    verifySubtitle:
      "आगे बढ़ने के लिए अपना वर्तमान पासवर्ड सत्यापित करें",

    createSubtitle:
      "अपना नया सुरक्षित पासवर्ड बनाएँ",

    // Form Fields
    currentPassword: "वर्तमान पासवर्ड",
    currentPlaceholder: "अपना वर्तमान पासवर्ड दर्ज करें",

    newPassword: "नया पासवर्ड",
    newPlaceholder: "अपना नया पासवर्ड दर्ज करें",

    confirmPassword: "नए पासवर्ड की पुष्टि करें",
    confirmPlaceholder: "अपना नया पासवर्ड दोबारा दर्ज करें",

    // Password Requirements
    requirements: "पासवर्ड की आवश्यकताएँ",
    minLength: "कम से कम 6 अक्षर",
    minLetter: "कम से कम एक अंग्रेज़ी अक्षर",
    minNumber: "कम से कम एक अंक",

    passwordsMatch: "दोनों पासवर्ड मेल खाते हैं",

    // Buttons
    verifyButton: "वर्तमान पासवर्ड सत्यापित करें",
    verifying: "सत्यापन हो रहा है...",
    back: "वापस",
    updating: "पासवर्ड बदला जा रहा है...",

    showPassword: "पासवर्ड दिखाएँ",
    hidePassword: "पासवर्ड छिपाएँ",

    // Toast Messages
    currentRequired: "वर्तमान पासवर्ड दर्ज करना आवश्यक है।",

    unableVerify: "पासवर्ड सत्यापित नहीं हो सका।",

    verificationFailed: "पासवर्ड का सत्यापन विफल रहा।",

    verificationSuccess:
      "वर्तमान पासवर्ड सफलतापूर्वक सत्यापित हो गया।",

    unableVerifyCurrent:
      "वर्तमान पासवर्ड सत्यापित नहीं हो सका।",

    newRequired: "नया पासवर्ड दर्ज करना आवश्यक है।",

    passwordRulesError:
      "पासवर्ड में कम से कम 6 अक्षर, एक अंग्रेज़ी अक्षर और एक अंक होना चाहिए।",

    confirmRequired: "कृपया अपने पासवर्ड की पुष्टि करें।",

    passwordMismatch: "दोनों पासवर्ड मेल नहीं खाते हैं।",

    verificationExpired:
      "सत्यापन की समय-सीमा समाप्त हो गई है। कृपया वर्तमान पासवर्ड दोबारा सत्यापित करें।",

    unableUpdate: "पासवर्ड बदला नहीं जा सका।",

    updateSuccess: "पासवर्ड सफलतापूर्वक बदल दिया गया है।",
  },
};

/* =====================================================
   GET STORED VERIFICATION
===================================================== */

const getStoredVerification = () => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);

    if (!stored) return null;

    const parsed = JSON.parse(stored);

    if (!parsed?.token || !parsed?.verifiedAt) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }

    const age = Date.now() - Number(parsed.verifiedAt);

    // Same 10 minute limit as backend.
    if (age > 10 * 60 * 1000) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

/* =====================================================
   UPDATE PASSWORD COMPONENT
===================================================== */

const UpdatePassword = () => {
  const {
    backendUrl,
    token,
    logout,
  } = useContext(LJKAContext);

  const { language } = useLanguage();

  const t = content[language] || content.hi;

  const [currentPassword, setCurrentPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [step, setStep] = useState(1);

  const [passwordChangeToken, setPasswordChangeToken] =
    useState("");

  const [loading, setLoading] = useState(false);

  /* =====================================================
     RESTORE PASSWORD CHANGE STATE AFTER REFRESH
  ===================================================== */

  useEffect(() => {
    const stored = getStoredVerification();

    if (stored) {
      setPasswordChangeToken(stored.token);
      setStep(2);
    }
  }, []);

  /* =====================================================
     PASSWORD GUIDELINES
  ===================================================== */

  const passwordRules = {
    length: newPassword.length >= 6,
    letter: /[A-Za-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
  };

  const passwordScore = Object.values(
    passwordRules
  ).filter(Boolean).length;

  /* =====================================================
     BACKEND MESSAGE TRANSLATION
  ===================================================== */

  const getErrorMessage = (message, fallback) => {
    if (!message) return fallback;

    // Translate known backend messages.
    const key = Object.keys(content.en).find(
      (item) => content.en[item] === message
    );

    return key ? t[key] : message;
  };

  /* =====================================================
     VERIFY CURRENT PASSWORD
  ===================================================== */

  const verifyPassword = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!currentPassword) {
      toastError(t.currentRequired);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/user/verify-current-password`,
        {
          currentPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.data?.success) {
        toastError(
          getErrorMessage(
            response.data?.message,
            t.unableVerify
          )
        );

        return;
      }

      const receivedToken =
        response.data.passwordChangeToken;

      if (!receivedToken) {
        toastError(t.verificationFailed);
        return;
      }

      const verificationState = {
        token: receivedToken,
        verifiedAt: Date.now(),
      };

      // Store only the temporary verification token.
      // Never store passwords in sessionStorage.

      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(verificationState)
      );

      setPasswordChangeToken(receivedToken);
      setCurrentPassword("");
      setShowCurrentPassword(false);

      setStep(2);

      toastSuccess(t.verificationSuccess);
    } catch (error) {
      toastError(
        getErrorMessage(
          error?.response?.data?.message,
          t.unableVerifyCurrent
        )
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     UPDATE PASSWORD
  ===================================================== */

  const updatePassword = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!newPassword) {
      toastError(t.newRequired);
      return;
    }

    if (passwordScore < 3) {
      toastError(t.passwordRulesError);
      return;
    }

    if (!confirmPassword) {
      toastError(t.confirmRequired);
      return;
    }

    if (newPassword !== confirmPassword) {
      toastError(t.passwordMismatch);
      return;
    }

    if (!passwordChangeToken) {
      toastError(t.verificationExpired);

      setStep(1);

      sessionStorage.removeItem(STORAGE_KEY);

      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/user/update-password`,
        {
          passwordChangeToken,
          newPassword,
          confirmPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.data?.success) {
        toastError(
          getErrorMessage(
            response.data?.message,
            t.unableUpdate
          )
        );

        return;
      }

      sessionStorage.removeItem(STORAGE_KEY);

      setPasswordChangeToken("");
      setNewPassword("");
      setConfirmPassword("");

      toastSuccess(t.updateSuccess);

      // End the existing authenticated session.
      setTimeout(() => {
        logout();
      }, 1200);
    } catch (error) {
      const response = error?.response;

      if (
        response?.data?.code ===
        "PASSWORD_CHANGE_VERIFICATION_EXPIRED"
      ) {
        sessionStorage.removeItem(STORAGE_KEY);

        setPasswordChangeToken("");
        setNewPassword("");
        setConfirmPassword("");
        setStep(1);

        toastError(t.verificationExpired);

        return;
      }

      toastError(
        getErrorMessage(
          response?.data?.message,
          t.unableUpdate
        )
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     RESET TO STEP 1
  ===================================================== */

  const goBackToVerification = () => {
    sessionStorage.removeItem(STORAGE_KEY);

    setPasswordChangeToken("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);

    setStep(1);
  };

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">

      <div className="mx-auto w-full max-w-6xl">

        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

          {/* ==========================================
              LEFT INFORMATION
          ========================================== */}

          <div className="hidden lg:block">

            <div className="max-w-md">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">

                <FaShieldAlt />

                {t.accountSecurity}

              </div>

              <h1 className="text-4xl font-bold leading-tight text-[var(--ljka-primary)]">
                {t.securityHeading}
              </h1>

              <p className="mt-5 leading-7 text-gray-600">
                {t.securityDescription}
              </p>

              <div className="mt-8 space-y-4">

                {/* Verify Password */}

                <div className="flex items-start gap-3">

                  <FaCheckCircle className="mt-1 shrink-0 text-green-600" />

                  <div>

                    <p className="font-semibold text-gray-800">
                      {t.verifyTitle}
                    </p>

                    <p className="text-sm text-gray-500">
                      {t.verifyDescription}
                    </p>

                  </div>

                </div>

                {/* Strong Password */}

                <div className="flex items-start gap-3">

                  <FaCheckCircle className="mt-1 shrink-0 text-green-600" />

                  <div>

                    <p className="font-semibold text-gray-800">
                      {t.strongPasswordTitle}
                    </p>

                    <p className="text-sm text-gray-500">
                      {t.strongPasswordDescription}
                    </p>

                  </div>

                </div>

                {/* Protected Update */}

                <div className="flex items-start gap-3">

                  <FaCheckCircle className="mt-1 shrink-0 text-green-600" />

                  <div>

                    <p className="font-semibold text-gray-800">
                      {t.protectedTitle}
                    </p>

                    <p className="text-sm text-gray-500">
                      {t.protectedDescription}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ==========================================
              FORM CARD
          ========================================== */}

          <div className="mx-auto w-full max-w-[520px]">

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">

              {/* HEADER */}

              <div className="mb-7 text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ljka-primary)] text-white shadow-md">

                  <FaLock size={22} />

                </div>

                <h2 className="text-3xl font-bold tracking-wide text-gray-900">
                  {t.updatePassword}
                </h2>

                <p className="mt-2 text-sm text-gray-500">

                  {step === 1
                    ? t.verifySubtitle
                    : t.createSubtitle}

                </p>

              </div>

              {/* ======================================
                  STEP INDICATOR
              ====================================== */}

              <div className="mb-7 flex items-center">

                <div className="flex flex-1 items-center">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ljka-primary)] text-sm font-bold text-white">
                    1
                  </div>

                  <div className="mx-2 h-[2px] flex-1 bg-gray-200">

                    <div
                      className={`h-full transition-all ${
                        step >= 2
                          ? "w-full bg-[var(--ljka-primary)]"
                          : "w-0"
                      }`}
                    />

                  </div>

                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                      step >= 2
                        ? "bg-[var(--ljka-primary)] text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    2
                  </div>

                </div>

              </div>

              {/* ======================================
                  STEP 1 - VERIFY PASSWORD
              ====================================== */}

              {step === 1 && (

                <form
                  onSubmit={verifyPassword}
                  className="space-y-5"
                >

                  <div>

                    <label
                      htmlFor="currentPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      {t.currentPassword}
                    </label>

                    <div className="relative">

                      <input
                        id="currentPassword"
                        type={
                          showCurrentPassword
                            ? "text"
                            : "password"
                        }
                        value={currentPassword}
                        onChange={(e) =>
                          setCurrentPassword(e.target.value)
                        }
                        autoComplete="current-password"
                        placeholder={t.currentPlaceholder}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
                      />

                      <button
                        type="button"
                        aria-label={
                          showCurrentPassword
                            ? t.hidePassword
                            : t.showPassword
                        }
                        onClick={() =>
                          setShowCurrentPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
                      >

                        {showCurrentPassword
                          ? <FaEyeSlash />
                          : <FaEye />}

                      </button>

                    </div>

                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-5 py-3.5 font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {loading
                      ? t.verifying
                      : t.verifyButton}

                  </button>

                </form>

              )}

              {/* ======================================
                  STEP 2 - UPDATE PASSWORD
              ====================================== */}

              {step === 2 && (

                <form
                  onSubmit={updatePassword}
                  className="space-y-5"
                >

                  {/* NEW PASSWORD */}

                  <div>

                    <label
                      htmlFor="newPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      {t.newPassword}
                    </label>

                    <div className="relative">

                      <input
                        id="newPassword"
                        type={
                          showNewPassword
                            ? "text"
                            : "password"
                        }
                        value={newPassword}
                        onChange={(e) =>
                          setNewPassword(e.target.value)
                        }
                        autoComplete="new-password"
                        placeholder={t.newPlaceholder}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
                      />

                      <button
                        type="button"
                        aria-label={
                          showNewPassword
                            ? t.hidePassword
                            : t.showPassword
                        }
                        onClick={() =>
                          setShowNewPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
                      >

                        {showNewPassword
                          ? <FaEyeSlash />
                          : <FaEye />}

                      </button>

                    </div>

                  </div>

                  {/* PASSWORD GUIDELINES */}

                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">

                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      {t.requirements}
                    </p>

                    <div className="space-y-2 text-sm">

                      <p
                        className={
                          passwordRules.length
                            ? "text-green-600"
                            : "text-gray-500"
                        }
                      >

                        {passwordRules.length ? "✓" : "○"}{" "}
                        {t.minLength}

                      </p>

                      <p
                        className={
                          passwordRules.letter
                            ? "text-green-600"
                            : "text-gray-500"
                        }
                      >

                        {passwordRules.letter ? "✓" : "○"}{" "}
                        {t.minLetter}

                      </p>

                      <p
                        className={
                          passwordRules.number
                            ? "text-green-600"
                            : "text-gray-500"
                        }
                      >

                        {passwordRules.number ? "✓" : "○"}{" "}
                        {t.minNumber}

                      </p>

                    </div>

                  </div>

                  {/* CONFIRM PASSWORD */}

                  <div>

                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      {t.confirmPassword}
                    </label>

                    <div className="relative">

                      <input
                        id="confirmPassword"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        autoComplete="new-password"
                        placeholder={t.confirmPlaceholder}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
                      />

                      <button
                        type="button"
                        aria-label={
                          showConfirmPassword
                            ? t.hidePassword
                            : t.showPassword
                        }
                        onClick={() =>
                          setShowConfirmPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
                      >

                        {showConfirmPassword
                          ? <FaEyeSlash />
                          : <FaEye />}

                      </button>

                    </div>

                    {confirmPassword &&
                      newPassword === confirmPassword && (

                        <p className="mt-2 text-sm font-medium text-green-600">
                          ✓ {t.passwordsMatch}
                        </p>

                      )}

                  </div>

                  {/* BUTTONS */}

                  <div className="flex flex-col gap-3 sm:flex-row">

                    <button
                      type="button"
                      onClick={goBackToVerification}
                      disabled={loading}
                      className="w-full rounded-xl border border-gray-300 px-5 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
                    >
                      {t.back}
                    </button>

                    <button
                      type="submit"
                      disabled={
                        loading ||
                        passwordScore < 3 ||
                        newPassword !== confirmPassword
                      }
                      className="w-full rounded-xl bg-[var(--ljka-primary)] px-5 py-3.5 font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                      {loading
                        ? t.updating
                        : t.updatePassword}

                    </button>

                  </div>

                </form>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UpdatePassword;



// import React, {
//   useContext,
//   useEffect,
//   useState,
// } from "react";

// import axios from "axios";

// import {
//   FaEye,
//   FaEyeSlash,
//   FaLock,
//   FaShieldAlt,
//   FaCheckCircle,
// } from "react-icons/fa";

// import { LJKAContext } from "../../context/LJKAContext";

// import {
//   toastError,
//   toastSuccess,
// } from "../../utils/toast";


// const STORAGE_KEY =
//   "ljka_password_change_verification";


// const getStoredVerification = () => {
//   try {
//     const stored =
//       sessionStorage.getItem(STORAGE_KEY);

//     if (!stored) return null;

//     const parsed = JSON.parse(stored);

//     if (
//       !parsed?.token ||
//       !parsed?.verifiedAt
//     ) {
//       sessionStorage.removeItem(
//         STORAGE_KEY
//       );

//       return null;
//     }

//     const age =
//       Date.now() -
//       Number(parsed.verifiedAt);

//     /*
//      * Same 10 minute limit as backend.
//      */
//     if (age > 10 * 60 * 1000) {
//       sessionStorage.removeItem(
//         STORAGE_KEY
//       );

//       return null;
//     }

//     return parsed;
//   } catch {
//     sessionStorage.removeItem(
//       STORAGE_KEY
//     );

//     return null;
//   }
// };


// const UpdatePassword = () => {
//   const {
//     backendUrl,
//     token,
//     logout,
//   } = useContext(LJKAContext);

//   const [
//     currentPassword,
//     setCurrentPassword,
//   ] = useState("");

//   const [
//     newPassword,
//     setNewPassword,
//   ] = useState("");

//   const [
//     confirmPassword,
//     setConfirmPassword,
//   ] = useState("");

//   const [
//     showCurrentPassword,
//     setShowCurrentPassword,
//   ] = useState(false);

//   const [
//     showNewPassword,
//     setShowNewPassword,
//   ] = useState(false);

//   const [
//     showConfirmPassword,
//     setShowConfirmPassword,
//   ] = useState(false);

//   const [
//     step,
//     setStep,
//   ] = useState(1);

//   const [
//     passwordChangeToken,
//     setPasswordChangeToken,
//   ] = useState("");

//   const [
//     loading,
//     setLoading,
//   ] = useState(false);


//   /* =====================================================
//      RESTORE PASSWORD CHANGE STATE AFTER REFRESH
//   ===================================================== */

//   useEffect(() => {
//     const stored =
//       getStoredVerification();

//     if (stored) {
//       setPasswordChangeToken(
//         stored.token
//       );

//       setStep(2);
//     }
//   }, []);


//   /* =====================================================
//      PASSWORD GUIDELINES
//   ===================================================== */

//   const passwordRules = {
//     length:
//       newPassword.length >= 6,

//     letter:
//       /[A-Za-z]/.test(
//         newPassword
//       ),

//     number:
//       /[0-9]/.test(
//         newPassword
//       ),
//   };


//   const passwordScore =
//     Object.values(
//       passwordRules
//     ).filter(Boolean).length;


//   /* =====================================================
//      VERIFY CURRENT PASSWORD
//   ===================================================== */

//   const verifyPassword = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     if (!currentPassword) {
//       toastError(
//         "Current password is required"
//       );

//       return;
//     }

//     try {
//       setLoading(true);

//       const response =
//         await axios.post(
//           `${backendUrl}/api/user/verify-current-password`,
//           {
//             currentPassword,
//           },
//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`,
//             },
//           }
//         );

//       if (!response.data?.success) {
//         toastError(
//           response.data?.message ||
//             "Unable to verify password"
//         );

//         return;
//       }

//       const receivedToken =
//         response.data
//           .passwordChangeToken;

//       if (!receivedToken) {
//         toastError(
//           "Password verification failed"
//         );

//         return;
//       }

//       const verificationState = {
//         token: receivedToken,
//         verifiedAt: Date.now(),
//       };

//       /*
//        * Only the temporary token is stored.
//        * NEVER store current/new password here.
//        */

//       sessionStorage.setItem(
//         STORAGE_KEY,
//         JSON.stringify(
//           verificationState
//         )
//       );

//       setPasswordChangeToken(
//         receivedToken
//       );

//       setCurrentPassword("");

//       setStep(2);

//       toastSuccess(
//         "Current password verified successfully"
//       );
//     } catch (error) {
//       toastError(
//         error?.response?.data?.message ||
//           "Unable to verify current password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };


//   /* =====================================================
//      UPDATE PASSWORD
//   ===================================================== */

//   const updatePassword = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     if (!newPassword) {
//       toastError(
//         "New password is required"
//       );

//       return;
//     }

//     if (passwordScore < 3) {
//       toastError(
//         "Password must be at least 6 characters and include a letter and a number"
//       );

//       return;
//     }

//     if (!confirmPassword) {
//       toastError(
//         "Please confirm your password"
//       );

//       return;
//     }

//     if (
//       newPassword !==
//       confirmPassword
//     ) {
//       toastError(
//         "Passwords do not match"
//       );

//       return;
//     }

//     if (!passwordChangeToken) {
//       toastError(
//         "Password verification expired. Please verify your current password again."
//       );

//       setStep(1);

//       sessionStorage.removeItem(
//         STORAGE_KEY
//       );

//       return;
//     }

//     try {
//       setLoading(true);

//       const response =
//         await axios.post(
//           `${backendUrl}/api/user/update-password`,
//           {
//             passwordChangeToken,
//             newPassword,
//             confirmPassword,
//           },
//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`,
//             },
//           }
//         );

//       if (!response.data?.success) {
//         toastError(
//           response.data?.message ||
//             "Unable to update password"
//         );

//         return;
//       }

//       /*
//        * Remove temporary verification
//        * immediately after successful update.
//        */

//       sessionStorage.removeItem(
//         STORAGE_KEY
//       );

//       setPasswordChangeToken("");

//       setNewPassword("");

//       setConfirmPassword("");

//       toastSuccess(
//         "Password updated successfully"
//       );

//       /*
//        * Security:
//        * password has changed, so end
//        * the existing authenticated session.
//        */

//       setTimeout(() => {
//         logout();
//       }, 1200);

//     } catch (error) {
//       const response =
//         error?.response;

//       if (
//         response?.data?.code ===
//         "PASSWORD_CHANGE_VERIFICATION_EXPIRED"
//       ) {
//         sessionStorage.removeItem(
//           STORAGE_KEY
//         );

//         setPasswordChangeToken("");

//         setStep(1);

//         toastError(
//           "Verification expired. Please verify your current password again."
//         );

//         return;
//       }

//       toastError(
//         response?.data?.message ||
//           "Unable to update password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };


//   /* =====================================================
//      RESET TO STEP 1
//   ===================================================== */

//   const goBackToVerification = () => {
//     sessionStorage.removeItem(
//       STORAGE_KEY
//     );

//     setPasswordChangeToken("");

//     setCurrentPassword("");

//     setNewPassword("");

//     setConfirmPassword("");

//     setStep(1);
//   };


//   /* =====================================================
//      UI
//   ===================================================== */

//   return (
//     <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">

//       <div className="mx-auto w-full max-w-6xl">

//         <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

//           {/* =================================================
//               LEFT INFORMATION
//           ================================================= */}

//           <div className="hidden lg:block">

//             <div className="max-w-md">

//               <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">

//                 <FaShieldAlt />

//                 Account Security

//               </div>

//               <h1 className="text-4xl font-bold leading-tight text-[var(--ljka-primary)]">

//                 Keep your LJKA account secure.

//               </h1>

//               <p className="mt-5 leading-7 text-gray-600">

//                 Change your password regularly
//                 and keep your membership account
//                 protected from unauthorized access.

//               </p>

//               <div className="mt-8 space-y-4">

//                 <div className="flex items-start gap-3">

//                   <FaCheckCircle className="mt-1 text-green-600" />

//                   <div>
//                     <p className="font-semibold text-gray-800">
//                       Verify your current password
//                     </p>

//                     <p className="text-sm text-gray-500">
//                       Only the account owner can
//                       continue.
//                     </p>
//                   </div>

//                 </div>

//                 <div className="flex items-start gap-3">

//                   <FaCheckCircle className="mt-1 text-green-600" />

//                   <div>
//                     <p className="font-semibold text-gray-800">
//                       Create a strong password
//                     </p>

//                     <p className="text-sm text-gray-500">
//                       Use at least 6 characters with
//                       a letter and a number.
//                     </p>
//                   </div>

//                 </div>

//                 <div className="flex items-start gap-3">

//                   <FaCheckCircle className="mt-1 text-green-600" />

//                   <div>
//                     <p className="font-semibold text-gray-800">
//                       Protected password update
//                     </p>

//                     <p className="text-sm text-gray-500">
//                       Your password is securely hashed
//                       before being stored.
//                     </p>
//                   </div>

//                 </div>

//               </div>

//             </div>

//           </div>


//           {/* =================================================
//               FORM CARD
//           ================================================= */}

//           <div className="mx-auto w-full max-w-[520px]">

//             <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">

//               {/* HEADER */}

//               <div className="mb-7 text-center">

//                 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ljka-primary)] text-white shadow-md">

//                   <FaLock size={22} />

//                 </div>

//                 <h2 className="text-3xl font-bold tracking-wide text-gray-900">

//                   Update Password

//                 </h2>

//                 <p className="mt-2 text-sm text-gray-500">

//                   {step === 1
//                     ? "Verify your current password to continue"
//                     : "Create your new secure password"}

//                 </p>

//               </div>


//               {/* STEP INDICATOR */}

//               <div className="mb-7 flex items-center">

//                 <div className="flex flex-1 items-center">

//                   <div
//                     className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
//                       step >= 1
//                         ? "bg-[var(--ljka-primary)] text-white"
//                         : "bg-gray-200 text-gray-500"
//                     }`}
//                   >
//                     1
//                   </div>

//                   <div className="mx-2 h-[2px] flex-1 bg-gray-200">

//                     <div
//                       className={`h-full transition-all ${
//                         step >= 2
//                           ? "w-full bg-[var(--ljka-primary)]"
//                           : "w-0"
//                       }`}
//                     />

//                   </div>

//                   <div
//                     className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
//                       step >= 2
//                         ? "bg-[var(--ljka-primary)] text-white"
//                         : "bg-gray-200 text-gray-500"
//                     }`}
//                   >
//                     2
//                   </div>

//                 </div>

//               </div>


//               {/* =================================================
//                   STEP 1
//               ================================================= */}

//               {step === 1 && (

//                 <form
//                   onSubmit={verifyPassword}
//                   className="space-y-5"
//                 >

//                   <div>

//                     <label className="mb-2 block text-sm font-semibold text-gray-700">
//                       Current Password
//                     </label>

//                     <div className="relative">

//                       <input
//                         type={
//                           showCurrentPassword
//                             ? "text"
//                             : "password"
//                         }
//                         value={
//                           currentPassword
//                         }
//                         onChange={(e) =>
//                           setCurrentPassword(
//                             e.target.value
//                           )
//                         }
//                         autoComplete="current-password"
//                         placeholder="Enter your current password"
//                         className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setShowCurrentPassword(
//                             (value) =>
//                               !value
//                           )
//                         }
//                         className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
//                       >
//                         {showCurrentPassword
//                           ? <FaEyeSlash />
//                           : <FaEye />}
//                       </button>

//                     </div>

//                   </div>


//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-5 py-3.5 font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
//                   >

//                     {loading
//                       ? "Verifying..."
//                       : "Verify Current Password"}

//                   </button>

//                 </form>

//               )}


//               {/* =================================================
//                   STEP 2
//               ================================================= */}

//               {step === 2 && (

//                 <form
//                   onSubmit={updatePassword}
//                   className="space-y-5"
//                 >

//                   {/* NEW PASSWORD */}

//                   <div>

//                     <label className="mb-2 block text-sm font-semibold text-gray-700">
//                       New Password
//                     </label>

//                     <div className="relative">

//                       <input
//                         type={
//                           showNewPassword
//                             ? "text"
//                             : "password"
//                         }
//                         value={newPassword}
//                         onChange={(e) =>
//                           setNewPassword(
//                             e.target.value
//                           )
//                         }
//                         autoComplete="new-password"
//                         placeholder="Enter your new password"
//                         className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setShowNewPassword(
//                             (value) =>
//                               !value
//                           )
//                         }
//                         className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
//                       >
//                         {showNewPassword
//                           ? <FaEyeSlash />
//                           : <FaEye />}
//                       </button>

//                     </div>

//                   </div>


//                   {/* PASSWORD GUIDELINES */}

//                   <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">

//                     <p className="mb-3 text-sm font-semibold text-gray-700">
//                       Password requirements
//                     </p>

//                     <div className="space-y-2 text-sm">

//                       <p
//                         className={
//                           passwordRules.length
//                             ? "text-green-600"
//                             : "text-gray-500"
//                         }
//                       >
//                         {passwordRules.length
//                           ? "✓"
//                           : "○"}{" "}
//                         At least 6 characters
//                       </p>

//                       <p
//                         className={
//                           passwordRules.letter
//                             ? "text-green-600"
//                             : "text-gray-500"
//                         }
//                       >
//                         {passwordRules.letter
//                           ? "✓"
//                           : "○"}{" "}
//                         At least one letter
//                       </p>

//                       <p
//                         className={
//                           passwordRules.number
//                             ? "text-green-600"
//                             : "text-gray-500"
//                         }
//                       >
//                         {passwordRules.number
//                           ? "✓"
//                           : "○"}{" "}
//                         At least one number
//                       </p>

//                     </div>

//                   </div>


//                   {/* CONFIRM PASSWORD */}

//                   <div>

//                     <label className="mb-2 block text-sm font-semibold text-gray-700">
//                       Confirm New Password
//                     </label>

//                     <div className="relative">

//                       <input
//                         type={
//                           showConfirmPassword
//                             ? "text"
//                             : "password"
//                         }
//                         value={
//                           confirmPassword
//                         }
//                         onChange={(e) =>
//                           setConfirmPassword(
//                             e.target.value
//                           )
//                         }
//                         autoComplete="new-password"
//                         placeholder="Confirm your new password"
//                         className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[var(--ljka-gold)] focus:ring-2 focus:ring-[var(--ljka-gold)]/20"
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setShowConfirmPassword(
//                             (value) =>
//                               !value
//                           )
//                         }
//                         className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-[var(--ljka-primary)]"
//                       >
//                         {showConfirmPassword
//                           ? <FaEyeSlash />
//                           : <FaEye />}
//                       </button>

//                     </div>

//                     {confirmPassword &&
//                       newPassword ===
//                         confirmPassword && (
//                         <p className="mt-2 text-sm font-medium text-green-600">
//                           ✓ Passwords match
//                         </p>
//                       )}

//                   </div>


//                   {/* BUTTONS */}

//                   <div className="flex flex-col gap-3 sm:flex-row">

//                     <button
//                       type="button"
//                       onClick={
//                         goBackToVerification
//                       }
//                       disabled={loading}
//                       className="w-full rounded-xl border border-gray-300 px-5 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
//                     >
//                       Back
//                     </button>

//                     <button
//                       type="submit"
//                       disabled={
//                         loading ||
//                         passwordScore < 3 ||
//                         newPassword !==
//                           confirmPassword
//                       }
//                       className="w-full rounded-xl bg-[var(--ljka-primary)] px-5 py-3.5 font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
//                     >

//                       {loading
//                         ? "Updating..."
//                         : "Update Password"}

//                     </button>

//                   </div>

//                 </form>

//               )}

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default UpdatePassword;