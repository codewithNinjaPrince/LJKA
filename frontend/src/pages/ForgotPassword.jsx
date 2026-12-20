import React, {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";

import {
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaArrowRight,
  FaKey,
  FaCheckCircle,
} from "react-icons/fa";

import { toastError, toastSuccess } from "../utils/toast";

// ======================================================
// LANGUAGE CONTENT
// ======================================================

const FORGOT_PASSWORD_CONTENT = {
  en: {
    accountSecurity: "LJKA ACCOUNT SECURITY",
    secureYour: "Secure your",
    ljkaAccount: "LJKA account",

    recoveryDescription:
      "Forgot your password? Verify your registered email address and create a new password to get back to your LJKA membership.",

    secureRecovery: "Secure Password Recovery",
    secureRecoveryDescription:
      "Your password can only be changed after email OTP verification.",

    community: "LJKA Community",
    communityValues: "Trust • Humanity • Cooperation",
    communityDescription:
      "Together for a stronger and caring society.",

    forgotPassword: "Forgot Password?",
    mobileDescription: "Recover access to your LJKA account",

    accountRecovery: "Account Recovery",
    resetPassword: "Reset your password",
    resetDescription:
      "Follow the steps below to securely reset your password.",

    emailStep: "Email",
    verifyOtpStep: "Verify OTP",
    newPasswordStep: "New Password",

    registeredEmail: "Registered Email Address",
    sendCode: "Send Verification Code",
    resendCode: "Resend Verification Code",
    sendingCode: "Sending verification code...",
    resendIn: "Resend OTP in",

    checkInbox: "Check your inbox",
    inboxDescription:
      "Enter the 6-digit verification code sent to your email.",

    verificationCode: "Verification Code",
    verifying: "Verifying...",
    verifyEmail: "Verify Email",
    emailVerified: "Email verified successfully",

    newPassword: "New Password",
    newPasswordPlaceholder: "Create a new password",
    confirmPassword: "Confirm New Password",
    confirmPasswordPlaceholder: "Enter your new password again",

    minCharacters: "6+ characters",
    oneLetter: "A letter",
    oneNumber: "A number",

    hidePassword: "Hide password",
    showPassword: "Show password",

    changingPassword: "Changing Password...",
    changePassword: "Change Password",

    rememberPassword: "Remember your password?",
    backToLogin: "Back to Login",

    // Validation messages
    emailRequired: "Email is required",
    invalidEmail: "Please enter a valid email address",
    codeSent: "Password reset code sent to your email 📩",
    sendCodeError: "Unable to send verification code",

    codeRequired: "Please enter the verification code",
    codeLength: "Verification code must be 6 digits",
    invalidCode: "Invalid verification code",
    verificationFailed: "Verification failed",
    verificationSuccess: "Email verified successfully ✅",

    sessionExpired: "Password reset session has expired",
    passwordRequired: "Password is required",
    passwordRequirements:
      "Password must be at least 6 characters and include a letter and a number",

    confirmRequired: "Please confirm your password",
    passwordMismatch: "Passwords do not match",

    resetFailed: "Unable to change password",
    resetError: "Unable to change password. Please try again.",
    resetSuccess: "Password changed successfully. Please login.",
  },

  hi: {
    accountSecurity: "LJKA खाता सुरक्षा",
    secureYour: "अपने",
    ljkaAccount: "LJKA खाते को सुरक्षित करें",

    recoveryDescription:
      "क्या आप अपना पासवर्ड भूल गए हैं? अपने पंजीकृत ईमेल पते को सत्यापित करें और अपनी LJKA सदस्यता में वापस प्रवेश करने के लिए नया पासवर्ड बनाएँ।",

    secureRecovery: "सुरक्षित पासवर्ड पुनर्प्राप्ति",
    secureRecoveryDescription:
      "ईमेल OTP सत्यापन के बाद ही आपका पासवर्ड बदला जा सकता है।",

    community: "LJKA समुदाय",
    communityValues: "विश्वास • मानवता • सहयोग",
    communityDescription:
      "एक मजबूत और सहयोगी समाज के लिए साथ मिलकर।",

    forgotPassword: "पासवर्ड भूल गए?",
    mobileDescription: "अपने LJKA खाते की पहुँच पुनः प्राप्त करें",

    accountRecovery: "खाता पुनर्प्राप्ति",
    resetPassword: "अपना पासवर्ड रीसेट करें",
    resetDescription:
      "अपना पासवर्ड सुरक्षित रूप से रीसेट करने के लिए नीचे दिए गए चरणों का पालन करें।",

    emailStep: "ईमेल",
    verifyOtpStep: "OTP सत्यापन",
    newPasswordStep: "नया पासवर्ड",

    registeredEmail: "पंजीकृत ईमेल पता",
    sendCode: "सत्यापन कोड भेजें",
    resendCode: "सत्यापन कोड पुनः भेजें",
    sendingCode: "सत्यापन कोड भेजा जा रहा है...",
    resendIn: "OTP पुनः भेजें",

    checkInbox: "अपना ईमेल इनबॉक्स देखें",
    inboxDescription:
      "आपके ईमेल पर भेजा गया 6 अंकों का सत्यापन कोड दर्ज करें।",

    verificationCode: "सत्यापन कोड",
    verifying: "सत्यापन हो रहा है...",
    verifyEmail: "ईमेल सत्यापित करें",
    emailVerified: "ईमेल सफलतापूर्वक सत्यापित हो गया",

    newPassword: "नया पासवर्ड",
    newPasswordPlaceholder: "नया पासवर्ड बनाएँ",
    confirmPassword: "नए पासवर्ड की पुष्टि करें",
    confirmPasswordPlaceholder: "अपना नया पासवर्ड दोबारा दर्ज करें",

    minCharacters: "6 या अधिक अक्षर",
    oneLetter: "एक अंग्रेजी अक्षर",
    oneNumber: "एक अंक",

    hidePassword: "पासवर्ड छिपाएँ",
    showPassword: "पासवर्ड दिखाएँ",

    changingPassword: "पासवर्ड बदला जा रहा है...",
    changePassword: "पासवर्ड बदलें",

    rememberPassword: "क्या आपको अपना पासवर्ड याद है?",
    backToLogin: "लॉगिन पर वापस जाएँ",

    // Validation messages
    emailRequired: "ईमेल पता आवश्यक है",
    invalidEmail: "कृपया एक वैध ईमेल पता दर्ज करें",
    codeSent: "पासवर्ड रीसेट कोड आपके ईमेल पर भेज दिया गया है 📩",
    sendCodeError: "सत्यापन कोड भेजने में असमर्थ",

    codeRequired: "कृपया सत्यापन कोड दर्ज करें",
    codeLength: "सत्यापन कोड 6 अंकों का होना चाहिए",
    invalidCode: "अमान्य सत्यापन कोड",
    verificationFailed: "सत्यापन असफल रहा",
    verificationSuccess: "ईमेल सफलतापूर्वक सत्यापित हो गया ✅",

    sessionExpired: "पासवर्ड रीसेट सत्र की अवधि समाप्त हो गई है",
    passwordRequired: "पासवर्ड आवश्यक है",
    passwordRequirements:
      "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए और उसमें एक अंग्रेजी अक्षर तथा एक अंक होना चाहिए।",

    confirmRequired: "कृपया अपने पासवर्ड की पुष्टि करें",
    passwordMismatch: "दोनों पासवर्ड मेल नहीं खाते",

    resetFailed: "पासवर्ड बदलने में असमर्थ",
    resetError: "पासवर्ड बदलने में असमर्थ। कृपया पुनः प्रयास करें।",
    resetSuccess: "पासवर्ड सफलतापूर्वक बदल गया है। कृपया लॉगिन करें।",
  },
};

// ======================================================
// VALIDATION HELPERS
// ======================================================

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const passwordChecks = {
  length: (password) => password.length >= 6,
  letter: (password) => /[A-Za-z]/.test(password),
  number: (password) => /[0-9]/.test(password),
};

const normalizeEmail = (value) =>
  value ? value.replace(/\s+/g, "").toLowerCase() : "";

const FORGOT_PASSWORD_DRAFT_KEY = "ljka_forgot_password_draft";

// ======================================================
// FORGOT PASSWORD COMPONENT
// ======================================================

const ForgotPassword = () => {
  const { language } = useLanguage();

  const t =
    FORGOT_PASSWORD_CONTENT[language] ||
    FORGOT_PASSWORD_CONTENT.hi;

  const { navigate, backendUrl } = useContext(LJKAContext);

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  }, []);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [resetToken, setResetToken] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [otpSentAt, setOtpSentAt] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  const previousEmailRef = useRef("");

  // ======================================================
  // RESTORE RECOVERY SESSION
  // ======================================================

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(
        FORGOT_PASSWORD_DRAFT_KEY
      );

      const legacyToken = sessionStorage.getItem(
        "ljka_reset_token"
      );

      if (saved) {
        const draft = JSON.parse(saved);
        const restoredEmail = normalizeEmail(draft.email);

        setEmail(restoredEmail);
        setOtpSent(Boolean(draft.otpSent));

        setOtpVerified(
          Boolean(
            draft.otpVerified &&
            (draft.resetToken || legacyToken)
          )
        );

        setResetToken(draft.resetToken || legacyToken || "");
        setOtpSentAt(draft.otpSentAt || null);

        previousEmailRef.current = restoredEmail;
      } else if (legacyToken) {
        setResetToken(legacyToken);
        setOtpVerified(true);
      }
    } catch (error) {
      console.error(
        "Failed to restore password recovery draft:",
        error
      );

      sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);
      sessionStorage.removeItem("ljka_reset_token");
    } finally {
      setHydrated(true);
    }
  }, []);

  // ======================================================
  // SAVE RECOVERY SESSION
  // Passwords and OTP values are never stored.
  // ======================================================

  useEffect(() => {
    if (!hydrated) return;

    try {
      const hasRecoveryState = Boolean(
        email && (otpSent || otpVerified || resetToken)
      );

      if (hasRecoveryState) {
        sessionStorage.setItem(
          FORGOT_PASSWORD_DRAFT_KEY,
          JSON.stringify({
            email,
            otpSent,
            otpVerified,
            resetToken,
            otpSentAt,
          })
        );
      } else {
        sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);
      }
    } catch (error) {
      console.error(
        "Failed to save password recovery draft:",
        error
      );
    }
  }, [
    email,
    hydrated,
    otpSent,
    otpSentAt,
    otpVerified,
    resetToken,
  ]);

  // ======================================================
  // OTP RESEND COOLDOWN
  // ======================================================

  useEffect(() => {
    if (!otpSentAt) {
      setCooldown(0);
      return undefined;
    }

    const updateCooldown = () =>
      setCooldown(
        Math.max(
          60 - Math.floor((Date.now() - otpSentAt) / 1000),
          0
        )
      );

    updateCooldown();

    const timer = setInterval(updateCooldown, 1000);

    return () => clearInterval(timer);
  }, [otpSentAt]);

  // ======================================================
  // RESET RECOVERY STATE WHEN EMAIL CHANGES
  // ======================================================

  useEffect(() => {
    if (!hydrated) return;

    const normalizedEmail = normalizeEmail(email);

    if (previousEmailRef.current === normalizedEmail) return;

    previousEmailRef.current = normalizedEmail;

    setOtp("");
    setOtpSent(false);
    setOtpVerified(false);
    setResetToken("");
    setPassword("");
    setConfirmPassword("");
    setOtpSentAt(null);

    sessionStorage.removeItem("ljka_reset_token");
  }, [email, hydrated]);

  const passwordScore = Object.values(passwordChecks).filter(
    (check) => check(password)
  ).length;

  // ======================================================
  // SEND OTP
  // ======================================================

  const sendOtp = async () => {
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      toastError(t.emailRequired);
      return;
    }

    if (!isValidEmail(normalizedEmail)) {
      toastError(t.invalidEmail);
      return;
    }

    if (cooldown > 0 || otpLoading) return;

    try {
      setOtpLoading(true);

      await axios.post(
        `${backendUrl}/api/user/forgot-password/send-otp`,
        { email: normalizedEmail }
      );

      setOtp("");
      setOtpSent(true);
      setOtpVerified(false);
      setResetToken("");
      setOtpSentAt(Date.now());
      setCooldown(60);

      toastSuccess(t.codeSent);
    } catch (error) {
      toastError(
        error?.response?.data?.message || t.sendCodeError
      );
    } finally {
      setOtpLoading(false);
    }
  };

  // ======================================================
  // VERIFY OTP
  // ======================================================

  const verifyOtp = async () => {
    if (!otp) {
      toastError(t.codeRequired);
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      toastError(t.codeLength);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/user/forgot-password/verify-otp`,
        {
          email: normalizeEmail(email),
          otp,
        }
      );

      if (!response.data?.success || !response.data?.resetToken) {
        toastError(
          response.data?.message || t.invalidCode
        );
        return;
      }

      setResetToken(response.data.resetToken);
      setOtpVerified(true);

      sessionStorage.setItem(
        "ljka_reset_token",
        response.data.resetToken
      );

      toastSuccess(t.verificationSuccess);
    } catch (error) {
      toastError(
        error?.response?.data?.message || t.verificationFailed
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // RESET PASSWORD
  // ======================================================

  const handleResetPassword = async (event) => {
    event.preventDefault();

    if (loading) return;

    if (!resetToken) {
      toastError(t.sessionExpired);
      return;
    }

    if (!password) {
      toastError(t.passwordRequired);
      return;
    }

    if (passwordScore < 3) {
      toastError(t.passwordRequirements);
      return;
    }

    if (!confirmPassword) {
      toastError(t.confirmRequired);
      return;
    }

    if (password !== confirmPassword) {
      toastError(t.passwordMismatch);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/user/reset-password`,
        {
          resetToken,
          password,
          confirmPassword,
        }
      );

      if (!response.data?.success) {
        toastError(
          response.data?.message || t.resetFailed
        );
        return;
      }

      sessionStorage.removeItem("ljka_reset_token");
      sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);

      toastSuccess(t.resetSuccess);

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      toastError(
        error?.response?.data?.message || t.resetError
      );
    } finally {
      setLoading(false);
    }
  };

  const step = otpVerified ? 3 : otpSent ? 2 : 1;

  // ======================================================
  // PAGE UI
  // ======================================================

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT INFORMATION */}

        <div className="hidden lg:block">
          <div className="max-w-md">

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
              {t.accountSecurity}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
              {t.secureYour}
              <span className="block text-[var(--ljka-gold)]">
                {t.ljkaAccount}
              </span>
            </h1>

            <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
              {t.recoveryDescription}
            </p>

            <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
                  <FaShieldAlt />
                </div>

                <div>
                  <p className="font-semibold text-[var(--ljka-primary)]">
                    {t.secureRecovery}
                  </p>

                  <p className="text-xs leading-5 text-[var(--ljka-muted)]">
                    {t.secureRecoveryDescription}
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-[var(--ljka-primary)] px-5 py-4 text-white shadow-sm">

              <p className="text-xs uppercase tracking-[0.15em] text-white/50">
                {t.community}
              </p>

              <p className="mt-1 text-sm font-semibold">
                {t.communityValues}
              </p>

              <p className="mt-1 text-xs text-white/60">
                {t.communityDescription}
              </p>

            </div>
          </div>
        </div>

        {/* FORGOT PASSWORD CARD */}

        <section className="mx-auto w-full max-w-[560px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8">

          {/* MOBILE BRANDING */}

          <div className="mb-7 text-center lg:hidden">

            <div className="mx-auto flex h-15 w-15 items-center justify-center">
              <img
                src="/img/Lakhdatar_Logo.png"
                alt="Lakhdatar Jeevan Kalyan Association"
                className="h-15 w-15 object-contain"
              />
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
              {t.forgotPassword}
            </h1>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {t.mobileDescription}
            </p>

          </div>

          {/* DESKTOP CARD TITLE */}

          <div className="mb-6 hidden lg:block">

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
              {t.accountRecovery}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
              {t.resetPassword}
            </h2>

            <p className="mt-1 text-sm leading-6 text-[var(--ljka-muted)]">
              {t.resetDescription}
            </p>

          </div>

          {/* STEP INDICATOR */}

          <div className="mb-7 grid grid-cols-3 gap-2">

            {[
              { number: 1, label: t.emailStep },
              { number: 2, label: t.verifyOtpStep },
              { number: 3, label: t.newPasswordStep },
            ].map((item) => {
              const complete = step > item.number;
              const active = step === item.number;

              return (
                <div key={item.number} className="min-w-0">

                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      complete || active
                        ? "bg-[var(--ljka-primary)]"
                        : "bg-gray-200"
                    }`}
                  />

                  <p
                    className={`mt-2 truncate text-center text-[10px] font-semibold sm:text-xs ${
                      complete || active
                        ? "text-[var(--ljka-primary)]"
                        : "text-gray-400"
                    }`}
                  >
                    {item.label}
                  </p>

                </div>
              );
            })}

          </div>

          <form
            onSubmit={handleResetPassword}
            className="space-y-5"
          >

            {/* REGISTERED EMAIL */}

            <div>

              <label
                className="ljka-recovery-label"
                htmlFor="recovery-email"
              >
                {t.registeredEmail}
              </label>

              <div className="relative">
                <input
                  id="recovery-email"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(normalizeEmail(event.target.value))
                  }
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="ljka-recovery-input pl-10"
                  disabled={otpVerified || otpLoading || loading}
                />
              </div>

            </div>

            {/* SEND OTP */}

            {!otpVerified && (
              <button
                type="button"
                onClick={sendOtp}
                disabled={otpLoading || cooldown > 0 || loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {otpLoading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {t.sendingCode}
                  </>
                ) : cooldown > 0 ? (
                  `${t.resendIn} ${cooldown}s`
                ) : (
                  <>
                    {otpSent ? t.resendCode : t.sendCode}
                    <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
                  </>
                )}
              </button>
            )}

            {/* OTP VERIFICATION */}

            {otpSent && !otpVerified && (
              <div className="rounded-xl border border-[var(--ljka-gold)]/30 bg-[var(--ljka-bg)] p-4 sm:p-5">

                <div className="mb-3 flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--ljka-primary)] shadow-sm">
                    <FaKey />
                  </div>

                  <div>

                    <p className="text-sm font-semibold text-[var(--ljka-primary)]">
                      {t.checkInbox}
                    </p>

                    <p className="mt-0.5 text-xs leading-5 text-[var(--ljka-muted)]">
                      {t.inboxDescription}
                    </p>

                  </div>
                </div>

                <label
                  className="ljka-recovery-label"
                  htmlFor="recovery-otp"
                >
                  {t.verificationCode}
                </label>

                <input
                  id="recovery-otp"
                  type="text"
                  value={otp}
                  onChange={(event) =>
                    setOtp(
                      event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6)
                    )
                  }
                  placeholder="000000"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  className="ljka-recovery-input text-center text-xl font-bold tracking-[0.55em]"
                  disabled={loading}
                />

                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={loading || otp.length !== 6}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      {t.verifying}
                    </>
                  ) : (
                    <>
                      {t.verifyEmail}
                      <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
                    </>
                  )}
                </button>

              </div>
            )}

            {/* EMAIL VERIFIED */}

            {otpVerified && (
              <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                <FaCheckCircle className="shrink-0" />
                {t.emailVerified}
              </div>
            )}

            {/* NEW PASSWORD */}

            {otpVerified && (
              <>

                <div>

                  <label
                    className="ljka-recovery-label"
                    htmlFor="new-password"
                  >
                    {t.newPassword}
                  </label>

                  <div className="relative">

                    <input
                      id="new-password"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder={t.newPasswordPlaceholder}
                      autoComplete="new-password"
                      className="ljka-recovery-input pl-10 pr-12"
                      disabled={loading}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPass((visible) => !visible)
                      }
                      aria-label={
                        showPass ? t.hidePassword : t.showPassword
                      }
                      className="ljka-recovery-eye"
                    >
                      {showPass ? <FaEyeSlash /> : <FaEye />}
                    </button>

                  </div>

                  {/* PASSWORD REQUIREMENTS */}

                  {password && (
                    <div className="mt-3 grid grid-cols-3 gap-2">

                      {[
                        [
                          t.minCharacters,
                          passwordChecks.length(password),
                        ],
                        [
                          t.oneLetter,
                          passwordChecks.letter(password),
                        ],
                        [
                          t.oneNumber,
                          passwordChecks.number(password),
                        ],
                      ].map(([label, passed]) => (
                        <p
                          key={label}
                          className={`text-[10px] font-medium sm:text-xs ${
                            passed
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          {passed ? "✓" : "•"} {label}
                        </p>
                      ))}

                    </div>
                  )}

                </div>

                {/* CONFIRM PASSWORD */}

                <div>

                  <label
                    className="ljka-recovery-label"
                    htmlFor="confirm-password"
                  >
                    {t.confirmPassword}
                  </label>

                  <div className="relative">

                    <input
                      id="confirm-password"
                      type={showPass2 ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      placeholder={t.confirmPasswordPlaceholder}
                      autoComplete="new-password"
                      className="ljka-recovery-input pl-10 pr-12"
                      disabled={loading}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPass2((visible) => !visible)
                      }
                      aria-label={
                        showPass2 ? t.hidePassword : t.showPassword
                      }
                      className="ljka-recovery-eye"
                    >
                      {showPass2 ? <FaEyeSlash /> : <FaEye />}
                    </button>

                  </div>

                </div>

                {/* CHANGE PASSWORD */}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      {t.changingPassword}
                    </>
                  ) : (
                    <>
                      {t.changePassword}
                      <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
                    </>
                  )}
                </button>

              </>
            )}

          </form>

          {/* LOGIN LINK */}

          <div className="mt-7 border-t border-gray-100 pt-5 text-center">

            <p className="text-sm text-gray-500">
              {t.rememberPassword}{" "}

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
              >
                {t.backToLogin}
              </button>

            </p>

          </div>

        </section>
      </div>

      {/* COMPONENT STYLES */}

      <style>{`
        .ljka-recovery-label {
          display: block;
          margin-bottom: 7px;
          font-size: 12px;
          font-weight: 600;
          color: var(--ljka-primary);
        }

        .ljka-recovery-input {
          width: 100%;
          border: 1px solid #d9dde3;
          border-radius: 9px;
          background: #fff;
          padding: 12px 13px;
          color: #172b3d;
          outline: none;
          font-size: 14px;
          transition: border-color .2s, box-shadow .2s;
        }

        .ljka-recovery-input::placeholder {
          color: #9ca3af;
          letter-spacing: normal;
          font-weight: 400;
        }

        .ljka-recovery-input:focus {
          border-color: var(--ljka-gold);
          box-shadow: 0 0 0 3px rgba(232, 200, 116, .14);
        }

        .ljka-recovery-input:disabled {
          background: #f8fafc;
          cursor: not-allowed;
          opacity: .75;
        }

        .ljka-recovery-leading-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #8994a1;
          font-size: 13px;
          pointer-events: none;
        }

        .ljka-recovery-eye {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #7b8794;
          padding: 5px;
          transition: color .2s;
        }

        .ljka-recovery-eye:hover {
          color: var(--ljka-primary);
        }
      `}</style>

    </div>
  );
};

export default ForgotPassword;


// import React, {
//   useContext,
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import { LJKAContext } from "../context/LJKAContext";
// import axios from "axios";
// import {
//   FaEye,
//   FaEyeSlash,
//   FaShieldAlt,
//   FaArrowRight,
//   FaEnvelope,
//   FaKey,
//   FaLock,
//   FaCheckCircle,
// } from "react-icons/fa";
// import { toastError, toastSuccess } from "../utils/toast";

// const isValidEmail = (value) =>
//   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// const passwordChecks = {
//   length: (password) => password.length >= 6,
//   letter: (password) => /[A-Za-z]/.test(password),
//   number: (password) => /[0-9]/.test(password),
// };

// const normalizeEmail = (value) =>
//   value ? value.replace(/\s+/g, "").toLowerCase() : "";

// const FORGOT_PASSWORD_DRAFT_KEY = "ljka_forgot_password_draft";

// const ForgotPassword = () => {
//   useLayoutEffect(() => {
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//     window.scrollTo(0, 0);
//   }, []);

//   const { navigate, backendUrl } = useContext(LJKAContext);

//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [otpVerified, setOtpVerified] = useState(false);
//   const [resetToken, setResetToken] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [showPass2, setShowPass2] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [otpLoading, setOtpLoading] = useState(false);
//   const [cooldown, setCooldown] = useState(0);
//   const [otpSentAt, setOtpSentAt] = useState(null);
//   const [hydrated, setHydrated] = useState(false);
//   const previousEmailRef = useRef("");

//   // Keep the recovery session in session storage. It survives route changes
//   // and refreshes, but is cleared when the browser session ends. Passwords
//   // and OTP values are deliberately never stored.
//   useEffect(() => {
//     try {
//       const saved = sessionStorage.getItem(FORGOT_PASSWORD_DRAFT_KEY);
//       const legacyToken = sessionStorage.getItem("ljka_reset_token");
//       if (saved) {
//         const draft = JSON.parse(saved);
//         const restoredEmail = normalizeEmail(draft.email);
//         setEmail(restoredEmail);
//         setOtpSent(Boolean(draft.otpSent));
//         setOtpVerified(Boolean(draft.otpVerified && (draft.resetToken || legacyToken)));
//         setResetToken(draft.resetToken || legacyToken || "");
//         setOtpSentAt(draft.otpSentAt || null);
//         previousEmailRef.current = restoredEmail;
//       } else if (legacyToken) {
//         setResetToken(legacyToken);
//         setOtpVerified(true);
//       }
//     } catch (error) {
//       console.error("Failed to restore password recovery draft:", error);
//       sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);
//       sessionStorage.removeItem("ljka_reset_token");
//     } finally {
//       setHydrated(true);
//     }
//   }, []);

//   useEffect(() => {
//     if (!hydrated) return;
//     try {
//       const hasRecoveryState = Boolean(email && (otpSent || otpVerified || resetToken));
//       if (hasRecoveryState) {
//         sessionStorage.setItem(FORGOT_PASSWORD_DRAFT_KEY, JSON.stringify({ email, otpSent, otpVerified, resetToken, otpSentAt }));
//       } else {
//         sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);
//       }
//     } catch (error) {
//       console.error("Failed to save password recovery draft:", error);
//     }
//   }, [email, hydrated, otpSent, otpSentAt, otpVerified, resetToken]);

//   useEffect(() => {
//     if (!otpSentAt) {
//       setCooldown(0);
//       return undefined;
//     }

//     const updateCooldown = () => setCooldown(Math.max(60 - Math.floor((Date.now() - otpSentAt) / 1000), 0));
//     updateCooldown();
//     const timer = setInterval(updateCooldown, 1000);

//     return () => clearInterval(timer);
//   }, [otpSentAt]);

//   useEffect(() => {
//     if (!hydrated) return;
//     const normalizedEmail = normalizeEmail(email);
//     if (previousEmailRef.current === normalizedEmail) return;
//     previousEmailRef.current = normalizedEmail;
//     setOtp("");
//     setOtpSent(false);
//     setOtpVerified(false);
//     setResetToken("");
//     setPassword("");
//     setConfirmPassword("");
//     setOtpSentAt(null);
//     sessionStorage.removeItem("ljka_reset_token");
//   }, [email, hydrated]);

//   const passwordScore = Object.values(passwordChecks).filter((check) =>
//     check(password)
//   ).length;

//   const sendOtp = async () => {
//     const normalizedEmail = normalizeEmail(email);

//     if (!normalizedEmail) {
//       toastError("Email is required");
//       return;
//     }

//     if (!isValidEmail(normalizedEmail)) {
//       toastError("Please enter a valid email address");
//       return;
//     }

//     if (cooldown > 0 || otpLoading) return;

//     try {
//       setOtpLoading(true);

//       await axios.post(
//         `${backendUrl}/api/user/forgot-password/send-otp`,
//         { email: normalizedEmail }
//       );

//       setOtp("");
//       setOtpSent(true);
//       setOtpVerified(false);
//       setResetToken("");
//       setOtpSentAt(Date.now());
//       setCooldown(60);
//       toastSuccess("Password reset code sent to your email 📩");
//     } catch (error) {
//       toastError(
//         error?.response?.data?.message ||
//           "Unable to send verification code"
//       );
//     } finally {
//       setOtpLoading(false);
//     }
//   };

//   const verifyOtp = async () => {
//     if (!otp) {
//       toastError("Please enter the verification code");
//       return;
//     }

//     if (!/^\d{6}$/.test(otp)) {
//       toastError("Verification code must be 6 digits");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(
//         `${backendUrl}/api/user/forgot-password/verify-otp`,
//         {
//           email: normalizeEmail(email),
//           otp,
//         }
//       );

//       if (!response.data?.success || !response.data?.resetToken) {
//         toastError(
//           response.data?.message || "Invalid verification code"
//         );
//         return;
//       }

//       setResetToken(response.data.resetToken);
//       setOtpVerified(true);
//       sessionStorage.setItem(
//         "ljka_reset_token",
//         response.data.resetToken
//       );
//       toastSuccess("Email verified successfully ✅");
//     } catch (error) {
//       toastError(
//         error?.response?.data?.message || "Verification failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResetPassword = async (event) => {
//     event.preventDefault();

//     if (loading) return;

//     if (!resetToken) {
//       toastError("Password reset session has expired");
//       return;
//     }

//     if (!password) {
//       toastError("Password is required");
//       return;
//     }

//     if (passwordScore < 3) {
//       toastError(
//         "Password must be at least 6 characters and include a letter and a number"
//       );
//       return;
//     }

//     if (!confirmPassword) {
//       toastError("Please confirm your password");
//       return;
//     }

//     if (password !== confirmPassword) {
//       toastError("Passwords do not match");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(
//         `${backendUrl}/api/user/reset-password`,
//         {
//           resetToken,
//           password,
//           confirmPassword,
//         }
//       );

//       if (!response.data?.success) {
//         toastError(
//           response.data?.message || "Unable to change password"
//         );
//         return;
//       }

//       sessionStorage.removeItem("ljka_reset_token");
//       sessionStorage.removeItem(FORGOT_PASSWORD_DRAFT_KEY);
//       toastSuccess("Password changed successfully. Please login.");

//       setTimeout(() => {
//         navigate("/login");
//       }, 1200);
//     } catch (error) {
//       toastError(
//         error?.response?.data?.message ||
//           "Unable to change password. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const step = otpVerified ? 3 : otpSent ? 2 : 1;

//   return (
//     <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
//       <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
//         {/* LEFT INFORMATION — SAME VISUAL LANGUAGE AS LOGIN */}
//         <div className="hidden lg:block">
//           <div className="max-w-md">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
//               LJKA ACCOUNT SECURITY
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
//               Secure your
//               <span className="block text-[var(--ljka-gold)]">
//                 LJKA account
//               </span>
//             </h1>

//             <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
//               Forgot your password? Verify your registered email address
//               and create a new password to get back to your LJKA membership.
//             </p>

//             <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
//                   <FaShieldAlt />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-[var(--ljka-primary)]">
//                     Secure Password Recovery
//                   </p>
//                   <p className="text-xs leading-5 text-[var(--ljka-muted)]">
//                     Your password can only be changed after email OTP
//                     verification.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 rounded-2xl bg-[var(--ljka-primary)] px-5 py-4 text-white shadow-sm">
//               <p className="text-xs uppercase tracking-[0.15em] text-white/50">
//                 LJKA Community
//               </p>
//               <p className="mt-1 text-sm font-semibold">
//                 Trust • Humanity • Cooperation
//               </p>
//               <p className="mt-1 text-xs text-white/60">
//                 Together for a stronger and caring society.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* FORGOT PASSWORD CARD */}
//         <section className="mx-auto w-full max-w-[560px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8">
//           {/* MOBILE BRANDING */}
//           <div className="mb-7 text-center lg:hidden">
//             <div className="mx-auto flex h-15 w-15 items-center justify-center">
//               <img
//                 src="/img/Lakhdatar_Logo.png"
//                 alt="Lakhdatar Jeevan Kalyan Association"
//                 className="h-15 w-15 object-contain"
//               />
//             </div>
//             <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
//               Forgot Password?
//             </h1>
//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               Recover access to your LJKA account
//             </p>
//           </div>

//           {/* DESKTOP CARD TITLE */}
//           <div className="mb-6 hidden lg:block">
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
//               Account Recovery
//             </p>
//             <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
//               Reset your password
//             </h2>
//             <p className="mt-1 text-sm leading-6 text-[var(--ljka-muted)]">
//               Follow the steps below to securely reset your password.
//             </p>
//           </div>

//           {/* STEP INDICATOR */}
//           <div className="mb-7 grid grid-cols-3 gap-2">
//             {[
//               { number: 1, label: "Email" },
//               { number: 2, label: "Verify OTP" },
//               { number: 3, label: "New Password" },
//             ].map((item) => {
//               const complete = step > item.number;
//               const active = step === item.number;

//               return (
//                 <div key={item.number} className="min-w-0">
//                   <div
//                     className={`h-1.5 rounded-full transition-colors ${
//                       complete || active
//                         ? "bg-[var(--ljka-primary)]"
//                         : "bg-gray-200"
//                     }`}
//                   />
//                   <p
//                     className={`mt-2 truncate text-center text-[10px] font-semibold sm:text-xs ${
//                       complete || active
//                         ? "text-[var(--ljka-primary)]"
//                         : "text-gray-400"
//                     }`}
//                   >
//                     {item.label}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>

//           <form onSubmit={handleResetPassword} className="space-y-5">
//             {/* EMAIL */}
//             <div>
//               <label className="ljka-recovery-label" htmlFor="recovery-email">
//                 Registered Email Address
//               </label>
//               <div className="relative">
//                 <input
//                   id="recovery-email"
//                   type="email"
//                   value={email}
//                   onChange={(event) =>
//                     setEmail(normalizeEmail(event.target.value))
//                   }
//                   placeholder="you@example.com"
//                   autoComplete="email"
//                   className="ljka-recovery-input pl-10"
//                   disabled={otpVerified}
//                 />
//               </div>
//             </div>

//             {/* SEND OTP */}
//             {!otpVerified && (
//               <button
//                 type="button"
//                 onClick={sendOtp}
//                 disabled={otpLoading || cooldown > 0}
//                 className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {otpLoading ? (
//                   <>
//                     <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                     Sending verification code...
//                   </>
//                 ) : cooldown > 0 ? (
//                   `Resend OTP in ${cooldown}s`
//                 ) : (
//                   <>
//                     {otpSent ? "Resend Verification Code" : "Send Verification Code"}
//                     <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
//                   </>
//                 )}
//               </button>
//             )}

//             {/* OTP */}
//             {otpSent && !otpVerified && (
//               <div className="rounded-xl border border-[var(--ljka-gold)]/30 bg-[var(--ljka-bg)] p-4 sm:p-5">
//                 <div className="mb-3 flex items-start gap-3">
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--ljka-primary)] shadow-sm">
//                     <FaKey />
//                   </div>
//                   <div>
//                     <p className="text-sm font-semibold text-[var(--ljka-primary)]">
//                       Check your inbox
//                     </p>
//                     <p className="mt-0.5 text-xs leading-5 text-[var(--ljka-muted)]">
//                       Enter the 6-digit verification code sent to your email.
//                     </p>
//                   </div>
//                 </div>

//                 <label className="ljka-recovery-label" htmlFor="recovery-otp">
//                   Verification Code
//                 </label>
//                 <input
//                   id="recovery-otp"
//                   type="text"
//                   value={otp}
//                   onChange={(event) =>
//                     setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
//                   }
//                   placeholder="000000"
//                   inputMode="numeric"
//                   autoComplete="one-time-code"
//                   maxLength={6}
//                   className="ljka-recovery-input text-center text-xl font-bold tracking-[0.55em]"
//                   disabled={loading}
//                 />

//                 <button
//                   type="button"
//                   onClick={verifyOtp}
//                   disabled={loading || otp.length !== 6}
//                   className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {loading ? (
//                     <>
//                       <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                       Verifying...
//                     </>
//                   ) : (
//                     <>
//                       Verify Email
//                       <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
//                     </>
//                   )}
//                 </button>
//               </div>
//             )}

//             {/* VERIFIED */}
//             {otpVerified && (
//               <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
//                 <FaCheckCircle className="shrink-0" />
//                 Email verified successfully
//               </div>
//             )}

//             {/* NEW PASSWORD */}
//             {otpVerified && (
//               <>
//                 <div>
//                   <label className="ljka-recovery-label" htmlFor="new-password">
//                     New Password
//                   </label>
//                   <div className="relative">
//                     <input
//                       id="new-password"
//                       type={showPass ? "text" : "password"}
//                       value={password}
//                       onChange={(event) => setPassword(event.target.value)}
//                       placeholder="Create a new password"
//                       autoComplete="new-password"
//                       className="ljka-recovery-input pl-10 pr-12"
//                       disabled={loading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPass((visible) => !visible)}
//                       aria-label={showPass ? "Hide password" : "Show password"}
//                       className="ljka-recovery-eye"
//                     >
//                       {showPass ? <FaEyeSlash /> : <FaEye />}
//                     </button>
//                   </div>

//                   {password && (
//                     <div className="mt-3 grid grid-cols-3 gap-2">
//                       {[
//                         ["6+ characters", passwordChecks.length(password)],
//                         ["A letter", passwordChecks.letter(password)],
//                         ["A number", passwordChecks.number(password)],
//                       ].map(([label, passed]) => (
//                         <p
//                           key={label}
//                           className={`text-[10px] font-medium sm:text-xs ${
//                             passed ? "text-green-600" : "text-red-500"
//                           }`}
//                         >
//                           {passed ? "✓" : "•"} {label}
//                         </p>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* CONFIRM PASSWORD */}
//                 <div>
//                   <label
//                     className="ljka-recovery-label"
//                     htmlFor="confirm-password"
//                   >
//                     Confirm New Password
//                   </label>
//                   <div className="relative">
//                     <input
//                       id="confirm-password"
//                       type={showPass2 ? "text" : "password"}
//                       value={confirmPassword}
//                       onChange={(event) =>
//                         setConfirmPassword(event.target.value)
//                       }
//                       placeholder="Enter your new password again"
//                       autoComplete="new-password"
//                       className="ljka-recovery-input pl-10 pr-12"
//                       disabled={loading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPass2((visible) => !visible)}
//                       aria-label={
//                         showPass2 ? "Hide password" : "Show password"
//                       }
//                       className="ljka-recovery-eye"
//                     >
//                       {showPass2 ? <FaEyeSlash /> : <FaEye />}
//                     </button>
//                   </div>
//                 </div>

//                 {/* CHANGE PASSWORD */}
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {loading ? (
//                     <>
//                       <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                       Changing Password...
//                     </>
//                   ) : (
//                     <>
//                       Change Password
//                       <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
//                     </>
//                   )}
//                 </button>
//               </>
//             )}
//           </form>

//           {/* LOGIN LINK */}
//           <div className="mt-7 border-t border-gray-100 pt-5 text-center">
//             <p className="text-sm text-gray-500">
//               Remember your password?{" "}
//               <button
//                 type="button"
//                 onClick={() => navigate("/login")}
//                 className="font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
//               >
//                 Back to Login
//               </button>
//             </p>
//           </div>
//         </section>
//       </div>

//       <style>{`
//         .ljka-recovery-label {
//           display: block;
//           margin-bottom: 7px;
//           font-size: 12px;
//           font-weight: 600;
//           color: var(--ljka-primary);
//         }

//         .ljka-recovery-input {
//           width: 100%;
//           border: 1px solid #d9dde3;
//           border-radius: 9px;
//           background: #fff;
//           padding: 12px 13px;
//           color: #172b3d;
//           outline: none;
//           font-size: 14px;
//           transition: border-color .2s, box-shadow .2s;
//         }

//         .ljka-recovery-input::placeholder {
//           color: #9ca3af;
//           letter-spacing: normal;
//           font-weight: 400;
//         }

//         .ljka-recovery-input:focus {
//           border-color: var(--ljka-gold);
//           box-shadow: 0 0 0 3px rgba(232, 200, 116, .14);
//         }

//         .ljka-recovery-input:disabled {
//           background: #f8fafc;
//           cursor: not-allowed;
//           opacity: .75;
//         }

//         .ljka-recovery-leading-icon {
//           position: absolute;
//           left: 13px;
//           top: 50%;
//           transform: translateY(-50%);
//           color: #8994a1;
//           font-size: 13px;
//           pointer-events: none;
//         }

//         .ljka-recovery-eye {
//           position: absolute;
//           right: 13px;
//           top: 50%;
//           transform: translateY(-50%);
//           color: #7b8794;
//           padding: 5px;
//           transition: color .2s;
//         }

//         .ljka-recovery-eye:hover {
//           color: var(--ljka-primary);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ForgotPassword;