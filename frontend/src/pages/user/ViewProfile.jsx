import React, {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import { LJKAContext } from "../../context/LJKAContext";
import { useLanguage } from "../../context/LanguageContext";
import { upper } from "../../utils/displayText";

// ==========================================================
// BILINGUAL CONTENT
// ==========================================================

const pageContent = {
  en: {
    title: "My Profile",
    subtitle: "Your verified LJKA membership information",
    updateDetails: "Update Details",

    unableToLoad: "Unable to load profile",
    loadError: "Unable to fetch profile. Please try again later.",
    tryAgain: "Please try again.",
    notProvided: "Not provided",

    sahyogSupport: "Your Sahyog support",
    donated: "donated",
    support: "support",
    supported: "Supported",
    of: "of",
    sahyogMembers: "Sahyog members.",

    whatsappTitle: "Join the official WhatsApp Channel",
    whatsappDescription:
      "You can join the official channel for all communication and the latest information.",
    whatsappButton: "Join WhatsApp Channel",

    basicDetails: "Basic Details",
    memberId: "Member ID",
    fullName: "Full Name",
    email: "Email",
    mobile: "Mobile",
    fatherHusbandName: "Father / Husband Name",
    dob: "Date of Birth",
    gender: "Gender",
    employmentStatus: "Employment Status",
    occupation: "Occupation",

    addressDetails: "Address Details",
    addressLine: "Address Line",
    townVillage: "Town / Village",
    tehsil: "Tehsil / Sub District",
    district: "District",
    state: "State",
    pinCode: "PIN Code",

    nomineeDetails: "Nominee Details",
    nomineeName: "Nominee Name",
    relationship: "Relationship",
    aadhaar: "Aadhaar",

    kycAccountDetails: "KYC & Account Details",
    referralCode: "Referral Code",
    emailVerified: "Email Verified",
    mobileVerified: "Mobile Verified",
    registeredOn: "Registered On",
    kycStatus: "KYC Status",
    kycCompletedOn: "KYC Completed On",
    membershipStatus: "Membership Status",
    membershipExpiresOn: "Membership Expires On",

    verified: "Verified",
    notVerified: "Not Verified",
    completed: "Completed",
    pending: "Pending",
    active: "Active",
    inactivePaymentPending: "Inactive - Payment Pending",
    notActive: "Not active",

    membershipInactive: "Membership inactive",
    membershipExpired: "Membership expired",
    renewalRequired: "Renewal required soon",
    activeMembership: "Active membership",

    completePayment: "Complete your membership payment",
    renewMembership: "Please renew your LJKA membership",

    daysRemaining: (days) => `${days} days remaining`,

    paymentPendingDescription:
      "Your KYC has been completed, but your LJKA membership is not active yet. Please complete the required membership payment to activate your membership.",

    expiredDescription: (date) =>
      `Membership expired on ${date}. Please renew your membership and pay the required annual fee.`,

    renewalDescription: (date) =>
      `Membership expires on ${date}. Please arrange the required annual fee renewal.`,

    activeDescription: (date) =>
      `Your LJKA membership is active. It expires on ${date}.`,

    paymentPending: "Payment pending",
    renewalPending: "Renewal pending",
    membershipActive: "Membership active",

    genderValues: {
      male: "Male",
      female: "Female",
      other: "Other",
      transgender: "Transgender",
      "prefer-not-to-say": "Prefer not to say",
    },

    employmentValues: {
      employed: "Employed",
      unemployed: "Unemployed",
      student: "Student",
      "self-employed": "Self-employed",
      retired: "Retired",
      "government-employee": "Government Employee",
      "private-employee": "Private Employee",
      business: "Business",
      homemaker: "Homemaker",
      other: "Other",
    },

    relationshipValues: {
      father: "Father",
      mother: "Mother",
      husband: "Husband",
      wife: "Wife",
      spouse: "Spouse",
      son: "Son",
      daughter: "Daughter",
      brother: "Brother",
      sister: "Sister",
      guardian: "Guardian",
      "grand-father": "Grandfather",
      grandfather: "Grandfather",
      grandmother: "Grandmother",
      "grand-mother": "Grandmother",
      other: "Other",
    },
  },

  hi: {
    title: "मेरी प्रोफ़ाइल",
    subtitle: "आपकी सत्यापित LJKA सदस्यता की जानकारी",
    updateDetails: "जानकारी अपडेट करें",

    unableToLoad: "प्रोफ़ाइल लोड नहीं हो सकी",
    loadError: "प्रोफ़ाइल प्राप्त नहीं हो सकी। कृपया बाद में पुनः प्रयास करें।",
    tryAgain: "कृपया पुनः प्रयास करें।",
    notProvided: "जानकारी उपलब्ध नहीं",

    sahyogSupport: "आपका सहयोग समर्थन",
    donated: "दान किया",
    support: "सहयोग",
    supported: "आपने",
    of: "में से",
    sahyogMembers: "सहयोग सदस्यों को सहायता दी।",

    whatsappTitle: "आधिकारिक WhatsApp चैनल से जुड़ें",
    whatsappDescription:
      "सभी आवश्यक सूचनाओं और नवीनतम जानकारी के लिए आप हमारे आधिकारिक चैनल से जुड़ सकते हैं।",
    whatsappButton: "WhatsApp चैनल से जुड़ें",

    basicDetails: "मूल जानकारी",
    memberId: "सदस्य आईडी",
    fullName: "पूरा नाम",
    email: "ईमेल",
    mobile: "मोबाइल नंबर",
    fatherHusbandName: "पिता / पति का नाम",
    dob: "जन्म तिथि",
    gender: "लिंग",
    employmentStatus: "रोज़गार की स्थिति",
    occupation: "व्यवसाय",

    addressDetails: "पते की जानकारी",
    addressLine: "पूरा पता",
    townVillage: "नगर / गाँव",
    tehsil: "तहसील / उप-जिला",
    district: "जिला",
    state: "राज्य",
    pinCode: "पिन कोड",

    nomineeDetails: "नामांकित व्यक्ति की जानकारी",
    nomineeName: "नामांकित व्यक्ति का नाम",
    relationship: "संबंध",
    aadhaar: "आधार नंबर",

    kycAccountDetails: "KYC एवं खाता विवरण",
    referralCode: "रेफरल कोड",
    emailVerified: "ईमेल सत्यापन",
    mobileVerified: "मोबाइल सत्यापन",
    registeredOn: "पंजीकरण की तिथि",
    kycStatus: "KYC की स्थिति",
    kycCompletedOn: "KYC पूर्ण होने की तिथि",
    membershipStatus: "सदस्यता की स्थिति",
    membershipExpiresOn: "सदस्यता समाप्ति की तिथि",

    verified: "सत्यापित",
    notVerified: "असत्यापित",
    completed: "पूर्ण",
    pending: "लंबित",
    active: "सक्रिय",
    inactivePaymentPending: "निष्क्रिय - भुगतान लंबित",
    notActive: "सक्रिय नहीं",

    membershipInactive: "सदस्यता निष्क्रिय",
    membershipExpired: "सदस्यता समाप्त",
    renewalRequired: "जल्द नवीनीकरण आवश्यक",
    activeMembership: "सक्रिय सदस्यता",

    completePayment: "सदस्यता शुल्क का भुगतान करें",
    renewMembership: "कृपया अपनी LJKA सदस्यता का नवीनीकरण करें",

    daysRemaining: (days) => `${days} दिन शेष`,

    paymentPendingDescription:
      "आपकी KYC पूरी हो चुकी है, लेकिन आपकी LJKA सदस्यता अभी सक्रिय नहीं है। सदस्यता सक्रिय करने के लिए कृपया आवश्यक सदस्यता शुल्क का भुगतान करें।",

    expiredDescription: (date) =>
      `आपकी सदस्यता ${date} को समाप्त हो गई है। कृपया वार्षिक शुल्क का भुगतान करके अपनी सदस्यता का नवीनीकरण करें।`,

    renewalDescription: (date) =>
      `आपकी सदस्यता ${date} को समाप्त होगी। कृपया वार्षिक शुल्क के नवीनीकरण की व्यवस्था करें।`,

    activeDescription: (date) =>
      `आपकी LJKA सदस्यता सक्रिय है। यह ${date} को समाप्त होगी।`,

    paymentPending: "भुगतान लंबित",
    renewalPending: "नवीनीकरण लंबित",
    membershipActive: "सदस्यता सक्रिय",

    genderValues: {
      male: "पुरुष",
      female: "महिला",
      other: "अन्य",
      transgender: "ट्रांसजेंडर",
      "prefer-not-to-say": "बताना नहीं चाहते",
    },

    employmentValues: {
      employed: "नौकरीपेशा",
      unemployed: "बेरोज़गार",
      student: "विद्यार्थी",
      "self-employed": "स्वरोज़गार",
      retired: "सेवानिवृत्त",
      "government-employee": "सरकारी कर्मचारी",
      "private-employee": "निजी कर्मचारी",
      business: "व्यवसाय",
      homemaker: "गृहिणी / गृहस्थ",
      other: "अन्य",
    },

    relationshipValues: {
      father: "पिता",
      mother: "माता",
      husband: "पति",
      wife: "पत्नी",
      spouse: "जीवनसाथी",
      son: "पुत्र",
      daughter: "पुत्री",
      brother: "भाई",
      sister: "बहन",
      guardian: "अभिभावक",
      "grand-father": "दादा",
      grandfather: "दादा",
      grandmother: "दादी",
      "grand-mother": "दादी",
      other: "अन्य",
    },
  },
};

// ==========================================================
// MEMBERSHIP EXPIRY
// ==========================================================

const getMembershipExpiry = (profile) => {
  if (profile?.membershipPaymentStatus !== "paid") {
    return null;
  }

  return profile?.membershipExpiresAt || null;
};

// ==========================================================
// VIEW PROFILE
// ==========================================================

const ViewProfile = () => {
  const { user, getUserProfile } = useContext(LJKAContext);

  const { language } = useLanguage();
  const navigate = useNavigate();

  const t = pageContent[language] || pageContent.hi;

  const [loading, setLoading] = useState(!user);
  const [errorMessage, setErrorMessage] = useState("");
  const [remainingDays, setRemainingDays] = useState(0);

  const profileRequestStarted = useRef(false);

  // ========================================================
  // LOAD PROFILE
  // ========================================================

  useEffect(() => {
    if (profileRequestStarted.current) return;

    profileRequestStarted.current = true;

    const loadProfile = async () => {
      // Reuse the profile already loaded by the application context.
      if (user) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const result = await getUserProfile();

        if (result?.message) {
          setErrorMessage(result.message);
        }
      } catch (error) {
        console.error("ViewProfile loadProfile error:", error);
        setErrorMessage("PROFILE_LOAD_ERROR");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [getUserProfile]);

  // ========================================================
  // MEMBERSHIP REMAINING DAYS
  // ========================================================

  useEffect(() => {
    const membershipExpiry = getMembershipExpiry(user);

    if (!membershipExpiry) return;

    const updateRemainingDays = () => {
      const millisecondsRemaining =
        new Date(membershipExpiry).getTime() - Date.now();

      setRemainingDays(
        Math.max(
          Math.ceil(millisecondsRemaining / 86400000),
          0
        )
      );
    };

    updateRemainingDays();

    const timer = setInterval(updateRemainingDays, 60000);

    return () => clearInterval(timer);
  }, [
    user?.membershipExpiresAt,
    user?.kycCompletedAt,
    user?.membershipStartDate,
  ]);

  const membershipExpiry = getMembershipExpiry(user);

  const profileRemainingDays = membershipExpiry
    ? Math.max(
        Math.ceil(
          (new Date(membershipExpiry).getTime() - Date.now()) /
            86400000
        ),
        0
      )
    : null;

  const locale = language === "hi" ? "hi-IN" : "en-IN";

  // ========================================================
  // LOADING
  // ========================================================

  if (loading) {
    return (
      <div
        className="flex items-center justify-center min-h-[300px]"
        role="status"
        aria-label={language === "hi" ? "प्रोफ़ाइल लोड हो रही है" : "Loading profile"}
      >
        <div
          className="
            w-10
            h-10
            border-4
            border-gray-300
            border-t-gray-800
            rounded-full
            animate-spin
          "
        />
      </div>
    );
  }

  // ========================================================
  // USER NOT FOUND
  // ========================================================

  if (!user) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold text-gray-800">
          {t.unableToLoad}
        </h2>

        <p className="text-gray-500 mt-2">
          {errorMessage === "PROFILE_LOAD_ERROR"
            ? t.loadError
            : errorMessage || t.tryAgain}
        </p>
      </div>
    );
  }

  // ========================================================
  // PROFILE
  // ========================================================

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

      {/* PAGE HEADER */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
          mb-6
        "
      >
        <div>
          <h1
            className="
              text-2xl
              sm:text-3xl
              font-bold
              text-[var(--ljka-primary)]
            "
          >
            {t.title}
          </h1>

          <p className="mt-1 text-sm text-[var(--ljka-muted)]">
            {t.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/user/update-profile")}
          className="
            bg-[var(--ljka-primary)]
            hover:bg-[var(--ljka-primary-dark)]
            text-white
            px-5
            py-2.5
            rounded-lg
            font-medium
            transition
            w-full
            sm:w-auto
          "
        >
          {t.updateDetails}
        </button>
      </div>

      {/* MEMBERSHIP RENEWAL */}

      {profileRemainingDays !== null && (
        <MembershipRenewalCard
          user={user}
          membershipExpiry={membershipExpiry}
          remainingDays={profileRemainingDays}
          t={t}
          locale={locale}
        />
      )}

      {/* SAHYOG DONATION SUPPORT */}

      {Number(user.donationStats?.supportedCases || 0) > 0 && (
        <section className="mb-6 rounded-2xl border border-[#b8e2d1] bg-[#f0fbf6] p-5 shadow-[var(--ljka-shadow-sm)] sm:p-6">

          <div className="flex flex-wrap items-start justify-between gap-3">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                {t.sahyogSupport}
              </p>

              <h2 className="mt-1 text-xl font-bold text-emerald-900">
                ₹{Number(
                  user.donationStats.verifiedAmount || 0
                ).toLocaleString(locale)}{" "}
                {t.donated}
              </h2>
            </div>

            <span className="rounded-lg bg-white px-3 py-2 text-sm font-bold text-emerald-800">
              {user.donationStats.donationPercentage || 0}%{" "}
              {t.support}
            </span>

          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-emerald-600"
              style={{
                width: `${Math.min(
                  100,
                  user.donationStats.donationPercentage || 0
                )}%`,
              }}
            />
          </div>

          <p className="mt-3 text-sm font-medium text-emerald-800">
            {language === "hi"
              ? `आपने ${user.donationStats.totalSahyogCases || 0} में से ${user.donationStats.supportedCases} सहयोग सदस्यों को सहायता दी।`
              : `Supported ${user.donationStats.supportedCases} of ${user.donationStats.totalSahyogCases || 0} Sahyog members.`}
          </p>

        </section>
      )}

      {/* OFFICIAL WHATSAPP CHANNEL */}

      {user.kycCompleted && (
        <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#b8e2d1] bg-[#f0fbf6] p-5 shadow-[var(--ljka-shadow-sm)] sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div>
            <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
              {t.whatsappTitle}
            </h2>

            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--ljka-muted)]">
              {t.whatsappDescription}
            </p>
          </div>

          <a
            href="https://whatsapp.com/channel/0029Vb9RkLj29757RHY52m39"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-lg bg-[#25D366] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#1da851]"
          >
            {t.whatsappButton}
          </a>

        </section>
      )}

      {/* BASIC DETAILS */}

      <ProfileSection title={t.basicDetails}>

        <Detail
          label={t.memberId}
          value={user.memberId}
          fallback={t.notProvided}
          emphasis
        />

        <Detail
          label={t.fullName}
          value={upper(user.fullName, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.email}
          value={user.email}
          fallback={t.notProvided}
        />

        <Detail
          label={t.mobile}
          value={user.mobile}
          fallback={t.notProvided}
        />

        <Detail
          label={t.fatherHusbandName}
          value={upper(user.fatherHusbandName, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.dob}
          value={formatDate(user.dob, locale, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.gender}
          value={formatGender(user.gender, t)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.employmentStatus}
          value={formatEmployment(user.employmentStatus, t)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.occupation}
          value={upper(user.occupation, t.notProvided)}
          fallback={t.notProvided}
        />

      </ProfileSection>

      {/* ADDRESS DETAILS */}

      <ProfileSection title={t.addressDetails}>

        <Detail
          label={t.addressLine}
          value={upper(user.address?.address, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.townVillage}
          value={upper(user.address?.townVillage, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.tehsil}
          value={upper(user.address?.tehsilName, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.district}
          value={upper(user.address?.districtName, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.state}
          value={upper(user.address?.stateName, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.pinCode}
          value={user.address?.pincode}
          fallback={t.notProvided}
        />

      </ProfileSection>

      {/* NOMINEE DETAILS */}

      <ProfileSection title={t.nomineeDetails}>

        <Detail
          label={t.nomineeName}
          value={upper(user.nominee?.name, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.relationship}
          value={formatRelationship(user.nominee?.relationship, t)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.mobile}
          value={user.nominee?.mobile}
          fallback={t.notProvided}
        />

        <Detail
          label={t.aadhaar}
          value={maskAadhaar(user.nominee?.aadhaar, t.notProvided)}
          fallback={t.notProvided}
        />

      </ProfileSection>

      {/* KYC & ACCOUNT DETAILS */}

      <ProfileSection title={t.kycAccountDetails}>

        <Detail
          label={t.aadhaar}
          value={maskAadhaar(user.aadhaar, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.referralCode}
          value={upper(user.referralCode, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.emailVerified}
          value={user.emailVerified ? t.verified : t.notVerified}
          fallback={t.notProvided}
        />

        <Detail
          label={t.mobileVerified}
          value={user.mobileVerified ? t.verified : t.notVerified}
          fallback={t.notProvided}
        />

        <Detail
          label={t.registeredOn}
          value={formatDate(user.createdAt, locale, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.kycStatus}
          value={user.kycCompleted ? t.completed : t.pending}
          fallback={t.notProvided}
        />

        <Detail
          label={t.kycCompletedOn}
          value={formatDate(user.kycCompletedAt, locale, t.notProvided)}
          fallback={t.notProvided}
        />

        <Detail
          label={t.membershipStatus}
          value={
            user.membershipPaymentStatus === "paid"
              ? t.active
              : t.inactivePaymentPending
          }
          fallback={t.notProvided}
        />

        <Detail
          label={t.membershipExpiresOn}
          value={
            user.membershipPaymentStatus === "paid"
              ? formatDate(membershipExpiry, locale, t.notProvided)
              : t.notActive
          }
          fallback={t.notProvided}
        />

      </ProfileSection>

    </div>
  );
};

// ==========================================================
// MEMBERSHIP RENEWAL CARD
// ==========================================================

const MembershipRenewalCard = ({
  user,
  membershipExpiry,
  remainingDays,
  t,
  locale,
}) => {
  const paymentPending = user?.membershipPaymentStatus !== "paid";

  const renewalDue =
    !paymentPending &&
    remainingDays > 0 &&
    remainingDays <= 30;

  const expired =
    !paymentPending &&
    (user?.membershipExpired || remainingDays <= 0);

  const needsAttention =
    paymentPending || renewalDue || expired;

  const expiryDate = formatDate(
    membershipExpiry,
    locale,
    t.notProvided
  );

  return (
    <section
      className={`mb-6 overflow-hidden rounded-2xl border p-5 shadow-[var(--ljka-shadow-sm)] sm:p-7 ${
        needsAttention
          ? "border-red-200 bg-red-50"
          : "border-green-200 bg-green-50"
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-start gap-4">

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${
              needsAttention
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {needsAttention ? (
              <FaExclamationTriangle />
            ) : (
              <FaCalendarAlt />
            )}
          </div>

          <div>

            <p
              className={`text-xs font-bold uppercase tracking-[0.16em] ${
                needsAttention
                  ? "text-red-600"
                  : "text-green-700"
              }`}
            >
              {paymentPending
                ? t.membershipInactive
                : expired
                  ? t.membershipExpired
                  : renewalDue
                    ? t.renewalRequired
                    : t.activeMembership}
            </p>

            <h2
              className={`mt-2 text-xl font-bold sm:text-2xl ${
                needsAttention
                  ? "text-red-800"
                  : "text-green-800"
              }`}
            >
              {paymentPending
                ? t.completePayment
                : expired
                  ? t.renewMembership
                  : t.daysRemaining(remainingDays)}
            </h2>

            <p
              className={`mt-2 max-w-2xl text-sm leading-6 ${
                needsAttention
                  ? "text-red-700"
                  : "text-green-700"
              }`}
            >
              {paymentPending
                ? t.paymentPendingDescription
                : expired
                  ? t.expiredDescription(expiryDate)
                  : renewalDue
                    ? t.renewalDescription(expiryDate)
                    : t.activeDescription(expiryDate)}
            </p>

          </div>
        </div>

        <div
          className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${
            needsAttention
              ? "bg-white text-red-700"
              : "bg-white text-green-700"
          }`}
        >
          {needsAttention ? (
            <FaExclamationTriangle />
          ) : (
            <FaCheckCircle />
          )}

          {paymentPending
            ? t.paymentPending
            : expired
              ? t.membershipExpired
              : renewalDue
                ? t.renewalPending
                : t.membershipActive}
        </div>

      </div>
    </section>
  );
};

// ==========================================================
// PROFILE SECTION
// ==========================================================

const ProfileSection = ({ title, children }) => {
  return (
    <section
      className="
        bg-[var(--ljka-card)]
        border border-[var(--ljka-border-light)]
        rounded-2xl
        shadow-[var(--ljka-shadow-sm)]
        mb-6
        overflow-hidden
      "
    >
      <div
        className="
          px-5
          sm:px-7
          py-4
          border-b border-[var(--ljka-border-light)]
          bg-[var(--ljka-primary-bg)]
        "
      >
        <h2
          className="
            text-lg
            sm:text-xl
            font-semibold
            text-[var(--ljka-primary)]
          "
        >
          {title}
        </h2>
      </div>

      <div
        className="
          p-5
          sm:p-7
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-x-8
          gap-y-6
        "
      >
        {children}
      </div>
    </section>
  );
};

// ==========================================================
// DETAIL
// ==========================================================

const Detail = ({
  label,
  value,
  emphasis = false,
  fallback = "—",
}) => {
  return (
    <div>

      <p
        className="
          text-xs
          font-medium
          text-[var(--ljka-muted)]
          mb-1
        "
      >
        {label}
      </p>

      <p
        className={`text-sm break-words ${
          emphasis
            ? "font-bold text-[var(--ljka-primary)]"
            : "font-medium text-[var(--ljka-text)]"
        }`}
      >
        {value || fallback}
      </p>

    </div>
  );
};

// ==========================================================
// DATE FORMATTER
// ==========================================================

const formatDate = (
  date,
  locale = "en-IN",
  fallback = "Not provided"
) => {
  if (!date) return fallback;

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return fallback;
  }

  return parsed.toLocaleDateString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// ==========================================================
// TEXT FORMATTER
// ==========================================================

const formatReadableText = (value) => {
  return String(value)
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    )
    .join(" ");
};

// ==========================================================
// GENDER
// ==========================================================

const formatGender = (gender, t) => {
  if (!gender) return t.notProvided;

  const key = String(gender)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

  return t.genderValues[key] || formatReadableText(gender);
};

// ==========================================================
// EMPLOYMENT
// ==========================================================

const formatEmployment = (status, t) => {
  if (!status) return t.notProvided;

  const key = String(status)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

  return t.employmentValues[key] || formatReadableText(status);
};

// ==========================================================
// RELATIONSHIP
// ==========================================================

const formatRelationship = (relationship, t) => {
  if (!relationship) return t.notProvided;

  const key = String(relationship)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

  return t.relationshipValues[key] || formatReadableText(relationship);
};

// ==========================================================
// MASK AADHAAR
// ==========================================================

const maskAadhaar = (
  aadhaar,
  fallback = "Not provided"
) => {
  if (!aadhaar) return fallback;

  const value = String(aadhaar);

  if (value.length < 4) {
    return "XXXX";
  }

  return `XXXX XXXX ${value.slice(-4)}`;
};

export default ViewProfile;


// import React, {
//   useContext,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { FaCalendarAlt, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// import { LJKAContext } from "../../context/LJKAContext";
// import { upper } from "../../utils/displayText";

// const getMembershipExpiry = (profile) => {
//   // Membership is not active until payment is completed.
//   if (profile?.membershipPaymentStatus !== "paid") {
//     return null;
//   }

//   if (profile?.membershipExpiresAt) {
//     return profile.membershipExpiresAt;
//   }

//   return null;
// };


// const ViewProfile = () => {

//   const {
//     user,
//     getUserProfile,
//   } = useContext(LJKAContext);
//   const navigate = useNavigate();


//   const [loading, setLoading] = useState(!user);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [remainingDays, setRemainingDays] = useState(0);
//   const profileRequestStarted = useRef(false);


//   useEffect(() => {
//     if (profileRequestStarted.current) return;

//     profileRequestStarted.current = true;

//     const loadProfile = async () => {

//       // The application context has already fetched the complete profile at
//       // sign-in. Reuse it instead of making a second slow request on first
//       // visit to this page.
//       if (user) {
//         setLoading(false);
//         return;
//       }

//       setLoading(true);

//       try {
//         const result = await getUserProfile();

//         if (result?.message) {
//           setErrorMessage(result.message);
//         }
//       } catch (error) {
//         console.error("ViewProfile loadProfile error:", error);
//         setErrorMessage("Unable to fetch profile. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProfile();

//   }, [getUserProfile]);

//   useEffect(() => {
//     const membershipExpiry = getMembershipExpiry(user);
//     if (!membershipExpiry) return;

//     const updateRemainingDays = () => {
//       const millisecondsRemaining =
//         new Date(membershipExpiry).getTime() - Date.now();
//       setRemainingDays(Math.max(Math.ceil(millisecondsRemaining / 86400000), 0));
//     };

//     updateRemainingDays();
//     const timer = setInterval(updateRemainingDays, 60000);

//     return () => clearInterval(timer);
//   }, [user?.membershipExpiresAt, user?.kycCompletedAt, user?.membershipStartDate]);

//   const membershipExpiry = getMembershipExpiry(user);
//   const profileRemainingDays = membershipExpiry
//     ? Math.max(
//       Math.ceil(
//         (new Date(membershipExpiry).getTime() - Date.now()) /
//         86400000
//       ),
//       0
//     )
//     : null;

//   /* ==========================================
//      LOADING
//   ========================================== */

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[300px]">

//         <div
//           className="
//             w-10
//             h-10
//             border-4
//             border-gray-300
//             border-t-gray-800
//             rounded-full
//             animate-spin
//           "
//         />

//       </div>
//     );
//   }


//   /* ==========================================
//      USER NOT FOUND
//   ========================================== */

//   if (!user) {
//     return (
//       <div className="text-center py-10">

//         <h2 className="text-xl font-semibold text-gray-800">
//           Unable to load profile
//         </h2>

//         <p className="text-gray-500 mt-2">
//           {errorMessage || "Please try again."}
//         </p>

//       </div>
//     );
//   }


//   /* ==========================================
//      PROFILE
//   ========================================== */

//   return (
//     <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

//       {/* PAGE HEADER */}

//       <div
//         className="
//           flex
//           flex-col
//           sm:flex-row
//           sm:items-center
//           sm:justify-between
//           gap-4
//           mb-6
//         "
//       >

//         <div>

//           <h1
//             className="
//               text-2xl
//               sm:text-3xl
//               font-bold
//               text-[var(--ljka-primary)]
//             "
//           >
//             My Profile
//           </h1>

//           <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//             Your verified LJKA membership information
//           </p>

//         </div>


//         <button
//           type="button"
//           onClick={() => navigate("/user/update-profile")}
//           className="
//             bg-[var(--ljka-primary)]
//             hover:bg-[var(--ljka-primary-dark)]
//             text-white
//             px-5
//             py-2.5
//             rounded-lg
//             font-medium
//             transition
//             w-full
//             sm:w-auto
//           "
//         >
//           Update Details
//         </button>

//       </div>

//       {profileRemainingDays !== null && (
//         <MembershipRenewalCard
//           user={user}
//           membershipExpiry={membershipExpiry}
//           remainingDays={profileRemainingDays}
//         />
//       )}

//       {Number(user.donationStats?.supportedCases || 0) > 0 && (
//         <section className="mb-6 rounded-2xl border border-[#b8e2d1] bg-[#f0fbf6] p-5 shadow-[var(--ljka-shadow-sm)] sm:p-6">
//           <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Your Sahyog support</p><h2 className="mt-1 text-xl font-bold text-emerald-900">₹{Number(user.donationStats.verifiedAmount || 0).toLocaleString("en-IN")} donated</h2></div><span className="rounded-lg bg-white px-3 py-2 text-sm font-bold text-emerald-800">{user.donationStats.donationPercentage || 0}% support</span></div>
//           <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100"><div className="h-full rounded-full bg-emerald-600" style={{ width: `${Math.min(100, user.donationStats.donationPercentage || 0)}%` }} /></div>
//           <p className="mt-3 text-sm font-medium text-emerald-800">Supported {user.donationStats.supportedCases} of {user.donationStats.totalSahyogCases || 0} Sahyog members.</p>
//         </section>
//       )}

//       {user.kycCompleted && (
//         <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#b8e2d1] bg-[#f0fbf6] p-5 shadow-[var(--ljka-shadow-sm)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
//           <div>
//             <h2 className="text-lg font-bold text-[var(--ljka-primary)]">Join the official WhatsApp Channel</h2>
//             <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--ljka-muted)]">You can join the official channel for all the communication and latest information.</p>
//           </div>
//           <a
//             href="https://whatsapp.com/channel/0029Vb9RkLj29757RHY52m39"
//             target="_blank"
//             rel="noreferrer"
//             className="shrink-0 rounded-lg bg-[#25D366] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#1da851]"
//           >
//             Join WhatsApp Channel
//           </a>
//         </section>
//       )}


//       {/* ==========================================
//           BASIC DETAILS
//       ========================================== */}

//       <ProfileSection title="Basic Details">

//         <Detail
//           label="Member ID"
//           value={user.memberId}
//           emphasis
//         />

//         <Detail
//           label="Full Name"
//           value={upper(user.fullName)}
//         />

//         <Detail
//           label="Email"
//           value={user.email}
//         />

//         <Detail
//           label="Mobile"
//           value={user.mobile}
//         />

//         <Detail
//           label="Father / Husband Name"
//           value={upper(user.fatherHusbandName)}
//         />

//         <Detail
//           label="Date of Birth"
//           value={formatDate(user.dob)}
//         />

//         <Detail
//           label="Gender"
//           value={formatGender(user.gender)}
//         />

//         <Detail
//           label="Employment Status"
//           value={formatEmployment(user.employmentStatus)}
//         />

//         <Detail
//           label="Occupation"
//           value={upper(user.occupation)}
//         />

//       </ProfileSection>


//       {/* ==========================================
//           ADDRESS DETAILS
//       ========================================== */}

//       <ProfileSection title="Address Details">

//         <Detail
//           label="Address Line"
//           value={upper(user.address?.address)}
//         />

//         <Detail
//           label="Town / Village"
//           value={upper(user.address?.townVillage)}
//         />

//         <Detail
//           label="Tehsil / Sub District"
//           value={upper(user.address?.tehsilName)}
//         />

//         <Detail
//           label="District"
//           value={upper(user.address?.districtName)}
//         />

//         <Detail
//           label="State"
//           value={upper(user.address?.stateName)}
//         />

//         <Detail
//           label="PIN Code"
//           value={user.address?.pincode}
//         />

//       </ProfileSection>


//       {/* ==========================================
//           NOMINEE DETAILS
//       ========================================== */}

//       <ProfileSection title="Nominee Details">
//         <Detail label="Nominee Name" value={upper(user.nominee?.name)} />
//         <Detail label="Relationship" value={formatRelationship(user.nominee?.relationship)} />
//         <Detail label="Mobile" value={user.nominee?.mobile} />
//         <Detail label="Aadhaar" value={maskAadhaar(user.nominee?.aadhaar)} />
//       </ProfileSection>

//       <ProfileSection title="KYC & Account Details">
//         <Detail label="Aadhaar" value={maskAadhaar(user.aadhaar)} />
//         <Detail label="Referral Code" value={upper(user.referralCode)} />
//         <Detail label="Email Verified" value={user.emailVerified ? "Verified" : "Not Verified"} />
//         <Detail label="Mobile Verified" value={user.mobileVerified ? "Verified" : "Not Verified"} />
//         <Detail label="Registered On" value={formatDate(user.createdAt)} />
//         <Detail label="KYC Status" value={user.kycCompleted ? "Completed" : "Pending"} />
//         <Detail label="KYC Completed On" value={formatDate(user.kycCompletedAt)} />
//         <Detail
//           label="Membership Status"
//           value={
//             user.membershipPaymentStatus === "paid"
//               ? "Active"
//               : "Inactive - Payment Pending"
//           }
//         />

//         <Detail
//           label="Membership Expires On"
//           value={
//             user.membershipPaymentStatus === "paid"
//               ? formatDate(membershipExpiry)
//               : "Not active"
//               }
//         />
//       </ProfileSection>

//     </div>
//   );
// };


// const MembershipRenewalCard = ({
//   user,
//   membershipExpiry,
//   remainingDays,
// }) => {
//   const paymentPending = user?.membershipPaymentStatus !== "paid";

//   const renewalDue =
//     !paymentPending &&
//     remainingDays > 0 &&
//     remainingDays <= 30;

//   const expired =
//     !paymentPending &&
//     (user?.membershipExpired || remainingDays <= 0);

//   const needsAttention =
//     paymentPending || renewalDue || expired;

//   return (
//     <section
//       className={`mb-6 overflow-hidden rounded-2xl border p-5 shadow-[var(--ljka-shadow-sm)] sm:p-7 ${needsAttention
//           ? "border-red-200 bg-red-50"
//           : "border-green-200 bg-green-50"
//         }`}
//     >
//       <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
//         <div className="flex items-start gap-4">

//           <div
//             className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${needsAttention
//                 ? "bg-red-100 text-red-600"
//                 : "bg-green-100 text-green-600"
//               }`}
//           >
//             {needsAttention ? (
//               <FaExclamationTriangle />
//             ) : (
//               <FaCalendarAlt />
//             )}
//           </div>

//           <div>

//             <p
//               className={`text-xs font-bold uppercase tracking-[0.16em] ${needsAttention
//                   ? "text-red-600"
//                   : "text-green-700"
//                 }`}
//             >
//               {paymentPending
//                 ? "Membership inactive"
//                 : expired
//                   ? "Membership expired"
//                   : renewalDue
//                     ? "Renewal required soon"
//                     : "Active membership"}
//             </p>

//             <h2
//               className={`mt-2 text-xl font-bold sm:text-2xl ${needsAttention
//                   ? "text-red-800"
//                   : "text-green-800"
//                 }`}
//             >
//               {paymentPending
//                 ? "Complete your membership payment"
//                 : expired
//                   ? "Please renew your LJKA membership"
//                   : `${remainingDays} days remaining`}
//             </h2>

//             <p
//               className={`mt-2 max-w-2xl text-sm leading-6 ${needsAttention
//                   ? "text-red-700"
//                   : "text-green-700"
//                 }`}
//             >
//               {paymentPending
//                 ? "Your KYC has been completed, but your LJKA membership is not active yet. Please complete the required membership payment to activate your membership."
//                 : expired
//                   ? `Membership expired on ${formatDate(
//                     membershipExpiry
//                   )}. Please renew your membership and pay the required annual fee.`
//                   : renewalDue
//                     ? `Membership expires on ${formatDate(
//                       membershipExpiry
//                     )}. Please arrange the required annual fee renewal.`
//                     : `Your LJKA membership is active. It expires on ${formatDate(
//                       membershipExpiry
//                     )}.`}
//             </p>

//           </div>
//         </div>

//         <div
//           className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${needsAttention
//               ? "bg-white text-red-700"
//               : "bg-white text-green-700"
//             }`}
//         >
//           {needsAttention ? (
//             <FaExclamationTriangle />
//           ) : (
//             <FaCheckCircle />
//           )}

//           {paymentPending
//             ? "Payment pending"
//             : expired
//               ? "Membership expired"
//               : renewalDue
//                 ? "Renewal pending"
//                 : "Membership active"}
//         </div>

//       </div>
//     </section>
//   );
// };


// /* =========================================================
//    SECTION
// ========================================================= */

// const ProfileSection = ({
//   title,
//   children,
// }) => {

//   return (
//     <section
//       className="
//         bg-[var(--ljka-card)]
//         border border-[var(--ljka-border-light)]
//         rounded-2xl
//         shadow-[var(--ljka-shadow-sm)]
//         mb-6
//         overflow-hidden
//       "
//     >

//       <div
//         className="
//           px-5
//           sm:px-7
//           py-4
//           border-b border-[var(--ljka-border-light)]
//           bg-[var(--ljka-primary-bg)]
//         "
//       >

//         <h2
//           className="
//             text-lg
//             sm:text-xl
//             font-semibold
//             text-[var(--ljka-primary)]
//           "
//         >
//           {title}
//         </h2>

//       </div>


//       <div
//         className="
//           p-5
//           sm:p-7
//           grid
//           grid-cols-1
//           md:grid-cols-2
//           lg:grid-cols-3
//           gap-x-8
//           gap-y-6
//         "
//       >
//         {children}
//       </div>

//     </section>
//   );
// };


// /* =========================================================
//    DETAIL
// ========================================================= */

// const Detail = ({
//   label,
//   value,
//   emphasis = false,
// }) => {

//   return (
//     <div>

//       <p
//         className="
//           text-xs
//           font-medium
//           text-[var(--ljka-muted)]
//           mb-1
//         "
//       >
//         {label}
//       </p>

//       <p
//         className={`text-sm break-words ${emphasis
//           ? "font-bold text-[var(--ljka-primary)]"
//           : "font-medium text-[var(--ljka-text)]"
//           }`}
//       >
//         {value || "Not provided"}
//       </p>

//     </div>
//   );
// };


// /* =========================================================
//    HELPERS
// ========================================================= */

// const formatDate = (date) => {

//   if (!date) return "Not provided";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return "Not provided";
//   }

//   return parsed.toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };


// const formatGender = (gender) => {

//   if (!gender) return "Not provided";

//   return (
//     gender.charAt(0).toUpperCase() +
//     gender.slice(1)
//   );
// };


// const formatEmployment = (status) => {

//   if (!status) return "Not provided";

//   return status
//     .split("-")
//     .map(
//       (word) =>
//         word.charAt(0).toUpperCase() +
//         word.slice(1)
//     )
//     .join(" ");
// };

// const formatRelationship = (relationship) => {
//   if (!relationship) return "Not provided";

//   return String(relationship)
//     .split(/[-_\s]+/)
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
//     .join(" ");
// };


// const maskAadhaar = (aadhaar) => {

//   if (!aadhaar) return "Not provided";

//   const value = String(aadhaar);

//   if (value.length < 4) {
//     return "XXXX";
//   }

//   return `XXXX XXXX ${value.slice(-4)}`;
// };


// export default ViewProfile;