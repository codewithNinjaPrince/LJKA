import {
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";

import axios from "axios";
import { FaEye, FaEyeSlash, FaShieldAlt } from "react-icons/fa";

import {
  toastError,
  toastSuccess,
  toastInfo,
} from "../utils/toast";

const SIGNUP_STORAGE_KEY = "ljka_signup_draft";

/* ---------------- TRANSLATIONS ---------------- */

const registerContent = {
  en: {
    membership: "LJKA MEMBERSHIP",
    becomePart: "Become a part of",

    description:
      "Join Lakhdatar Jeevan Kalyan Association and become part of a community built around trust, humanity, cooperation and social responsibility.",

    secureTitle: "Simple & Secure Registration",
    secureDescription:
      "Your email is used for account communication.",

    registrationFee: "Registration Fee",
    feeDescription:
      "Free registration · Annual Varshik Sahayata Shulk: ₹365",

    mobileTitle: "Become a Member",
    mobileSubtitle: "Create your LJKA account securely",

    membershipRegistration: "Membership Registration",
    createAccount: "Create your account",
    accountSubtitle: "Create a secure LJKA account.",

    fullName: "Full Name",
    fullNamePlaceholder: "Enter your full name",

    mobile: "Mobile Number",
    mobilePlaceholder: "Enter your 10 digit mobile number",

    email: "Email Address",
    emailPlaceholder: "you@example.com",

    password: "Create Password",
    passwordPlaceholder: "Create a password",

    confirmPassword: "Confirm Password",
    confirmPasswordPlaceholder: "Confirm your password",

    chars: "6+ chars",
    letter: "Letter",
    number: "Number",

    agree: "I agree to the",
    terms: "Terms & Conditions",
    and: "and",
    privacy: "Privacy Policy",

    creating: "Creating account...",
    submit: "Create LJKA Account",

    alreadyAccount: "Already have an account?",
    login: "Login",

    // Validation messages
    nameRequired: "Full Name is required",
    invalidName: "Please enter a valid full name",

    emailRequired: "Email is required",
    invalidEmail: "Please enter a valid email address",

    invalidMobile:
      "Please enter a valid 10 digit mobile number",

    passwordRequired: "Password is required",

    passwordStrength:
      "Password must be at least 6 characters and include a letter and a number",

    confirmRequired: "Please confirm your password",
    passwordMismatch: "Passwords do not match",

    termsRequired:
      "Please accept the Terms & Conditions to continue",

    registrationFailed: "Registration failed",

    accountCreated:
      "Account created 🎉 Let's finish your KYC",

    loginRequired:
      "Account created 🎉 Please login to continue",

    accountExists:
      "Account already exists. Please login 🙂",

    mobileExists:
      "This mobile number has already been registered. Please use a different number or contact LJKA.",

    somethingWrong: "Something went wrong",
  },

  hi: {
    membership: "LJKA सदस्यता",
    becomePart: "हिस्सा बनें",

    description:
      "लखदातार जीवन कल्याण एसोसिएशन से जुड़ें और विश्वास, मानवता, सहयोग एवं सामाजिक जिम्मेदारी पर आधारित समुदाय का हिस्सा बनें।",

    secureTitle: "सरल एवं सुरक्षित पंजीकरण",
    secureDescription:
      "आपके ईमेल का उपयोग खाता संबंधी सूचनाओं के लिए किया जाता है।",

    registrationFee: "पंजीकरण शुल्क",
    feeDescription:
      "निःशुल्क पंजीकरण · वार्षिक सहायता शुल्क: ₹365",

    mobileTitle: "सदस्य बनें",
    mobileSubtitle: "अपना LJKA खाता सुरक्षित रूप से बनाएं",

    membershipRegistration: "सदस्यता पंजीकरण",
    createAccount: "अपना खाता बनाएं",
    accountSubtitle: "अपना सुरक्षित LJKA खाता बनाएं।",

    fullName: "पूरा नाम",
    fullNamePlaceholder: "अपना पूरा नाम दर्ज करें",

    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "अपना 10 अंकों का मोबाइल नंबर दर्ज करें",

    email: "ईमेल पता",
    emailPlaceholder: "you@example.com",

    password: "पासवर्ड बनाएं",
    passwordPlaceholder: "अपना पासवर्ड बनाएं",

    confirmPassword: "पासवर्ड की पुष्टि करें",
    confirmPasswordPlaceholder: "दोबारा पासवर्ड दर्ज करें",

    chars: "6+ अक्षर",
    letter: "अक्षर",
    number: "अंक",

    agree: "मैं",
    terms: "नियम एवं शर्तों",
    and: "और",
    privacy: "गोपनीयता नीति से सहमत हूँ",

    creating: "खाता बनाया जा रहा है...",
    submit: "LJKA खाता बनाएं",

    alreadyAccount: "क्या आपका पहले से खाता है?",
    login: "लॉगिन करें",

    // Validation messages
    nameRequired: "पूरा नाम दर्ज करना आवश्यक है",
    invalidName: "कृपया एक मान्य पूरा नाम दर्ज करें",

    emailRequired: "ईमेल दर्ज करना आवश्यक है",
    invalidEmail: "कृपया एक मान्य ईमेल पता दर्ज करें",

    invalidMobile:
      "कृपया एक मान्य 10 अंकों का मोबाइल नंबर दर्ज करें",

    passwordRequired: "पासवर्ड दर्ज करना आवश्यक है",

    passwordStrength:
      "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए और उसमें एक अंग्रेजी अक्षर तथा एक अंक होना चाहिए।",

    confirmRequired: "कृपया अपने पासवर्ड की पुष्टि करें",
    passwordMismatch: "दोनों पासवर्ड मेल नहीं खाते हैं",

    termsRequired:
      "आगे बढ़ने के लिए कृपया नियम एवं शर्तों को स्वीकार करें",

    registrationFailed: "पंजीकरण असफल रहा",

    accountCreated:
      "खाता सफलतापूर्वक बन गया 🎉 अब अपनी KYC पूरी करें",

    loginRequired:
      "खाता बन गया 🎉 आगे बढ़ने के लिए लॉगिन करें",

    accountExists:
      "खाता पहले से मौजूद है। कृपया लॉगिन करें 🙂",

    mobileExists:
      "यह मोबाइल नंबर पहले से पंजीकृत है। कृपया दूसरा नंबर इस्तेमाल करें या LJKA से संपर्क करें।",

    somethingWrong: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
  },
};

/* ---------------- HELPERS ---------------- */

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const isValidMobile = (value) =>
  /^[6-9]\d{9}$/.test(value);

const passwordChecks = {
  length: (p) => p.length >= 6,
  letter: (p) => /[A-Za-z]/.test(p),
  number: (p) => /[0-9]/.test(p),
};

const getPasswordScore = (p) =>
  Object.values(passwordChecks).filter((fn) => fn(p)).length;

const normalizeEmail = (value) => {
  if (!value) return "";
  return value.replace(/\s+/g, "").toLowerCase();
};

/* ---------------- REGISTER COMPONENT ---------------- */

const Register = () => {
  const { language } = useLanguage();

  const t = registerContent[language] || registerContent.hi;

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  }, []);

  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const { setToken, setUser, navigate, backendUrl } =
    useContext(LJKAContext);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const [hydrated, setHydrated] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const passwordScore = getPasswordScore(password);

  /* ---------------- RESTORE DRAFT ---------------- */

  useEffect(() => {
    let restoredData = null;

    try {
      const saved = localStorage.getItem(SIGNUP_STORAGE_KEY);

      if (saved) {
        restoredData = JSON.parse(saved);
      }
    } catch {
      localStorage.removeItem(SIGNUP_STORAGE_KEY);
    }

    if (restoredData) {
      setFullName(restoredData.fullName || "");
      setEmail(restoredData.email || "");
      setMobile(restoredData.mobile || "");
      setAgreeTerms(!!restoredData.agreeTerms);
    }

    setHydrated(true);
  }, []);

  /* ---------------- PERSIST DRAFT ---------------- */

  useEffect(() => {
    if (!hydrated) return;

    const data = {
      fullName,
      email,
      mobile,
      agreeTerms,
    };

    localStorage.setItem(
      SIGNUP_STORAGE_KEY,
      JSON.stringify(data)
    );
  }, [
    fullName,
    email,
    mobile,
    agreeTerms,
    hydrated,
  ]);

  /* ---------------- SUBMIT REGISTRATION ---------------- */

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    const normalized = normalizeEmail(email);

    if (!fullName.trim()) {
      toastError(t.nameRequired);
      return;
    }

    if (fullName.trim().length < 3) {
      toastError(t.invalidName);
      return;
    }

    if (!normalized) {
      toastError(t.emailRequired);
      return;
    }

    if (!isValidEmail(normalized)) {
      toastError(t.invalidEmail);
      return;
    }

    if (!isValidMobile(mobile)) {
      toastError(t.invalidMobile);
      return;
    }

    if (!password) {
      toastError(t.passwordRequired);
      return;
    }

    if (passwordScore < 3) {
      toastError(t.passwordStrength);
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

    if (!agreeTerms) {
      toastError(t.termsRequired);
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/user/register`,
        {
          fullName: fullName.trim().toUpperCase(),
          email: normalized,
          mobile,
          password,
          confirmPassword,
          agreeTerms,
        }
      );

      if (!res.data?.success) {
        toastError(
          res.data?.message || t.registrationFailed
        );
        return;
      }

      /*
        Registration succeeded.
        Remove the temporary registration draft.
      */

      localStorage.removeItem(SIGNUP_STORAGE_KEY);

      try {
        const loginRes = await axios.post(
          `${backendUrl}/api/user/login`,
          {
            email: normalized,
            password,
          }
        );

        if (loginRes.data?.success) {
          const { token, user } = loginRes.data;

          setToken(token);
          setUser(user);

          localStorage.setItem("token", token);

          localStorage.setItem(
            "kycCompleted",
            String(!!user?.kycCompleted)
          );

          if (user?.fullName) {
            localStorage.setItem(
              "userName",
              user.fullName
            );
          }

          toastSuccess(t.accountCreated);

          navigate("/kyc", { replace: true });

          return;
        }
      } catch {
        // Auto-login failed; user can login manually.
      }

      toastInfo(t.loginRequired);

      navigate("/login");
    } catch (err) {
      const response = err?.response;

      if (response?.data?.code === "EMAIL_EXISTS") {
        toastInfo(t.accountExists);

        localStorage.removeItem(SIGNUP_STORAGE_KEY);

        navigate("/login");

        return;
      }

      if (response?.data?.code === "MOBILE_EXISTS") {
        toastError(t.mobileExists);
        return;
      }

      toastError(
        response?.data?.message || t.somethingWrong
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT INFORMATION */}

        <div className="hidden lg:block">
          <div className="max-w-md">

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
              {t.membership}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
              {t.becomePart}

              <span className="block text-[var(--ljka-gold)]">
                LJKA
              </span>
            </h1>

            <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
              {t.description}
            </p>

            {/* SECURE REGISTRATION */}

            <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
                  <FaShieldAlt />
                </div>

                <div>
                  <p className="font-semibold text-[var(--ljka-primary)]">
                    {t.secureTitle}
                  </p>

                  <p className="text-xs text-[var(--ljka-muted)]">
                    {t.secureDescription}
                  </p>
                </div>

              </div>
            </div>

            {/* REGISTRATION FEE */}

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[var(--ljka-primary)] px-5 py-4 text-white shadow-sm">

              <div className="text-2xl font-bold text-[var(--ljka-gold)]">
                ₹0
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {t.registrationFee}
                </p>

                <p className="text-xs text-white/65">
                  {t.feeDescription}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* REGISTER CARD */}

        <form
          onSubmit={onSubmitHandler}
          className="mx-auto w-full max-w-[560px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
        >

          {/* MOBILE HEADING */}

          <div className="mb-6 text-center lg:hidden">

            <div className="mx-auto flex h-15 w-15 items-center justify-center">
              <img
                src="/img/Lakhdatar_Logo.png"
                alt="Lakhdatar Jeevan Kalyan Association"
                className="h-15 w-15 object-contain"
              />
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
              {t.mobileTitle}
            </h1>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {t.mobileSubtitle}
            </p>

          </div>

          {/* DESKTOP CARD TITLE */}

          <div className="mb-7 hidden lg:block">

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
              {t.membershipRegistration}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
              {t.createAccount}
            </h2>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {t.accountSubtitle}
            </p>

          </div>

          {/* FORM */}

          <div className="space-y-4">

            {/* FULL NAME */}

            <div>
              <label
                htmlFor="register-fullName"
                className="ljka-label"
              >
                {t.fullName}{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="register-fullName"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value.toUpperCase())
                }
                placeholder={t.fullNamePlaceholder}
                className="ljka-input"
                autoComplete="name"
                required
              />
            </div>

            {/* MOBILE NUMBER */}

            <div>
              <label
                htmlFor="register-mobile"
                className="ljka-label"
              >
                {t.mobile}{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="register-mobile"
                type="tel"
                value={mobile}
                onChange={(e) =>
                  setMobile(
                    e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10)
                  )
                }
                placeholder={t.mobilePlaceholder}
                inputMode="numeric"
                maxLength={10}
                className="ljka-input"
                autoComplete="tel"
                required
              />
            </div>

            {/* EMAIL ADDRESS */}

            <div>
              <label
                htmlFor="register-email"
                className="ljka-label"
              >
                {t.email}{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="register-email"
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(normalizeEmail(e.target.value))
                }
                placeholder={t.emailPlaceholder}
                className="ljka-input"
                autoComplete="email"
                required
              />
            </div>

            {/* CREATE PASSWORD */}

            <div>
              <label
                htmlFor="register-password"
                className="ljka-label"
              >
                {t.password}{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">

                <input
                  id="register-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder={t.passwordPlaceholder}
                  className="ljka-input pr-12"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="ljka-eye"
                  aria-label={
                    showPass
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>
            </div>

            {/* PASSWORD REQUIREMENTS */}

            {password && (
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-gray-50 p-3 text-[11px] font-medium">

                <span
                  className={
                    passwordChecks.length(password)
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {passwordChecks.length(password)
                    ? "✓"
                    : "×"}{" "}
                  {t.chars}
                </span>

                <span
                  className={
                    passwordChecks.letter(password)
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {passwordChecks.letter(password)
                    ? "✓"
                    : "×"}{" "}
                  {t.letter}
                </span>

                <span
                  className={
                    passwordChecks.number(password)
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {passwordChecks.number(password)
                    ? "✓"
                    : "×"}{" "}
                  {t.number}
                </span>

              </div>
            )}

            {/* CONFIRM PASSWORD */}

            <div>
              <label
                htmlFor="register-confirmPassword"
                className="ljka-label"
              >
                {t.confirmPassword}{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">

                <input
                  id="register-confirmPassword"
                  type={showPass2 ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder={t.confirmPasswordPlaceholder}
                  className="ljka-input pr-12"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPass2(!showPass2)}
                  className="ljka-eye"
                  aria-label={
                    showPass2
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPass2 ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>
            </div>

            {/* TERMS AND PRIVACY */}

            <div className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-5 text-gray-600">

              <input
                id="register-agreeTerms"
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) =>
                  setAgreeTerms(e.target.checked)
                }
                className="mt-1 accent-[var(--ljka-primary)]"
                required
              />

              <label
                htmlFor="register-agreeTerms"
                className="cursor-pointer"
              >
                {t.agree}{" "}

                <button
                  type="button"
                  onClick={() =>
                    navigate("/terms-conditions", {
                      state: { from: "/register" },
                    })
                  }
                  className="cursor-pointer font-semibold text-[var(--ljka-primary)] underline"
                >
                  {t.terms}
                </button>{" "}

                {t.and}{" "}

                <button
                  type="button"
                  onClick={() =>
                    navigate("/privacy-policy", {
                      state: { from: "/register" },
                    })
                  }
                  className="cursor-pointer font-semibold text-[var(--ljka-primary)] underline"
                >
                  {t.privacy}
                </button>

                {language === "hi" ? "।" : "."}
              </label>

            </div>

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {t.creating}
                </>
              ) : (
                t.submit
              )}
            </button>

          </div>

          {/* LOGIN LINK */}

          <div className="mt-6 border-t border-gray-100 pt-5 text-center">

            <p className="text-sm text-gray-500">

              {t.alreadyAccount}{" "}

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-semibold text-[var(--ljka-primary)] hover:text-[var(--ljka-gold)]"
              >
                {t.login}
              </button>

            </p>
          </div>

        </form>
      </div>

      {/* STYLES */}

      <style>{`
        .ljka-label {
          display:block;
          margin-bottom:6px;
          font-size:12px;
          font-weight:600;
          color:var(--ljka-primary);
        }

        .ljka-input {
          width:100%;
          border:1px solid #d9dde3;
          border-radius:9px;
          background:#fff;
          padding:11px 13px;
          color:#172b3d;
          outline:none;
          font-size:14px;
          transition:.2s;
        }

        .ljka-input.pr-12 {
          padding-right:3rem;
        }

        .ljka-input::placeholder {
          color:#9ca3af;
        }

        .ljka-input:focus {
          border-color:var(--ljka-gold);
          box-shadow:0 0 0 3px rgba(232,200,116,.14);
        }

        .ljka-input:disabled {
          opacity:.55;
          cursor:not-allowed;
        }

        .ljka-gold-btn {
          width:100%;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          border-radius:9px;
          background:var(--ljka-gold);
          color:var(--ljka-primary);
          padding:11px 16px;
          font-size:13px;
          font-weight:700;
          transition:.2s;
        }

        .ljka-gold-btn:hover {
          filter:brightness(.96);
        }

        .ljka-gold-btn:disabled {
          opacity:.55;
          cursor:not-allowed;
        }

        .ljka-eye {
          position:absolute;
          right:13px;
          top:50%;
          transform:translateY(-50%);
          color:#7b8794;
          padding:5px;
        }

        .ljka-eye:hover {
          color:var(--ljka-primary);
        }
      `}</style>
    </div>
  );
};

export default Register;


// import { useContext, useEffect, useLayoutEffect, useState } from "react";
// import { LJKAContext } from "../context/LJKAContext";
// import axios from "axios";
// import { FaEye, FaEyeSlash, FaShieldAlt } from "react-icons/fa";
// import { toastError, toastSuccess, toastInfo } from "../utils/toast";

// const SIGNUP_STORAGE_KEY = "ljka_signup_draft";

// /* ---------------- HELPERS ---------------- */

// const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
// const isValidMobile = (value) => /^[6-9]\d{9}$/.test(value);

// const passwordChecks = {
//   length: (p) => p.length >= 6,
//   letter: (p) => /[A-Za-z]/.test(p),
//   number: (p) => /[0-9]/.test(p),
// };

// const getPasswordScore = (p) =>
//   Object.values(passwordChecks).filter((fn) => fn(p)).length;

// const normalizeEmail = (value) => {
//   if (!value) return "";
//   return value.replace(/\s+/g, "").toLowerCase();
// };

// const Register = () => {
//   useLayoutEffect(() => {
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//     window.scrollTo(0, 0);
//   }, []);

//   const [loading, setLoading] = useState(false);
//   const [agreeTerms, setAgreeTerms] = useState(false);

//   const { setToken, setUser, navigate, backendUrl } = useContext(LJKAContext);

//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");

//   const [hydrated, setHydrated] = useState(false);

//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPass, setShowPass] = useState(false);
//   const [showPass2, setShowPass2] = useState(false);

//   const passwordScore = getPasswordScore(password);

//   /* ---------------- RESTORE DRAFT ---------------- */

//   useEffect(() => {
//     let restoredData = null;

//     try {
//       const saved = localStorage.getItem(SIGNUP_STORAGE_KEY);

//       if (saved) {
//         restoredData = JSON.parse(saved);
//       }
//     } catch {
//       localStorage.removeItem(SIGNUP_STORAGE_KEY);
//     }

//     if (restoredData) {
//       setFullName(restoredData.fullName || "");
//       setEmail(restoredData.email || "");
//       setMobile(restoredData.mobile || "");

//       setAgreeTerms(!!restoredData.agreeTerms);
//     }

//     setHydrated(true);
//   }, []);

//   /* ---------------- PERSIST DRAFT ---------------- */

//   useEffect(() => {
//     if (!hydrated) return;

//     const data = {
//       fullName,
//       email,
//       mobile,
//       agreeTerms,
//     };

//     localStorage.setItem(SIGNUP_STORAGE_KEY, JSON.stringify(data));
//   }, [
//     fullName,
//     email,
//     mobile,
//     agreeTerms,
//     hydrated,
//   ]);

//   /* ---------------- SUBMIT REGISTRATION ---------------- */

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     const normalized = normalizeEmail(email);

//     if (!fullName.trim()) {
//       toastError("Full Name is required");
//       return;
//     }

//     if (fullName.trim().length < 3) {
//       toastError("Please enter a valid full name");
//       return;
//     }

//     if (!normalized) {
//       toastError("Email is required");
//       return;
//     }

//     if (!isValidEmail(normalized)) {
//       toastError("Please enter a valid email address");
//       return;
//     }

//     if (!isValidMobile(mobile)) {
//       toastError("Please enter a valid 10 digit mobile number");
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

//     if (!agreeTerms) {
//       toastError("Please accept the Terms & Conditions to continue");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await axios.post(`${backendUrl}/api/user/register`, {
//         fullName: fullName.trim().toUpperCase(),
//         email: normalized,
//         mobile,
//         password,
//         confirmPassword,
//         agreeTerms,
//       });

//       if (!res.data?.success) {
//         toastError(res.data?.message || "Registration failed");
//         return;
//       }

//       /*
//         Registration succeeded.
//         The temporary registration draft is no longer required.
//       */
//       localStorage.removeItem(SIGNUP_STORAGE_KEY);

//       try {
//         const loginRes = await axios.post(`${backendUrl}/api/user/login`, {
//           email: normalized,
//           password,
//         });

//         if (loginRes.data?.success) {
//           const { token, user } = loginRes.data;

//           setToken(token);
//           setUser(user);

//           localStorage.setItem("token", token);

//           localStorage.setItem(
//             "kycCompleted",
//             String(!!user?.kycCompleted)
//           );

//           if (user?.fullName) {
//             localStorage.setItem("userName", user.fullName);
//           }

//           toastSuccess("Account created 🎉 Let's finish your KYC");

//           navigate("/kyc", { replace: true });

//           return;
//         }
//       } catch {
//         // Auto-login failed; user can login manually.
//       }

//       toastInfo("Account created 🎉 Please login to continue");

//       navigate("/login");
//     } catch (err) {
//       const response = err?.response;

//       if (response?.data?.code === "EMAIL_EXISTS") {
//         toastInfo("Account already exists. Please login 🙂");

//         localStorage.removeItem(SIGNUP_STORAGE_KEY);

//         navigate("/login");

//         return;
//       }

//       if (response?.data?.code === "MOBILE_EXISTS") {
//         toastError("This mobile number has already been registered. Please use a different number or contact LJKA.");
//         return;
//       }

//       toastError(
//         response?.data?.message || "Something went wrong"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
//       <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

//         {/* LEFT INFORMATION */}
//         <div className="hidden lg:block">
//           <div className="max-w-md">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
//               LJKA MEMBERSHIP
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
//               Become a part of
//               <span className="block text-[var(--ljka-gold)]">LJKA</span>
//             </h1>

//             <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
//               Join Lakhdatar Jeevan Kalyan Association and become part of a
//               community built around trust, humanity, cooperation and social
//               responsibility.
//             </p>

//             <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
//                   <FaShieldAlt />
//                 </div>

//                 <div>
//                   <p className="font-semibold text-[var(--ljka-primary)]">
//                     Simple & Secure Registration
//                   </p>

//                   <p className="text-xs text-[var(--ljka-muted)]">
//                     Your email is used for account communication.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[var(--ljka-primary)] px-5 py-4 text-white shadow-sm">
//               <div className="text-2xl font-bold text-[var(--ljka-gold)]">
//                 ₹0
//               </div>

//               <div>
//                 <p className="text-sm font-semibold">Registration Fee</p>

//                 <p className="text-xs text-white/65">
//                   Free registration · Annual Varshik Sahayata Shulk: ₹365
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* REGISTER CARD */}
//         <form
//           onSubmit={onSubmitHandler}
//           className="mx-auto w-full max-w-[560px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
//         >

//           {/* MOBILE HEADING */}
//           <div className="mb-6 text-center lg:hidden">
//             <div className="mx-auto flex h-15 w-15 items-center justify-center">
//               <img
//                 src="/img/Lakhdatar_Logo.png"
//                 alt="Lakhdatar Jeevan Kalyan Association"
//                 className="h-15 w-15 object-contain"
//               />
//             </div>

//             <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
//               Become a Member
//             </h1>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               Create your LJKA account securely
//             </p>
//           </div>

//           {/* DESKTOP CARD TITLE */}
//           <div className="mb-7 hidden lg:block">
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
//               Membership Registration
//             </p>

//             <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
//               Create your account
//             </h2>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               Create a secure LJKA account.
//             </p>
//           </div>

//           {/* FORM */}
//           <div className="space-y-4">

//             <div>
//               <label className="ljka-label">
//                 Full Name <span className="text-red-500">*</span>
//               </label>

//               <input
//                 value={fullName}
//                 onChange={(e) => setFullName(e.target.value.toUpperCase())}
//                 placeholder="Enter your full name"
//                 className="ljka-input"
//                 required
//               />
//             </div>

//             <div>
//               <label className="ljka-label">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="tel"
//                 value={mobile}
//                 onChange={(e) =>
//                   setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
//                 }
//                 placeholder="Enter your 10 digit mobile number"
//                 inputMode="numeric"
//                 maxLength={10}
//                 className="ljka-input"
//                 required
//               />
//             </div>


//             <div>
//               <label className="ljka-label">
//                 Email Address <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) =>
//                   setEmail(normalizeEmail(e.target.value))
//                 }
//                 placeholder="you@example.com"
//                 className="ljka-input"
//                 required
//               />
//             </div>

//             <div>
//               <label className="ljka-label">
//                 Create Password <span className="text-red-500">*</span>
//               </label>

//               <div className="relative">
//                 <input
//                   type={showPass ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Create a password"
//                   className="ljka-input pr-12"
//                   required
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPass(!showPass)}
//                   className="ljka-eye"
//                 >
//                   {showPass ? <FaEyeSlash /> : <FaEye />}
//                 </button>
//               </div>
//             </div>

//             {password && (
//               <div className="grid grid-cols-3 gap-2 rounded-lg bg-gray-50 p-3 text-[11px] font-medium">
//                 <span
//                   className={
//                     passwordChecks.length(password)
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }
//                 >
//                   {passwordChecks.length(password) ? "✓" : "×"} 6+ chars
//                 </span>

//                 <span
//                   className={
//                     passwordChecks.letter(password)
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }
//                 >
//                   {passwordChecks.letter(password) ? "✓" : "×"} Letter
//                 </span>

//                 <span
//                   className={
//                     passwordChecks.number(password)
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }
//                 >
//                   {passwordChecks.number(password) ? "✓" : "×"} Number
//                 </span>
//               </div>
//             )}

//             <div>
//               <label className="ljka-label">
//                 Confirm Password <span className="text-red-500">*</span>
//               </label>

//               <div className="relative">
//                 <input
//                   type={showPass2 ? "text" : "password"}
//                   value={confirmPassword}
//                   onChange={(e) =>
//                     setConfirmPassword(e.target.value)
//                   }
//                   placeholder="Confirm your password"
//                   className="ljka-input pr-12"
//                   required
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPass2(!showPass2)}
//                   className="ljka-eye"
//                 >
//                   {showPass2 ? <FaEyeSlash /> : <FaEye />}
//                 </button>
//               </div>
//             </div>

//             <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-5 text-gray-600">
//               <input
//                 type="checkbox"
//                 checked={agreeTerms}
//                 onChange={(e) =>
//                   setAgreeTerms(e.target.checked)
//                 }
//                 className="mt-1 accent-[var(--ljka-primary)]"
//                 required
//               />

//               <span>
//                 I agree to the{" "}
//                 <span
//                   onClick={() =>
//                     navigate("/terms-conditions", {
//                       state: { from: "/register" },
//                     })
//                   }
//                   className="font-semibold text-[var(--ljka-primary)] underline cursor-pointer"
//                 >
//                   Terms & Conditions
//                 </span>{" "}
//                 and{" "}
//                 <span
//                   onClick={() =>
//                     navigate("/privacy-policy", {
//                       state: { from: "/register" },
//                     })
//                   }
//                   className="font-semibold text-[var(--ljka-primary)] underline cursor-pointer"
//                 >
//                   Privacy Policy
//                 </span>
//                 .
//               </span>

//             </label>

//             <button
//               disabled={loading}
//               className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading ? (
//                 <>
//                   <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                   Creating account...
//                 </>
//               ) : (
//                 "Create LJKA Account"
//               )}
//             </button>
//           </div>

//           <div className="mt-6 border-t border-gray-100 pt-5 text-center">
//             <p className="text-sm text-gray-500">
//               Already have an account?{" "}
//               <button
//                 type="button"
//                 onClick={() => navigate("/login")}
//                 className="font-semibold text-[var(--ljka-primary)] hover:text-[var(--ljka-gold)]"
//               >
//                 Login
//               </button>
//             </p>
//           </div>
//         </form>
//       </div>

//       <style>{`
//         .ljka-label {
//           display:block;
//           margin-bottom:6px;
//           font-size:12px;
//           font-weight:600;
//           color:var(--ljka-primary);
//         }

//         .ljka-input {
//           width:100%;
//           border:1px solid #d9dde3;
//           border-radius:9px;
//           background:#fff;
//           padding:11px 13px;
//           color:#172b3d;
//           outline:none;
//           font-size:14px;
//           transition:.2s;
//         }

//         .ljka-input::placeholder {
//           color:#9ca3af;
//         }

//         .ljka-input:focus {
//           border-color:var(--ljka-gold);
//           box-shadow:0 0 0 3px rgba(232,200,116,.14);
//         }

//         .ljka-input:disabled {
//           opacity:.55;
//           cursor:not-allowed;
//         }

//         .ljka-gold-btn {
//           width:100%;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           gap:8px;
//           border-radius:9px;
//           background:var(--ljka-gold);
//           color:var(--ljka-primary);
//           padding:11px 16px;
//           font-size:13px;
//           font-weight:700;
//           transition:.2s;
//         }

//         .ljka-gold-btn:hover {
//           filter:brightness(.96);
//         }

//         .ljka-gold-btn:disabled {
//           opacity:.55;
//           cursor:not-allowed;
//         }

//         .ljka-eye {
//           position:absolute;
//           right:13px;
//           top:50%;
//           transform:translateY(-50%);
//           color:#7b8794;
//           padding:5px;
//         }

//         .ljka-eye:hover {
//           color:var(--ljka-primary);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Register;