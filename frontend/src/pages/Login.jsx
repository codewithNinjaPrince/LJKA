import React, {
  useContext,
  useLayoutEffect,
  useState,
  useEffect,
} from "react";

import { useLocation } from "react-router-dom";

import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";

import axios from "axios";

import {
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";

import {
  toastError,
  toastSuccess,
  toastInfo,
} from "../utils/toast";

// ======================================================
// LANGUAGE CONTENT
// ======================================================

const loginContent = {
  en: {
    membership: "LJKA MEMBERSHIP",

    welcomeTo: "Welcome back to",

    description:
      "Login to access your LJKA membership, view your profile and continue your journey with Lakhdatar Jeevan Kalyan Association.",

    secureAccess: "Secure Member Access",

    secureDescription:
      "Your account is protected through secure authentication.",

    community: "LJKA Community",

    communityValues: "Trust • Humanity • Cooperation",

    communityDescription:
      "Together for a stronger and caring society.",

    welcomeBack: "Welcome Back",

    loginContinue: "Login to continue to LJKA",

    memberLogin: "Member Login",

    signInTitle: "Sign in to your account",

    signInDescription:
      "Enter your registered email or mobile number and password to continue.",

    identifierLabel: "Email or Mobile Number",

    identifierPlaceholder: "Email or 10-digit mobile number",

    passwordLabel: "Password",

    passwordPlaceholder: "Enter your password",

    hidePassword: "Hide password",

    showPassword: "Show password",

    forgotPassword: "Forgot password?",

    signingIn: "Signing you in...",

    signIn: "Sign In",

    noAccount: "Don't have an account?",

    becomeMember: "Become a Member",

    // Validation messages
    identifierRequired: "Email or mobile number is required",

    invalidIdentifier:
      "Please enter a valid email address or mobile number",

    passwordRequired: "Password is required",

    loginFailed: "Unable to login",

    invalidCredentials: "Invalid email, mobile number or password",

    // Authentication messages
    guest: "Member",

    welcomeKyc: (name) =>
      `Welcome back, ${name}. Please complete your KYC to continue.`,

    welcomeSuccess: (name) =>
      `Welcome back, ${name} 😎`,
  },

  hi: {
    membership: "LJKA सदस्यता",

    welcomeTo: "पुनः स्वागत है",

    description:
      "अपनी LJKA सदस्यता प्राप्त करने, प्रोफ़ाइल देखने और लखदातार जीवन कल्याण एसोसिएशन के साथ अपनी यात्रा जारी रखने के लिए लॉगिन करें।",

    secureAccess: "सुरक्षित सदस्य प्रवेश",

    secureDescription:
      "आपका खाता सुरक्षित प्रमाणीकरण द्वारा संरक्षित है।",

    community: "LJKA परिवार",

    communityValues: "विश्वास • मानवता • सहयोग",

    communityDescription:
      "एक सशक्त और सहयोगी समाज के निर्माण के लिए साथ मिलकर।",

    welcomeBack: "पुनः स्वागत है",

    loginContinue: "LJKA में आगे बढ़ने के लिए लॉगिन करें",

    memberLogin: "सदस्य लॉगिन",

    signInTitle: "अपने खाते में लॉगिन करें",

    signInDescription:
      "आगे बढ़ने के लिए अपना पंजीकृत ईमेल या मोबाइल नंबर और पासवर्ड दर्ज करें।",

    identifierLabel: "ईमेल या मोबाइल नंबर",

    identifierPlaceholder: "ईमेल या 10 अंकों का मोबाइल नंबर",

    passwordLabel: "पासवर्ड",

    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",

    hidePassword: "पासवर्ड छिपाएं",

    showPassword: "पासवर्ड दिखाएं",

    forgotPassword: "पासवर्ड भूल गए?",

    signingIn: "लॉगिन हो रहा है...",

    signIn: "लॉगिन करें",

    noAccount: "क्या आपका खाता नहीं है?",

    becomeMember: "सदस्य बनें",

    // Validation messages
    identifierRequired: "ईमेल या मोबाइल नंबर आवश्यक है।",

    invalidIdentifier:
      "कृपया सही ईमेल या मोबाइल नंबर दर्ज करें।",

    passwordRequired: "पासवर्ड आवश्यक है।",

    loginFailed: "लॉगिन करने में असफल।",

    invalidCredentials:
      "ईमेल, मोबाइल नंबर या पासवर्ड गलत है।",

    // Authentication messages
    guest: "सदस्य",

    welcomeKyc: (name) =>
      `पुनः स्वागत है, ${name} जी। आगे बढ़ने के लिए कृपया अपनी KYC पूरी करें।`,

    welcomeSuccess: (name) =>
      `पुनः स्वागत है, ${name} जी! 😎`,
  },
};

// ======================================================
// VALIDATION HELPERS
// ======================================================

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const isValidMobile = (value) =>
  /^[6-9]\d{9}$/.test(value);

const normalizeEmail = (value) => {
  if (!value) return "";

  return value.replace(/\s+/g, "").toLowerCase();
};

// ======================================================
// LOGIN COMPONENT
// ======================================================

const Login = () => {
  const { language } = useLanguage();

  const t = loginContent[language] || loginContent.hi;

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  }, []);

  const {
    setToken,
    setUser,
    navigate,
    backendUrl,
  } = useContext(LJKAContext);
  const location = useLocation();

  const [identifier, setIdentifier] = useState(
    () =>
      sessionStorage.getItem("loginIdentifier") ||
      sessionStorage.getItem("loginEmail") ||
      ""
  );

  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // ======================================================
  // LOGIN HANDLER
  // ======================================================

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    const normalized = identifier.trim();

    if (!normalized) {
      toastError(t.identifierRequired);
      return;
    }

    if (
      !isValidEmail(normalized) &&
      !isValidMobile(normalized)
    ) {
      toastError(t.invalidIdentifier);
      return;
    }

    if (!password) {
      toastError(t.passwordRequired);
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/user/login`,
        {
          identifier: isValidEmail(normalized)
            ? normalizeEmail(normalized)
            : normalized,
          password,
        }
      );

      if (!res.data?.success) {
        toastError(
          res.data?.message || t.loginFailed
        );

        setLoading(false);
        return;
      }

      const { token, user } = res.data;

      // Save authentication immediately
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

      // Update authenticated route state
      setToken(token);
      setUser(user);

      const name = user?.fullName || t.guest;

      if (!user?.kycCompleted) {
        toastInfo(t.welcomeKyc(name));

        navigate("/kyc", {
          replace: true,
        });

        return;
      }

      toastSuccess(t.welcomeSuccess(name));

      const requestedPath = location.state?.from?.pathname;
      const destination = requestedPath === "/user/vyawastha-shulk"
        ? "/user/vyawastha-shulk"
        : user?.membershipPaymentStatus !== "paid"
          ? "/user/vyawastha-shulk"
          : "/user/view-profile";

      navigate(destination, {
        replace: true,
      });

    } catch (err) {
      console.error("LOGIN ERROR:", err);

      toastError(
        err?.response?.data?.message ||
          t.invalidCredentials
      );

      setLoading(false);
    }
  };

  // ======================================================
  // SAVE LOGIN IDENTIFIER
  // ======================================================

  useEffect(() => {
    sessionStorage.setItem(
      "loginIdentifier",
      identifier
    );
  }, [identifier]);

  // ======================================================
  // PAGE UI
  // ======================================================

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT INFORMATION — DESKTOP */}

        <div className="hidden lg:block">
          <div className="max-w-md">

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">

              <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />

              {t.membership}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">

              {t.welcomeTo}

              <span className="block text-[var(--ljka-gold)]">
                LJKA
              </span>

            </h1>

            <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
              {t.description}
            </p>

            {/* SECURE ACCESS */}

            <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
                  <FaShieldAlt />
                </div>

                <div>
                  <p className="font-semibold text-[var(--ljka-primary)]">
                    {t.secureAccess}
                  </p>

                  <p className="text-xs text-[var(--ljka-muted)]">
                    {t.secureDescription}
                  </p>
                </div>

              </div>
            </div>

            {/* COMMUNITY CARD */}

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

        {/* LOGIN CARD */}

        <form
          onSubmit={onSubmitHandler}
          className="mx-auto w-full max-w-[520px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
        >

          {/* MOBILE HEADING */}

          <div className="mb-7 text-center lg:hidden">

            <div className="mx-auto flex h-15 w-15 items-center justify-center">

              <img
                src="/img/Lakhdatar_Logo.png"
                alt="Lakhdatar Jeevan Kalyan Association"
                className="h-15 w-15 object-contain"
              />

            </div>

            <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
              {t.welcomeBack}
            </h1>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {t.loginContinue}
            </p>

          </div>

          {/* DESKTOP CARD TITLE */}

          <div className="mb-7 hidden lg:block">

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
              {t.memberLogin}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
              {t.signInTitle}
            </h2>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {t.signInDescription}
            </p>

          </div>

          {/* FORM */}

          <div className="space-y-5">

            {/* EMAIL OR MOBILE */}

            <div>

              <label
                htmlFor="login-identifier"
                className="ljka-login-label"
              >
                {t.identifierLabel}
              </label>

              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) =>
                  setIdentifier(
                    e.target.value.trimStart()
                  )
                }
                placeholder={t.identifierPlaceholder}
                autoComplete="username"
                className="ljka-login-input"
              />

            </div>

            {/* PASSWORD */}

            <div>

              <label
                htmlFor="login-password"
                className="ljka-login-label"
              >
                {t.passwordLabel}
              </label>

              <div className="relative">

                <input
                  id="login-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder={t.passwordPlaceholder}
                  autoComplete="current-password"
                  className="ljka-login-input pr-12"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPass(!showPass)
                  }
                  aria-label={
                    showPass
                      ? t.hidePassword
                      : t.showPassword
                  }
                  className="ljka-login-eye"
                >

                  {showPass ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}

                </button>

              </div>
            </div>

            {/* FORGOT PASSWORD */}

            <div className="flex justify-end">

              <button
                type="button"
                onClick={() =>
                  navigate("/forgot-password")
                }
                className="text-xs font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
              >
                {t.forgotPassword}
              </button>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />

                  <span>{t.signingIn}</span>
                </>
              ) : (
                <>
                  {t.signIn}

                  <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
                </>
              )}

            </button>

          </div>

          {/* REGISTER */}

          <div className="mt-7 border-t border-gray-100 pt-5 text-center">

            <p className="text-sm text-gray-500">

              {t.noAccount}{" "}

              <button
                type="button"
                onClick={() => navigate("/register")}
                className="font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
              >
                {t.becomeMember}
              </button>

            </p>

          </div>

        </form>
      </div>

      {/* CUSTOM STYLES */}

      <style>{`
        .ljka-login-label {
          display: block;
          margin-bottom: 6px;
          font-size: 12px;
          font-weight: 600;
          color: var(--ljka-primary);
        }

        .ljka-login-input {
          width: 100%;
          border: 1px solid #d9dde3;
          border-radius: 9px;
          background: #fff;
          padding: 12px 13px;
          color: #172b3d;
          outline: none;
          font-size: 14px;
          transition: .2s;
        }

        .ljka-login-input::placeholder {
          color: #9ca3af;
        }

        .ljka-login-input:focus {
          border-color: var(--ljka-gold);
          box-shadow: 0 0 0 3px rgba(232,200,116,.14);
        }

        .ljka-login-eye {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #7b8794;
          padding: 5px;
          transition: .2s;
        }

        .ljka-login-eye:hover {
          color: var(--ljka-primary);
        }
      `}</style>

    </div>
  );
};

export default Login;


// import React, { useContext, useLayoutEffect, useState, useEffect } from "react";
// import { LJKAContext } from "../context/LJKAContext";
// import axios from "axios";
// import { FaEye, FaEyeSlash, FaShieldAlt, FaArrowRight } from "react-icons/fa";
// import { toastError, toastSuccess, toastInfo } from "../utils/toast";

// const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
// const isValidMobile = (value) => /^[6-9]\d{9}$/.test(value);

// const normalizeEmail = (value) => {
//   if (!value) return "";
//   return value.replace(/\s+/g, "").toLowerCase();
// };

// const Login = () => {
//   useLayoutEffect(() => {
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//     window.scrollTo(0, 0);
//   }, []);

//   const { setToken, setUser, navigate, backendUrl } = useContext(LJKAContext);

//   const [identifier, setIdentifier] = useState(
//     () => sessionStorage.getItem("loginIdentifier") || sessionStorage.getItem("loginEmail") || ""
//   );

//   const [password, setPassword] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const onSubmitHandler = async (e) => {
//   e.preventDefault();

//   if (loading) return;

//   const normalized = identifier.trim();

//   if (!normalized) {
//     toastError("Email or mobile number is required");
//     return;
//   }

//   if (!isValidEmail(normalized) && !isValidMobile(normalized)) {
//     toastError("Please enter a valid email address or mobile number");
//     return;
//   }

//   if (!password) {
//     toastError("Password is required");
//     return;
//   }

//   try {
//     setLoading(true);

//     const res = await axios.post(`${backendUrl}/api/user/login`, {
//       identifier: isValidEmail(normalized)
//         ? normalizeEmail(normalized)
//         : normalized,
//       password,
//     });

//     if (!res.data?.success) {
//       toastError(res.data?.message || "Unable to login");
//       setLoading(false);
//       return;
//     }

//     const { token, user } = res.data;

//     // Save authentication immediately
//     localStorage.setItem("token", token);
//     localStorage.setItem(
//       "kycCompleted",
//       String(!!user?.kycCompleted)
//     );

//     if (user?.fullName) {
//       localStorage.setItem("userName", user.fullName);
//     }

//     // Update the entire authenticated route state before navigating.  A token
//     // on its own leaves the route guards with no user and used to remount this
//     // form (including a cleared password) after a successful login.
//     setToken(token);
//     setUser(user);

//     const name = user?.fullName || "there";

//     if (!user?.kycCompleted) {
//       toastInfo(`Welcome back, ${name}. Please complete your KYC to continue.`);
//       navigate("/kyc", { replace: true });
//       return;
//     }

//     toastSuccess(`Welcome back, ${name} 😎`);
//     navigate("/user/view-profile", { replace: true });
//   } catch (err) {
//     console.error("LOGIN ERROR:", err);

//     toastError(
//       err?.response?.data?.message ||
//         "Invalid email or password"
//     );

//     // Only stop loading when login actually fails.
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     sessionStorage.setItem("loginIdentifier", identifier);
//   }, [identifier]);


//   return (
//     <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
//       <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">

//         {/* LEFT INFORMATION — DESKTOP */}
//         <div className="hidden lg:block">
//           <div className="max-w-md">

//             <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
//               LJKA MEMBERSHIP
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
//               Welcome back to
//               <span className="block text-[var(--ljka-gold)]">LJKA</span>
//             </h1>

//             <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
//               Login to access your LJKA membership, view your profile and
//               continue your journey with Lakhdatar Jeevan Kalyan Association.
//             </p>

//             <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ljka-primary)] text-[var(--ljka-gold)]">
//                   <FaShieldAlt />
//                 </div>

//                 <div>
//                   <p className="font-semibold text-[var(--ljka-primary)]">
//                     Secure Member Access
//                   </p>
//                   <p className="text-xs text-[var(--ljka-muted)]">
//                     Your account is protected through secure authentication.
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

//         {/* LOGIN CARD */}
//         <form
//           onSubmit={onSubmitHandler}
//           className="mx-auto w-full max-w-[520px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
//         >

//           {/* MOBILE HEADING */}
//           <div className="mb-7 text-center lg:hidden">

//             <div className="mx-auto flex h-15 w-15 items-center justify-center">
//               <img
//                 src="/img/Lakhdatar_Logo.png"
//                 alt="Lakhdatar Jeevan Kalyan Association"
//                 className="h-15 w-15 object-contain"
//               />
//             </div>

//             <h1 className="mt-3 text-2xl font-bold text-[var(--ljka-primary)]">
//               Welcome Back
//             </h1>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               Login to continue to LJKA
//             </p>

//           </div>

//           {/* DESKTOP CARD TITLE */}
//           <div className="mb-7 hidden lg:block">

//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
//               Member Login
//             </p>

//             <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
//               Sign in to your account
//             </h2>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               Enter your registered email and password to continue.
//             </p>

//           </div>

//           {/* FORM */}
//           <div className="space-y-5">

//             {/* EMAIL OR MOBILE */}
//             <div>
//               <label className="ljka-login-label">
//                 Email or Mobile Number
//               </label>

//               <input
//                 type="text"
//                 value={identifier}
//                 onChange={(e) => setIdentifier(e.target.value.trimStart())}
//                 placeholder="you@example.com or 10 digit mobile"
//                 autoComplete="username"
//                 className="ljka-login-input"
//               />
//             </div>

//             {/* PASSWORD */}
//             <div>
//               <label className="ljka-login-label">
//                 Password
//               </label>

//               <div className="relative">
//                 <input
//                   type={showPass ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   className="ljka-login-input pr-12"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPass(!showPass)}
//                   aria-label={showPass ? "Hide password" : "Show password"}
//                   className="ljka-login-eye"
//                 >
//                   {showPass ? <FaEyeSlash /> : <FaEye />}
//                 </button>
//               </div>
//             </div>

//             {/* FORGOT PASSWORD */}
//             <div className="flex justify-end">
//               <button
//                 type="button"
//                 onClick={() => navigate("/forgot-password")}
//                 className="text-xs font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
//               >
//                 Forgot password?
//               </button>
//             </div>

//             {/* SUBMIT */}
//             <button
//               disabled={loading}
//               className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading ? (
//                 <>
//                   <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                   <span>Signing you in...</span>
//                 </>
//               ) : (
//                 <>
//                   Sign In
//                   <FaArrowRight className="text-xs text-[var(--ljka-gold)]" />
//                 </>
//               )}
//             </button>

//           </div>

//           {/* REGISTER */}
//           <div className="mt-7 border-t border-gray-100 pt-5 text-center">

//             <p className="text-sm text-gray-500">
//               Don't have an account?{" "}
//               <button
//                 type="button"
//                 onClick={() => navigate("/register")}
//                 className="font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold)]"
//               >
//                 Become a Member
//               </button>
//             </p>

//           </div>

//         </form>
//       </div>

//       <style>{`
//         .ljka-login-label {
//           display:block;
//           margin-bottom:6px;
//           font-size:12px;
//           font-weight:600;
//           color:var(--ljka-primary);
//         }

//         .ljka-login-input {
//           width:100%;
//           border:1px solid #d9dde3;
//           border-radius:9px;
//           background:#fff;
//           padding:12px 13px;
//           color:#172b3d;
//           outline:none;
//           font-size:14px;
//           transition:.2s;
//         }

//         .ljka-login-input::placeholder {
//           color:#9ca3af;
//         }

//         .ljka-login-input:focus {
//           border-color:var(--ljka-gold);
//           box-shadow:0 0 0 3px rgba(232,200,116,.14);
//         }

//         .ljka-login-eye {
//           position:absolute;
//           right:13px;
//           top:50%;
//           transform:translateY(-50%);
//           color:#7b8794;
//           padding:5px;
//           transition:.2s;
//         }

//         .ljka-login-eye:hover {
//           color:var(--ljka-primary);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Login;
