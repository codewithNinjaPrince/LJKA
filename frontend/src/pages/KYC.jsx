
import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";
import {
  toastError,
  toastSuccess,
  toastInfo,
} from "../utils/toast";
import locationData from "../data/india/locationData.json";

/* ======================================================
   LANGUAGE CONTENT
====================================================== */

const KYC_CONTENT = {
  en: {
    membership: "LJKA MEMBERSHIP",
    updateYour: "Update your",
    completeYour: "Complete your",
    kycDetails: "KYC details",

    updateDescription:
      "Request changes to your registered LJKA details. All requested changes will be reviewed by the LJKA administration team before they are applied.",

    kycDescription:
      "Complete your personal, address, employment and nominee details to activate your LJKA membership.",

    whyKyc: "Why KYC is required?",

    whyKycDescription:
      "Your KYC information helps LJKA maintain accurate member records and provide membership benefits securely.",

    community: "LJKA Community",
    values: "Trust • Humanity • Cooperation",
    communityDescription:
      "Together for a stronger and caring society.",

    updateProfile: "Update Your Profile",
    completeKyc: "Complete Your KYC",

    editProfile: "Edit your registered LJKA details",
    activateAccount:
      "A few more details to activate your LJKA account",

    verification: "Member Verification",

    updateDescriptionCard:
      "Submit your requested changes for LJKA admin verification. Your existing profile will remain unchanged until approval.",

    kycDescriptionCard:
      "Please provide accurate information to complete your membership.",

    personalDetails: "Personal Details",
    personalDescription:
      "Enter your basic personal information.",

    fullName: "Full Name",
    mobile: "Mobile Number",
    fatherHusbandName: "Father / Husband Name",
    aadhaar: "Aadhaar Number",
    gender: "Gender",
    selectGender: "Select Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    dob: "Date of Birth",
    ageNote: "Age must be between 21 and 55 years.",

    enterName: "Enter name",
    enterAadhaar: "Enter 12 digit Aadhaar number",

    addressDetails: "Address Details",
    addressDescription:
      "Select and enter your current residential address.",

    state: "State",
    district: "District",
    tehsil: "Tehsil / Sub-District",
    selectState: "Select State",
    selectDistrict: "Select District",
    selectTehsil: "Select Tehsil / Sub-District",
    townVillage: "Town / Village / City",
    address: "Address",
    pincode: "Pincode",

    enterTown: "Enter town or village",
    enterAddress: "House No., Street or Landmark",
    enterPincode: "Enter pincode",

    employmentDetails: "Employment Details",
    employmentDescription:
      "Tell us about your current employment.",

    employmentStatus: "Employment Status",
    selectEmployment: "Select Employment Status",
    government: "Government",
    private: "Private",
    business: "Business",
    others: "Others",
    occupation: "Occupation / Job Role",
    enterOccupation: "Enter your occupation",

    referralCode: "Referral Code",
    optional: "(Optional)",
    enterReferral: "Enter the referral code",

    nomineeDetails: "Nominee Details",
    nomineeDescription:
      "Provide details of your registered nominee.",

    nomineeName: "Nominee Full Name",
    nomineeMobile: "Nominee Mobile Number",
    nomineeAadhaar: "Nominee Aadhaar Number (Optional)",
    relationship: "Relationship",

    enterNomineeName: "Enter nominee name",
    enterNomineeMobile: "Enter nominee mobile number",
    enterNomineeAadhaar:
      "Enter 12 digit nominee Aadhaar number",

    selectRelationship: "Select Relationship",
    brother: "Brother",
    sister: "Sister",
    mother: "Mother",
    father: "Father",
    husband: "Husband",
    wife: "Wife",
    son: "Son",
    daughter: "Daughter",

    consentStart:
      "I confirm that the information and documents provided by me are accurate and belong to me. I understand that the information submitted by me will be processed for KYC verification, membership administration and related LJKA services, as described in the ",

    privacyPolicy: "Privacy Policy",
    consentMiddle: ". I have read and agree to the ",
    terms: "Terms & Conditions",

    whatsappConsent:
      "I agree to receive WhatsApp communications from LJKA.",

    submittingUpdate: "Submitting Update Request",
    submittingKyc: "Submitting KYC...",
    submitUpdate: "Submit Update Request",
    submitKyc: "Complete KYC",

    reviewNote:
      "Please review your information carefully before submitting.",

    loginRequired: "Please login to complete your KYC",
    alreadyCompleted: "Your KYC is already completed",
    profileLoadError: "Unable to load profile for editing",

    consentRequired:
      "Please accept the Terms & Conditions and Privacy Policy before submitting KYC.",

    whatsappRequired:
      "Please provide WhatsApp consent to receive your one-time LJKA welcome message.",

    fullNameRequired: "Full Name is required",
    mobileInvalid: "Please enter a valid mobile number",
    fatherRequired: "Father / Husband name is required",
    aadhaarInvalid: "Aadhaar number must be exactly 12 digits",
    dobRequired: "Date of birth is required",
    minimumAge: "You must be at least 21 years old to continue",
    ageRange: "Member age must be between 21 and 55 years",
    genderRequired: "Please select your gender",
    stateRequired: "Please select your state",
    districtRequired: "Please select your district",
    tehsilRequired: "Please select your Tehsil / Sub-District",
    townRequired: "Town / Village is required",
    addressRequired: "Address is required",
    pincodeInvalid: "Pincode must be exactly 6 digits",
    employmentRequired: "Please select your employment status",
    occupationRequired: "Occupation is required",
    nomineeNameRequired: "Nominee name is required",
    nomineeMobileInvalid: "Please enter a valid nominee mobile number",
    nomineeAadhaarInvalid:
      "Please enter a valid 12-digit nominee Aadhaar number",
    relationshipRequired: "Nominee relationship is required",

    submitError: "Unable to submit KYC details",

    updateSuccess:
      "Your update request has been submitted for admin verification.",

    membershipActive:
      "KYC completed successfully. Your membership is active.",

    paymentRequired:
      "KYC completed successfully. Please complete your Vyawastha payment.",

    networkError:
      "Unable to submit KYC. Please check your internet connection and try again.",
  },

  hi: {
    membership: "LJKA सदस्यता",
    updateYour: "अपनी",
    completeYour: "अपनी",
    kycDetails: "KYC जानकारी पूरी करें",

    updateDescription:
      "अपनी पंजीकृत LJKA जानकारी में बदलाव के लिए अनुरोध करें। बदलाव लागू होने से पहले LJKA प्रशासन द्वारा उनकी जाँच की जाएगी।",

    kycDescription:
      "अपनी LJKA सदस्यता सक्रिय करने के लिए व्यक्तिगत, पते, रोजगार और नामांकित व्यक्ति की जानकारी पूरी करें।",

    whyKyc: "KYC क्यों आवश्यक है?",

    whyKycDescription:
      "आपकी KYC जानकारी LJKA को सदस्यों का सही रिकॉर्ड बनाए रखने और सुरक्षित रूप से सदस्यता के लाभ प्रदान करने में सहायता करती है।",

    community: "LJKA समुदाय",
    values: "विश्वास • मानवता • सहयोग",
    communityDescription:
      "एक मजबूत और संवेदनशील समाज के लिए साथ मिलकर।",

    updateProfile: "अपनी प्रोफ़ाइल अपडेट करें",
    completeKyc: "अपनी KYC पूरी करें",

    editProfile: "अपनी पंजीकृत LJKA जानकारी में बदलाव करें",
    activateAccount:
      "अपना LJKA खाता सक्रिय करने के लिए कुछ और जानकारी दें",

    verification: "सदस्य सत्यापन",

    updateDescriptionCard:
      "अपने बदलावों का अनुरोध LJKA प्रशासन की जाँच के लिए भेजें। स्वीकृति मिलने तक आपकी मौजूदा प्रोफ़ाइल में कोई बदलाव नहीं होगा।",

    kycDescriptionCard:
      "सदस्यता पूरी करने के लिए कृपया सही जानकारी प्रदान करें।",

    personalDetails: "व्यक्तिगत जानकारी",
    personalDescription:
      "अपनी सामान्य व्यक्तिगत जानकारी दर्ज करें।",

    fullName: "पूरा नाम",
    mobile: "मोबाइल नंबर",
    fatherHusbandName: "पिता / पति का नाम",
    aadhaar: "आधार नंबर",
    gender: "लिंग",
    selectGender: "लिंग चुनें",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    dob: "जन्म तिथि",
    ageNote: "आयु 21 से 55 वर्ष के बीच होनी चाहिए।",

    enterName: "नाम दर्ज करें",
    enterAadhaar: "12 अंकों का आधार नंबर दर्ज करें",

    addressDetails: "पते की जानकारी",
    addressDescription:
      "अपना वर्तमान आवासीय पता चुनें और दर्ज करें।",

    state: "राज्य",
    district: "जिला",
    tehsil: "तहसील / उप-जिला",
    selectState: "राज्य चुनें",
    selectDistrict: "जिला चुनें",
    selectTehsil: "तहसील / उप-जिला चुनें",
    townVillage: "कस्बा / गाँव / शहर",
    address: "पता",
    pincode: "पिन कोड",

    enterTown: "कस्बा या गाँव दर्ज करें",
    enterAddress: "मकान नंबर, गली या नज़दीकी स्थान",
    enterPincode: "पिन कोड दर्ज करें",

    employmentDetails: "रोजगार की जानकारी",
    employmentDescription:
      "अपने वर्तमान रोजगार की जानकारी दें।",

    employmentStatus: "रोजगार की स्थिति",
    selectEmployment: "रोजगार की स्थिति चुनें",
    government: "सरकारी",
    private: "निजी",
    business: "व्यवसाय",
    others: "अन्य",
    occupation: "व्यवसाय / कार्य पद",
    enterOccupation: "अपना व्यवसाय या कार्य पद दर्ज करें",

    referralCode: "रेफरल कोड",
    optional: "(वैकल्पिक)",
    enterReferral: "रेफरल कोड दर्ज करें",

    nomineeDetails: "नामांकित व्यक्ति की जानकारी",
    nomineeDescription:
      "अपने नामांकित व्यक्ति की जानकारी प्रदान करें।",

    nomineeName: "नामांकित व्यक्ति का पूरा नाम",
    nomineeMobile: "नामांकित व्यक्ति का मोबाइल नंबर",
    nomineeAadhaar:
      "नामांकित व्यक्ति का आधार नंबर (वैकल्पिक)",
    relationship: "संबंध",

    enterNomineeName: "नामांकित व्यक्ति का नाम दर्ज करें",
    enterNomineeMobile:
      "नामांकित व्यक्ति का मोबाइल नंबर दर्ज करें",
    enterNomineeAadhaar:
      "12 अंकों का आधार नंबर दर्ज करें",

    selectRelationship: "संबंध चुनें",
    brother: "भाई",
    sister: "बहन",
    mother: "माता",
    father: "पिता",
    husband: "पति",
    wife: "पत्नी",
    son: "पुत्र",
    daughter: "पुत्री",

    consentStart:
      "मैं पुष्टि करता/करती हूँ कि मेरे द्वारा दी गई जानकारी और दस्तावेज सही हैं तथा मेरे ही हैं। मैं समझता/समझती हूँ कि मेरी जानकारी का उपयोग KYC सत्यापन, सदस्यता प्रबंधन और संबंधित LJKA सेवाओं के लिए किया जाएगा, जैसा कि ",

    privacyPolicy: "गोपनीयता नीति",
    consentMiddle: " में बताया गया है। मैंने " ,
    terms: "नियम एवं शर्तें",

    whatsappConsent:
      "मैं LJKA से व्हाट्सऐप संदेश प्राप्त करने के लिए सहमत हूँ।",

    submittingUpdate: "बदलाव का अनुरोध भेजा जा रहा है",
    submittingKyc: "KYC जमा की जा रही है...",
    submitUpdate: "बदलाव का अनुरोध भेजें",
    submitKyc: "KYC पूरी करें",

    reviewNote:
      "जमा करने से पहले कृपया अपनी जानकारी ध्यान से जाँच लें।",

    loginRequired: "KYC पूरी करने के लिए लॉगिन करें",
    alreadyCompleted: "आपकी KYC पहले ही पूरी हो चुकी है",
    profileLoadError: "प्रोफ़ाइल लोड नहीं हो सकी",

    consentRequired:
      "KYC जमा करने से पहले नियम एवं शर्तों और गोपनीयता नीति को स्वीकार करें।",

    whatsappRequired:
      "LJKA का एक बार स्वागत संदेश प्राप्त करने के लिए व्हाट्सऐप सहमति दें।",

    fullNameRequired: "पूरा नाम आवश्यक है",
    mobileInvalid: "कृपया सही मोबाइल नंबर दर्ज करें",
    fatherRequired: "पिता / पति का नाम आवश्यक है",
    aadhaarInvalid: "आधार नंबर ठीक 12 अंकों का होना चाहिए",
    dobRequired: "जन्म तिथि आवश्यक है",
    minimumAge: "आगे बढ़ने के लिए आपकी आयु कम से कम 21 वर्ष होनी चाहिए",
    ageRange: "सदस्य की आयु 21 से 55 वर्ष के बीच होनी चाहिए",
    genderRequired: "कृपया अपना लिंग चुनें",
    stateRequired: "कृपया अपना राज्य चुनें",
    districtRequired: "कृपया अपना जिला चुनें",
    tehsilRequired: "कृपया अपनी तहसील / उप-जिला चुनें",
    townRequired: "कस्बा / गाँव आवश्यक है",
    addressRequired: "पता आवश्यक है",
    pincodeInvalid: "पिन कोड ठीक 6 अंकों का होना चाहिए",
    employmentRequired: "कृपया रोजगार की स्थिति चुनें",
    occupationRequired: "व्यवसाय की जानकारी आवश्यक है",
    nomineeNameRequired: "नामांकित व्यक्ति का नाम आवश्यक है",
    nomineeMobileInvalid:
      "कृपया नामांकित व्यक्ति का सही मोबाइल नंबर दर्ज करें",
    nomineeAadhaarInvalid:
      "कृपया नामांकित व्यक्ति का सही 12 अंकों का आधार नंबर दर्ज करें",
    relationshipRequired:
      "नामांकित व्यक्ति का संबंध आवश्यक है",

    submitError: "KYC की जानकारी जमा नहीं हो सकी",

    updateSuccess:
      "आपका बदलाव अनुरोध प्रशासन की जाँच के लिए भेज दिया गया है।",

    membershipActive:
      "KYC सफलतापूर्वक पूरी हुई। आपकी सदस्यता सक्रिय है।",

    paymentRequired:
      "KYC सफलतापूर्वक पूरी हुई। कृपया अपना व्यवस्था शुल्क जमा करें।",

    networkError:
      "KYC जमा नहीं हो सकी। कृपया इंटरनेट कनेक्शन जाँचें और पुनः प्रयास करें।",
  },
};

/* ======================================================
   HELPERS
====================================================== */

const isValidAadhaar = (value) => /^\d{12}$/.test(value);

const verhoeffMultiplication = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const verhoeffPermutation = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 1, 0, 9],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

const isValidNomineeAadhaar = (value) => {
  if (!/^[2-9]\d{11}$/.test(value)) return false;

  return [...value].reverse().reduce(
    (check, digit, index) =>
      verhoeffMultiplication[check][
        verhoeffPermutation[index % 8][Number(digit)]
      ],
    0
  ) === 0;
};

const isValidPincode = (value) => /^\d{6}$/.test(value);

const isValidMobile = (value) => /^[6-9]\d{9}$/.test(value);

const pad = (n) => String(n).padStart(2, "0");

const toDateInputValue = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const getDobBounds = () => {
  const today = new Date();

  const maxDate = new Date(
    today.getFullYear() - 21,
    today.getMonth(),
    today.getDate()
  );

  const minDate = new Date(
    today.getFullYear() - 56,
    today.getMonth(),
    today.getDate() + 1
  );

  return {
    min: toDateInputValue(minDate),
    max: toDateInputValue(maxDate),
  };
};

const calculateAge = (dobStr) => {
  if (!dobStr) return null;

  const dob = new Date(dobStr);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();

  const monthDiff = today.getMonth() - dob.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return age;
};

/* ======================================================
   INITIAL FORM DATA
====================================================== */

const INITIAL_FORM_DATA = {
  fullName: "",
  mobile: "",
  fatherHusbandName: "",
  aadhaar: "",
  dob: "",
  gender: "",

  state: "",
  district: "",
  tehsil: "",
  townVillage: "",
  addressLine: "",
  pincode: "",

  employmentStatus: "",
  occupation: "",
  referralCode: "",

  nomineeName: "",
  nomineeMobile: "",
  nomineeAadhaar: "",
  nomineeRelationship: "",
};

/* ======================================================
   COMPONENT
====================================================== */

const KYC = () => {
  const {
    token,
    navigate,
    backendUrl,
    user,
    setUser,
    getUserProfile,
  } = useContext(LJKAContext);

  const { language } = useLanguage();

  const t = KYC_CONTENT[language] || KYC_CONTENT.en;

  const location = useLocation();

  const isUpdateMode =
    location.pathname === "/user/update-profile";

  const KYC_DRAFT_KEY = isUpdateMode
    ? "ljka_kyc_update_draft"
    : "ljka_kyc_draft";

  const dobBounds = useMemo(getDobBounds, []);

  const [loading, setLoading] = useState(false);

  const [kycConsent, setKycConsent] = useState(() => {
    try {
      const saved = localStorage.getItem(KYC_DRAFT_KEY);

      return Boolean(
        saved && JSON.parse(saved)?.kycConsent
      );
    } catch {
      return false;
    }
  });

  const [whatsappConsent, setWhatsappConsent] = useState(() => {
    try {
      const saved = localStorage.getItem(KYC_DRAFT_KEY);

      return Boolean(
        saved && JSON.parse(saved)?.whatsappConsent
      );
    } catch {
      return false;
    }
  });

  const [profileReady, setProfileReady] = useState(
    !isUpdateMode
  );

  const [originalDob, setOriginalDob] = useState("");

  const profileLoadStarted = useRef(false);
  const submitInProgressRef = useRef(false);

  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(KYC_DRAFT_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        return {
          ...INITIAL_FORM_DATA,
          ...(parsed.formData || parsed),
        };
      }
    } catch (error) {
      console.error("Failed to restore KYC draft:", error);
    }

    return INITIAL_FORM_DATA;
  });

  /* ======================================================
     SAVE DRAFT
  ====================================================== */

  useEffect(() => {
    try {
      localStorage.setItem(
        KYC_DRAFT_KEY,
        JSON.stringify({
          formData,
          kycConsent,
          whatsappConsent,
        })
      );
    } catch (error) {
      console.error("Failed to save KYC draft:", error);
    }
  }, [
    formData,
    kycConsent,
    whatsappConsent,
    KYC_DRAFT_KEY,
  ]);

  /* ======================================================
     LOCATION OPTIONS
  ====================================================== */

  const stateOptions = [...locationData.states].sort(
    (a, b) => a.name.localeCompare(b.name)
  );

  const selectedState = stateOptions.find(
    (state) =>
      String(state.code) === String(formData.state)
  );

  const districtOptions = selectedState?.districts || [];

  const selectedDistrict = districtOptions.find(
    (district) =>
      String(district.code) === String(formData.district)
  );

  const tehsilOptions = selectedDistrict?.tehsils || [];

  const selectedTehsil = tehsilOptions.find(
    (tehsil) =>
      String(tehsil.code) === String(formData.tehsil)
  );

  /* ======================================================
     TRANSLATED DROPDOWN OPTIONS
     Database values remain unchanged.
  ====================================================== */

  const employmentOptions = [
    { value: "government", label: t.government },
    { value: "private", label: t.private },
    { value: "business", label: t.business },
    { value: "others", label: t.others },
  ];

  const relationshipOptions = [
    { value: "brother", label: t.brother },
    { value: "sister", label: t.sister },
    { value: "mother", label: t.mother },
    { value: "father", label: t.father },
    { value: "husband", label: t.husband },
    { value: "wife", label: t.wife },
    { value: "son", label: t.son },
    { value: "daughter", label: t.daughter },
    { value: "other", label: t.other },
  ];

  /* ======================================================
     ACCESS GUARD
  ====================================================== */

  useEffect(() => {
    if (!token) {
      toastError(t.loginRequired);
      navigate("/login");
      return;
    }

    if (!isUpdateMode) {
      sessionStorage.setItem(
        "ljka_kyc_in_progress",
        "true"
      );
    }

    if (
      !isUpdateMode &&
      localStorage.getItem("kycCompleted") === "true"
    ) {
      sessionStorage.removeItem("ljka_kyc_in_progress");

      toastInfo(t.alreadyCompleted);
      navigate("/user/view-profile");
    }
  }, [token, navigate, isUpdateMode, t]);

  /* ======================================================
     LOAD PROFILE FOR UPDATE MODE
  ====================================================== */

  useEffect(() => {
    if (!isUpdateMode || !token) return;
    if (profileLoadStarted.current) return;

    profileLoadStarted.current = true;

    const loadProfileForEditing = async () => {
      try {
        const result = user?.address
          ? { user }
          : await getUserProfile();

        const profile = result?.user;

        if (!profile) {
          toastError(
            result?.message || t.profileLoadError
          );

          setProfileReady(true);
          return;
        }

        const profileState = locationData.states.find(
          (item) =>
            item.name === profile.address?.stateName
        );

        const profileDistrict =
          profileState?.districts.find(
            (item) =>
              item.name === profile.address?.districtName
          );

        const profileTehsil =
          profileDistrict?.tehsils.find(
            (item) =>
              item.name === profile.address?.tehsilName
          );

        const profileFormData = {
          fullName: profile.fullName || "",
          mobile: profile.mobile || "",

          fatherHusbandName:
            profile.fatherHusbandName || "",

          aadhaar: profile.aadhaar || "",

          dob: profile.dob
            ? new Date(profile.dob)
                .toISOString()
                .slice(0, 10)
            : "",

          gender: profile.gender || "",

          state: profileState?.code
            ? String(profileState.code)
            : "",

          district: profileDistrict?.code
            ? String(profileDistrict.code)
            : "",

          tehsil: profileTehsil?.code
            ? String(profileTehsil.code)
            : "",

          townVillage:
            profile.address?.townVillage || "",

          addressLine:
            profile.address?.address || "",

          pincode:
            profile.address?.pincode || "",

          employmentStatus:
            profile.employmentStatus || "",

          occupation:
            profile.occupation || "",

          referralCode:
            profile.referralCode || "",

          nomineeName:
            profile.nominee?.name || "",

          nomineeMobile:
            profile.nominee?.mobile || "",

          nomineeAadhaar:
            profile.nominee?.aadhaar || "",

          nomineeRelationship:
            profile.nominee?.relationship || "",
        };

        setOriginalDob(profileFormData.dob);

        let finalFormData = profileFormData;

        const savedDraft =
          localStorage.getItem(KYC_DRAFT_KEY);

        if (savedDraft) {
          try {
            const parsedDraft = JSON.parse(savedDraft);

            const savedFormData =
              parsedDraft.formData || parsedDraft;

            if (
              savedFormData &&
              typeof savedFormData === "object"
            ) {
              const hasMeaningfulDraft =
                Object.entries(savedFormData).some(
                  ([key, value]) => {
                    if (!(key in INITIAL_FORM_DATA)) {
                      return false;
                    }

                    if (typeof value === "string") {
                      return value.trim() !== "";
                    }

                    return (
                      value !== null &&
                      value !== undefined
                    );
                  }
                );

              if (hasMeaningfulDraft) {
                finalFormData = {
                  ...profileFormData,
                  ...savedFormData,
                };
              } else {
                localStorage.removeItem(KYC_DRAFT_KEY);
              }
            }
          } catch (error) {
            console.error(
              "Failed to restore update profile draft:",
              error
            );

            localStorage.removeItem(KYC_DRAFT_KEY);
          }
        }

        setFormData(finalFormData);
        setKycConsent(true);
        setProfileReady(true);
      } catch (error) {
        console.error(
          "Failed to load profile for editing:",
          error
        );

        toastError(
          error?.response?.data?.message ||
            t.profileLoadError
        );

        setProfileReady(true);
      }
    };

    loadProfileForEditing();
  }, [
    getUserProfile,
    isUpdateMode,
    token,
    user,
    location.pathname,
    KYC_DRAFT_KEY,
    t,
  ]);

  if (!token || (isUpdateMode && !profileReady)) {
    return null;
  }

  /* ======================================================
     INPUT HANDLERS
  ====================================================== */

  const handleChange = (name, value) => {
    const upperCaseFields = new Set([
      "fullName",
      "fatherHusbandName",
      "townVillage",
      "addressLine",
      "occupation",
      "referralCode",
      "nomineeName",
    ]);

    const normalizedValue = upperCaseFields.has(name)
      ? value.toUpperCase()
      : value;

    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: normalizedValue,
      };

      if (name === "state") {
        next.district = "";
        next.tehsil = "";
      }

      if (name === "district") {
        next.tehsil = "";
      }

      return next;
    });
  };

  const handleDobChange = (value) => {
    handleChange("dob", value);
  };

  const handleDigitsOnly = (name, max) => (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, max);

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ======================================================
     SUBMIT
  ====================================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!kycConsent) {
      toastError(t.consentRequired);
      return;
    }

    if (!isUpdateMode && !whatsappConsent) {
      toastError(t.whatsappRequired);
      return;
    }

    if (submitInProgressRef.current) return;

    if (isUpdateMode && !formData.fullName.trim()) {
      toastError(t.fullNameRequired);
      return;
    }

    if (isUpdateMode && !isValidMobile(formData.mobile)) {
      toastError(t.mobileInvalid);
      return;
    }

    if (!formData.fatherHusbandName.trim()) {
      toastError(t.fatherRequired);
      return;
    }

    if (!isValidAadhaar(formData.aadhaar)) {
      toastError(t.aadhaarInvalid);
      return;
    }

    if (!formData.dob) {
      toastError(t.dobRequired);
      return;
    }

    const age = calculateAge(formData.dob);

    const keepsGrandfatheredDob =
      isUpdateMode &&
      calculateAge(originalDob) > 55 &&
      formData.dob === originalDob;

    if (age < 21) {
      toastError(t.minimumAge);
      return;
    }

    if (age > 55 && !keepsGrandfatheredDob) {
      toastError(t.ageRange);
      return;
    }

    if (!formData.gender) {
      toastError(t.genderRequired);
      return;
    }

    if (!formData.state) {
      toastError(t.stateRequired);
      return;
    }

    if (!formData.district) {
      toastError(t.districtRequired);
      return;
    }

    if (!formData.tehsil) {
      toastError(t.tehsilRequired);
      return;
    }

    if (!formData.townVillage.trim()) {
      toastError(t.townRequired);
      return;
    }

    if (!formData.addressLine.trim()) {
      toastError(t.addressRequired);
      return;
    }

    if (!isValidPincode(formData.pincode)) {
      toastError(t.pincodeInvalid);
      return;
    }

    if (!formData.employmentStatus) {
      toastError(t.employmentRequired);
      return;
    }

    if (!formData.occupation.trim()) {
      toastError(t.occupationRequired);
      return;
    }

    if (!formData.nomineeName.trim()) {
      toastError(t.nomineeNameRequired);
      return;
    }

    if (!isValidMobile(formData.nomineeMobile)) {
      toastError(t.nomineeMobileInvalid);
      return;
    }

    if (
      formData.nomineeAadhaar &&
      !isValidNomineeAadhaar(formData.nomineeAadhaar)
    ) {
      toastError(t.nomineeAadhaarInvalid);
      return;
    }

    if (!formData.nomineeRelationship.trim()) {
      toastError(t.relationshipRequired);
      return;
    }

    const payload = {
      ...(isUpdateMode
        ? {
            fullName: formData.fullName.trim(),
            mobile: formData.mobile,
          }
        : {
            referralCode:
              formData.referralCode.trim() || "AY92",
          }),

      fatherHusbandName:
        formData.fatherHusbandName.trim().toUpperCase(),

      aadhaar: formData.aadhaar,
      dob: formData.dob,
      gender: formData.gender,

      address: {
        stateCode: selectedState?.code,
        stateName: selectedState?.name,

        districtCode: selectedDistrict?.code,
        districtName: selectedDistrict?.name,

        tehsilCode: selectedTehsil?.code,
        tehsilName: selectedTehsil?.name,

        townVillage: formData.townVillage.trim(),
        address: formData.addressLine,
        pincode: formData.pincode,
      },

      employmentStatus: formData.employmentStatus,
      occupation: formData.occupation.trim(),

      nominee: {
        name: formData.nomineeName.trim().toUpperCase(),
        mobile: formData.nomineeMobile,
        aadhaar: formData.nomineeAadhaar,
        relationship: formData.nomineeRelationship,
      },

      kycConsent,

      ...(isUpdateMode ? {} : { whatsappConsent }),
    };

    try {
      submitInProgressRef.current = true;
      setLoading(true);

      const res = await axios({
        method: "post",

        url: isUpdateMode
          ? `${backendUrl}/api/member-update-request/submit`
          : `${backendUrl}/api/user/kyc/submit`,

        data: payload,

        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.data?.success) {
        toastError(res.data?.message || t.submitError);
        return;
      }

      if (isUpdateMode) {
        localStorage.removeItem(KYC_DRAFT_KEY);

        toastSuccess(t.updateSuccess);

        navigate("/user/view-profile", {
          replace: true,
        });

        return;
      }

      localStorage.setItem("kycCompleted", "true");

      sessionStorage.removeItem("ljka_kyc_in_progress");

      localStorage.removeItem(KYC_DRAFT_KEY);

      setUser((current) => ({
        ...(current || {}),
        ...(res.data.user || {}),
        kycCompleted: true,
      }));

      toastSuccess(
        res.data.user?.membershipPaymentStatus === "paid"
          ? t.membershipActive
          : t.paymentRequired
      );

      navigate(
        res.data.user?.membershipPaymentStatus === "paid"
          ? "/user/view-profile"
          : "/user/vyawastha-shulk",
        { replace: true }
      );

      return;
    } catch (err) {
      const response = err?.response;

      if (
        !isUpdateMode &&
        response?.data?.message ===
          "KYC has already been completed"
      ) {
        localStorage.setItem("kycCompleted", "true");

        setUser((current) => ({
          ...(current || {}),
          kycCompleted: true,
        }));

        toastInfo(t.alreadyCompleted);

        navigate("/user/vyawastha-shulk", {
          replace: true,
        });

        return;
      }

      toastError(
        response?.data?.message || t.networkError
      );
    } finally {
      submitInProgressRef.current = false;
      setLoading(false);
    }
  };

  /* ======================================================
     UI
  ====================================================== */

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-7xl items-start gap-10 lg:grid-cols-[0.72fr_1.28fr]">

        {/* LEFT INFORMATION — DESKTOP */}

        <div className="hidden lg:sticky lg:top-28 lg:block">
          <div className="max-w-md">

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
              {t.membership}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
              {isUpdateMode
                ? t.updateYour
                : t.completeYour}

              <span className="block text-[var(--ljka-gold)]">
                {isUpdateMode
                  ? t.updateProfile
                  : t.kycDetails}
              </span>
            </h1>

            <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
              {isUpdateMode
                ? t.updateDescription
                : t.kycDescription}
            </p>

            <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">

              <p className="text-sm font-semibold text-[var(--ljka-primary)]">
                {t.whyKyc}
              </p>

              <p className="mt-2 text-xs leading-6 text-[var(--ljka-muted)]">
                {t.whyKycDescription}
              </p>
            </div>

            <div className="mt-4 rounded-2xl bg-[var(--ljka-primary)] px-5 py-4 text-white shadow-sm">

              <p className="text-xs uppercase tracking-[0.15em] text-white/50">
                {t.community}
              </p>

              <p className="mt-1 text-sm font-semibold">
                {t.values}
              </p>

              <p className="mt-1 text-xs text-white/60">
                {t.communityDescription}
              </p>
            </div>
          </div>
        </div>

        {/* KYC CARD */}

        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-[820px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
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
              {isUpdateMode
                ? t.updateProfile
                : t.completeKyc}
            </h1>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {isUpdateMode
                ? t.editProfile
                : t.activateAccount}
            </p>
          </div>

          {/* DESKTOP CARD TITLE */}

          <div className="mb-8 hidden lg:block">

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
              {t.verification}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
              {isUpdateMode
                ? t.updateProfile
                : t.completeKyc}
            </h2>

            <p className="mt-1 text-sm text-[var(--ljka-muted)]">
              {isUpdateMode
                ? t.updateDescriptionCard
                : t.kycDescriptionCard}
            </p>
          </div>

          <div className="space-y-8">

            {/* PERSONAL DETAILS */}

            <section>

              <div className="mb-5">
                <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.personalDetails}
                </h3>

                <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                  {t.personalDescription}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                {isUpdateMode && (
                  <>
                    <div>
                      <label className="ljka-login-label">
                        {t.fullName}
                      </label>

                      <input
                        value={formData.fullName}
                        onChange={(e) =>
                          handleChange(
                            "fullName",
                            e.target.value
                          )
                        }
                        className="ljka-login-input"
                      />
                    </div>

                    <div>
                      <label className="ljka-login-label">
                        {t.mobile}
                      </label>

                      <input
                        value={formData.mobile}
                        onChange={handleDigitsOnly("mobile", 10)}
                        inputMode="numeric"
                        maxLength={10}
                        className="ljka-login-input"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="ljka-login-label">
                    {t.fatherHusbandName}
                  </label>

                  <input
                    name="fatherHusbandName"
                    value={formData.fatherHusbandName}
                    onChange={(e) =>
                      handleChange(
                        e.target.name,
                        e.target.value
                      )
                    }
                    placeholder={t.enterName}
                    className="ljka-login-input"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.aadhaar}
                  </label>

                  <input
                    name="aadhaar"
                    value={formData.aadhaar}
                    onChange={handleDigitsOnly("aadhaar", 12)}
                    placeholder={t.enterAadhaar}
                    inputMode="numeric"
                    className="ljka-login-input"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.gender}
                  </label>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={(e) =>
                      handleChange("gender", e.target.value)
                    }
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectGender}
                    </option>

                    <option value="male">{t.male}</option>
                    <option value="female">{t.female}</option>
                    <option value="other">{t.other}</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="ljka-login-label">
                    {t.dob}
                  </label>

                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={(e) =>
                      handleDobChange(e.target.value)
                    }
                    min={
                      isUpdateMode &&
                      calculateAge(originalDob) > 55
                        ? undefined
                        : dobBounds.min
                    }
                    max={dobBounds.max}
                    className="ljka-login-input"
                    required
                  />

                  <p className="mt-1.5 px-1 text-xs text-[var(--ljka-muted)]">
                    {t.ageNote}
                  </p>
                </div>
              </div>
            </section>

            {/* ADDRESS DETAILS */}

            <section className="border-t border-gray-100 pt-8">

              <div className="mb-5">
                <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.addressDetails}
                </h3>

                <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                  {t.addressDescription}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">

                <div>
                  <label className="ljka-login-label">
                    {t.state}
                  </label>

                  <select
                    name="state"
                    value={formData.state}
                    onChange={(e) =>
                      handleChange("state", e.target.value)
                    }
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectState}
                    </option>

                    {stateOptions.map((state) => (
                      <option
                        key={state.code}
                        value={state.code}
                      >
                        {state.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.district}
                  </label>

                  <select
                    name="district"
                    value={formData.district}
                    onChange={(e) =>
                      handleChange("district", e.target.value)
                    }
                    disabled={!formData.state}
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectDistrict}
                    </option>

                    {districtOptions.map((district) => (
                      <option
                        key={district.code}
                        value={district.code}
                      >
                        {district.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.tehsil}
                  </label>

                  <select
                    name="tehsil"
                    value={formData.tehsil}
                    onChange={(e) =>
                      handleChange("tehsil", e.target.value)
                    }
                    disabled={!formData.district}
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectTehsil}
                    </option>

                    {tehsilOptions.map((tehsil) => (
                      <option
                        key={tehsil.code}
                        value={tehsil.code}
                      >
                        {tehsil.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.townVillage}
                  </label>

                  <input
                    name="townVillage"
                    value={formData.townVillage}
                    onChange={(e) =>
                      handleChange(
                        e.target.name,
                        e.target.value
                      )
                    }
                    placeholder={t.enterTown}
                    className="ljka-login-input"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="ljka-login-label">
                    {t.address}
                  </label>

                  <textarea
                    name="addressLine"
                    value={formData.addressLine}
                    onChange={(e) =>
                      handleChange(
                        e.target.name,
                        e.target.value
                      )
                    }
                    rows={2}
                    placeholder={t.enterAddress}
                    className="ljka-login-input resize-none"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.pincode}
                  </label>

                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleDigitsOnly("pincode", 6)}
                    placeholder={t.enterPincode}
                    inputMode="numeric"
                    maxLength={6}
                    className="ljka-login-input"
                  />
                </div>
              </div>
            </section>

            {/* EMPLOYMENT DETAILS */}

            <section className="border-t border-gray-100 pt-8">

              <div className="mb-5">
                <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.employmentDetails}
                </h3>

                <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                  {t.employmentDescription}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="ljka-login-label">
                    {t.employmentStatus}
                  </label>

                  <select
                    name="employmentStatus"
                    value={formData.employmentStatus}
                    onChange={(e) =>
                      handleChange(
                        "employmentStatus",
                        e.target.value
                      )
                    }
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectEmployment}
                    </option>

                    {employmentOptions.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.occupation}
                  </label>

                  <input
                    name="occupation"
                    value={formData.occupation}
                    onChange={(e) =>
                      handleChange(
                        e.target.name,
                        e.target.value
                      )
                    }
                    placeholder={t.enterOccupation}
                    className="ljka-login-input"
                  />
                </div>

                {!isUpdateMode && (
                  <div className="md:col-span-2">

                    <label className="ljka-login-label">
                      {t.referralCode}

                      <span className="ml-1 font-normal text-[var(--ljka-muted)]">
                        {t.optional}
                      </span>
                    </label>

                    <input
                      name="referralCode"
                      value={formData.referralCode}
                      onChange={(e) =>
                        handleChange(
                          "referralCode",
                          e.target.value
                        )
                      }
                      placeholder={t.enterReferral}
                      className="ljka-login-input"
                    />
                  </div>
                )}
              </div>
            </section>

            {/* NOMINEE DETAILS */}

            <section className="border-t border-gray-100 pt-8">

              <div className="mb-5">
                <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.nomineeDetails}
                </h3>

                <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                  {t.nomineeDescription}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="ljka-login-label">
                    {t.nomineeName}
                  </label>

                  <input
                    name="nomineeName"
                    value={formData.nomineeName}
                    onChange={(e) =>
                      handleChange(
                        "nomineeName",
                        e.target.value
                      )
                    }
                    placeholder={t.enterNomineeName}
                    className="ljka-login-input"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.nomineeMobile}
                  </label>

                  <input
                    name="nomineeMobile"
                    value={formData.nomineeMobile}
                    onChange={handleDigitsOnly(
                      "nomineeMobile",
                      10
                    )}
                    placeholder={t.enterNomineeMobile}
                    inputMode="numeric"
                    className="ljka-login-input"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.nomineeAadhaar}
                  </label>

                  <input
                    name="nomineeAadhaar"
                    value={formData.nomineeAadhaar}
                    onChange={handleDigitsOnly(
                      "nomineeAadhaar",
                      12
                    )}
                    placeholder={t.enterNomineeAadhaar}
                    inputMode="numeric"
                    className="ljka-login-input"
                  />
                </div>

                <div>
                  <label className="ljka-login-label">
                    {t.relationship}
                  </label>

                  <select
                    name="nomineeRelationship"
                    value={formData.nomineeRelationship}
                    onChange={(e) =>
                      handleChange(
                        "nomineeRelationship",
                        e.target.value
                      )
                    }
                    className="ljka-login-input"
                  >
                    <option value="">
                      {t.selectRelationship}
                    </option>

                    {relationshipOptions.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* KYC CONSENT */}

            <label className="flex cursor-pointer items-start gap-3">

              <input
                type="checkbox"
                checked={kycConsent}
                onChange={(e) =>
                  setKycConsent(e.target.checked)
                }
                className="mt-1"
              />

              <span>
                {t.consentStart}

                <span
                  onClick={(e) => {
                    e.preventDefault();

                    navigate("/privacy-policy", {
                      state: {
                        from: isUpdateMode
                          ? "/user/update-profile"
                          : "/kyc",
                      },
                    });
                  }}
                  className="cursor-pointer font-semibold text-[var(--ljka-primary)] underline"
                >
                  {t.privacyPolicy}
                </span>

                {t.consentMiddle}

                <span
                  onClick={(e) => {
                    e.preventDefault();

                    navigate("/terms-conditions", {
                      state: {
                        from: isUpdateMode
                          ? "/user/update-profile"
                          : "/kyc",
                      },
                    });
                  }}
                  className="cursor-pointer font-semibold text-[var(--ljka-primary)] underline"
                >
                  {t.terms}
                </span>

                {language === "hi"
                  ? " पढ़ी हैं और उनसे सहमत हूँ।"
                  : "."}
              </span>
            </label>

            {/* WHATSAPP CONSENT */}

            {!isUpdateMode && (
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-[#78081c]/15 bg-[#78081c]/[0.03] p-4">

                <input
                  type="checkbox"
                  checked={whatsappConsent}
                  onChange={(e) =>
                    setWhatsappConsent(e.target.checked)
                  }
                  className="mt-1"
                />

                <span className="text-sm leading-6">
                  {t.whatsappConsent}
                </span>
              </label>
            )}

            {/* SUBMIT */}

            <div className="border-t border-gray-100 pt-7">

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />

                    <span>
                      {isUpdateMode
                        ? t.submittingUpdate
                        : t.submittingKyc}
                    </span>
                  </>
                ) : (
                  <>
                    {isUpdateMode
                      ? t.submitUpdate
                      : t.submitKyc}

                    <span className="text-[var(--ljka-gold)]">
                      →
                    </span>
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-[var(--ljka-muted)]">
                {t.reviewNote}
              </p>
            </div>
          </div>
        </form>
      </div>

      {/* STYLES */}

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
          transition: 0.2s;
        }

        .ljka-login-input::placeholder {
          color: #9ca3af;
        }

        .ljka-login-input:focus {
          border-color: var(--ljka-gold);
          box-shadow: 0 0 0 3px rgba(232, 200, 116, 0.14);
        }

        .ljka-login-input:disabled {
          cursor: not-allowed;
          background: #f8fafc;
          opacity: 0.7;
        }

        select.ljka-login-input {
          cursor: pointer;
        }

        textarea.ljka-login-input {
          min-height: 90px;
        }
      `}</style>
    </div>
  );
};

export default KYC;



// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { LJKAContext } from "../context/LJKAContext";
// import axios from "axios";
// import { toastError, toastSuccess, toastInfo } from "../utils/toast";
// import locationData from "../data/india/locationData.json";

// /* ---------------- HELPERS ---------------- */
// const isValidAadhaar = (value) => /^\d{12}$/.test(value);
// const verhoeffMultiplication = [
//   [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
//   [2, 3, 4, 0, 1, 7, 8, 9, 5, 6], [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
//   [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
//   [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
//   [8, 7, 6, 5, 9, 3, 2, 1, 0, 4], [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
// ];
// const verhoeffPermutation = [
//   [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
//   [5, 8, 0, 3, 7, 9, 6, 1, 4, 2], [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
//   [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
//   [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
// ];
// const isValidNomineeAadhaar = (value) => {
//   if (!/^[2-9]\d{11}$/.test(value)) return false;
//   return [...value].reverse().reduce(
//     (check, digit, index) => verhoeffMultiplication[check][verhoeffPermutation[index % 8][Number(digit)]],
//     0
//   ) === 0;
// };
// const isValidPincode = (value) => /^\d{6}$/.test(value);
// const isValidMobile = (value) => /^[6-9]\d{9}$/.test(value);

// const pad = (n) => String(n).padStart(2, "0");
// const toDateInputValue = (d) =>
//   `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// // Calendar bounds for a new or changed DOB: the member must be 21–55.
// const getDobBounds = () => {
//   const today = new Date();

//   const maxDate = new Date(
//     today.getFullYear() - 21,
//     today.getMonth(),
//     today.getDate()
//   ); // exactly 18 today

//   const minDate = new Date(
//     today.getFullYear() - 56,
//     today.getMonth(),
//     today.getDate() + 1
//   ); // one day after the 56th-birthday cutoff

//   return { min: toDateInputValue(minDate), max: toDateInputValue(maxDate) };
// };

// const calculateAge = (dobStr) => {
//   if (!dobStr) return null;
//   const dob = new Date(dobStr);
//   const today = new Date();

//   let age = today.getFullYear() - dob.getFullYear();
//   const monthDiff = today.getMonth() - dob.getMonth();

//   if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
//     age--;
//   }

//   return age;
// };

// const EMPLOYMENT_OPTIONS = [
//   { value: "government", label: "Government" },
//   { value: "private", label: "Private" },
//   { value: "business", label: "Business" },
//   { value: "others", label: "Others" },
// ];

// /* ---------------- COMPONENT ---------------- */
// const KYC = () => {
//   const { token, navigate, backendUrl, user, setUser, getUserProfile } = useContext(LJKAContext);
//   const location = useLocation();
//   const isUpdateMode = location.pathname === "/user/update-profile";
//   // Keep drafts separate for each signed-in member and make them survive
//   // navigation, refreshes and reopening the browser/app.
//   // Logout clears these keys. Keeping a stable key prevents consent from
//   // disappearing while the user visits the policy pages or reopens a tab.
//   const KYC_DRAFT_KEY = isUpdateMode ? "ljka_kyc_update_draft" : "ljka_kyc_draft";
//   const dobBounds = useMemo(getDobBounds, []);

//   const [loading, setLoading] = useState(false);
//   const [kycConsent, setKycConsent] = useState(() => {
//     try {
//       const saved = localStorage.getItem(KYC_DRAFT_KEY);
//       return Boolean(saved && JSON.parse(saved)?.kycConsent);
//     } catch {
//       return false;
//     }
//   });
//   const [whatsappConsent, setWhatsappConsent] = useState(() => {
//     try {
//       const saved = localStorage.getItem(KYC_DRAFT_KEY);
//       return Boolean(saved && JSON.parse(saved)?.whatsappConsent);
//     } catch {
//       return false;
//     }
//   });
//   const [profileReady, setProfileReady] = useState(!isUpdateMode);
//   const [originalDob, setOriginalDob] = useState("");
//   const profileLoadStarted = useRef(false);
//   const submitInProgressRef = useRef(false);
//   const justSubmittedRef = useRef(false);



//   const INITIAL_FORM_DATA = {
//     fullName: "",
//     mobile: "",
//     fatherHusbandName: "",
//     aadhaar: "",
//     dob: "",
//     gender: "",

//     state: "",
//     district: "",
//     tehsil: "",
//     townVillage: "",
//     addressLine: "",
//     pincode: "",

//     employmentStatus: "",
//     occupation: "",
//     referralCode: "",

//     nomineeName: "",
//     nomineeMobile: "",
//     nomineeAadhaar: "",
//     nomineeRelationship: "",
//   };

//   const [formData, setFormData] = useState(() => {
//     try {
//       const saved = localStorage.getItem(KYC_DRAFT_KEY);

//       if (saved) {
//         const parsed = JSON.parse(saved);
//         return {
//           ...INITIAL_FORM_DATA,
//           ...(parsed.formData || parsed),
//         };
//       }
//     } catch (error) {
//       console.error("Failed to restore KYC draft:", error);
//     }

//     return INITIAL_FORM_DATA;
//   });

//   useEffect(() => {
//     try {
//       localStorage.setItem(
//         KYC_DRAFT_KEY,
//         JSON.stringify({ formData, kycConsent, whatsappConsent })
//       );
//     } catch (error) {
//       console.error("Failed to save KYC draft:", error);
//     }
//   }, [formData, kycConsent, whatsappConsent, KYC_DRAFT_KEY]);

//   const stateOptions = [...locationData.states].sort((a, b) =>
//     a.name.localeCompare(b.name)
//   );

//   const selectedState = stateOptions.find(
//     (state) => String(state.code) === String(formData.state)
//   );

//   const districtOptions = selectedState?.districts || [];

//   const selectedDistrict = districtOptions.find(
//     (district) => String(district.code) === String(formData.district)
//   );

//   const tehsilOptions = selectedDistrict?.tehsils || [];

//   const selectedTehsil = tehsilOptions.find(
//     (tehsil) => String(tehsil.code) === String(formData.tehsil)
//   );

//   /* ---------------- ACCESS GUARD ---------------- */
//   // KYC can only be opened while logged in, and only if it isn't done already.
//   /* ---------------- ACCESS GUARD ---------------- */

//   useEffect(() => {
//     if (!token) {
//       toastError("Please login to complete your KYC");
//       navigate("/login");
//       return;
//     }

//     // -------------------------------------------------
//     // Mark initial KYC as an active session
//     // -------------------------------------------------
//     if (!isUpdateMode) {
//       sessionStorage.setItem(
//         "ljka_kyc_in_progress",
//         "true"
//       );
//     }

//     // -------------------------------------------------
//     // Already completed KYC
//     // -------------------------------------------------
//     if (
//       !isUpdateMode &&
//       localStorage.getItem("kycCompleted") === "true"
//     ) {
//       sessionStorage.removeItem(
//         "ljka_kyc_in_progress"
//       );

//       toastInfo("Your KYC is already completed");
//       navigate("/user/view-profile");
//     }
//   }, [token, navigate, isUpdateMode]);

//   useEffect(() => {
//     if (!isUpdateMode || !token) return;
//     if (profileLoadStarted.current) return;

//     profileLoadStarted.current = true;

//     const loadProfileForEditing = async () => {
//       try {
//         /*
//          * =====================================================
//          * FIRST: LOAD THE SAVED PROFILE FROM DATABASE
//          * =====================================================
//          *
//          * This must happen before restoring any draft.
//          * The database is the source of truth for Update Profile.
//          */
//         const result = user?.address
//           ? { user }
//           : await getUserProfile();

//         const profile = result?.user;

//         if (!profile) {
//           toastError(
//             result?.message ||
//             "Unable to load profile for editing"
//           );

//           setProfileReady(true);
//           return;
//         }

//         /*
//          * =====================================================
//          * MAP PROFILE LOCATION DATA
//          * =====================================================
//          */
//         const profileState =
//           locationData.states.find(
//             (item) =>
//               item.name === profile.address?.stateName
//           );

//         const profileDistrict =
//           profileState?.districts.find(
//             (item) =>
//               item.name === profile.address?.districtName
//           );

//         const profileTehsil =
//           profileDistrict?.tehsils.find(
//             (item) =>
//               item.name === profile.address?.tehsilName
//           );

//         /*
//          * =====================================================
//          * DATABASE PROFILE → FORM
//          * =====================================================
//          */
//         const profileFormData = {
//           fullName: profile.fullName || "",
//           mobile: profile.mobile || "",

//           fatherHusbandName:
//             profile.fatherHusbandName || "",

//           aadhaar:
//             profile.aadhaar || "",

//           dob: profile.dob
//             ? new Date(profile.dob)
//               .toISOString()
//               .slice(0, 10)
//             : "",

//           gender: profile.gender || "",

//           state: profileState?.code
//             ? String(profileState.code)
//             : "",

//           district: profileDistrict?.code
//             ? String(profileDistrict.code)
//             : "",

//           tehsil: profileTehsil?.code
//             ? String(profileTehsil.code)
//             : "",

//           townVillage:
//             profile.address?.townVillage || "",

//           addressLine:
//             profile.address?.address || "",

//           pincode:
//             profile.address?.pincode || "",

//           employmentStatus:
//             profile.employmentStatus || "",

//           occupation:
//             profile.occupation || "",

//           referralCode:
//             profile.referralCode || "",

//           nomineeName:
//             profile.nominee?.name || "",

//           nomineeMobile:
//             profile.nominee?.mobile || "",

//           nomineeAadhaar:
//             profile.nominee?.aadhaar || "",

//           nomineeRelationship:
//             profile.nominee?.relationship || "",
//         };

//         setOriginalDob(profileFormData.dob);

//         /*
//          * =====================================================
//          * SECOND: CHECK FOR AN UNFINISHED UPDATE DRAFT
//          * =====================================================
//          *
//          * Only use the draft if it actually contains meaningful
//          * user-entered data.
//          *
//          * This prevents an old/empty draft from replacing
//          * the real database profile.
//          */
//         let finalFormData = profileFormData;

//         const savedDraft = localStorage.getItem(KYC_DRAFT_KEY);

//         if (savedDraft) {
//           try {
//             const parsedDraft = JSON.parse(savedDraft);
//             const savedFormData = parsedDraft.formData || parsedDraft;

//             if (savedFormData && typeof savedFormData === "object") {
//               /*
//                * Determine whether the draft actually contains
//                * something useful.
//                */
//               const hasMeaningfulDraft =
//                 Object.entries(savedFormData).some(
//                   ([key, value]) => {
//                     if (!(key in INITIAL_FORM_DATA)) {
//                       return false;
//                     }

//                     if (
//                       typeof value === "string"
//                     ) {
//                       return value.trim() !== "";
//                     }

//                     return (
//                       value !== null &&
//                       value !== undefined
//                     );
//                   }
//                 );

//               if (hasMeaningfulDraft) {
//                 finalFormData = {
//                   ...profileFormData,
//                   ...savedFormData,
//                 };
//               } else {
//                 /*
//                  * Empty/stale draft — remove it so it cannot
//                  * interfere with the next Update Profile load.
//                  */
//                 localStorage.removeItem(
//                   KYC_DRAFT_KEY
//                 );
//               }
//             }
//           } catch (error) {
//             console.error(
//               "FAILED TO RESTORE UPDATE PROFILE DRAFT:",
//               error
//             );

//             localStorage.removeItem(
//               KYC_DRAFT_KEY
//             );
//           }
//         }

//         /*
//          * =====================================================
//          * FINAL FORM DATA
//          * =====================================================
//          */
//         setFormData(finalFormData);

//         /*
//          * Update Profile doesn't need the user to newly
//          * accept KYC. Existing profile is already completed.
//          */
//         setKycConsent(true);
//         setProfileReady(true);

//       } catch (error) {
//         console.error(
//           "FAILED TO LOAD PROFILE FOR EDITING:",
//           error
//         );

//         toastError(
//           error?.response?.data?.message ||
//           "Unable to load profile for editing"
//         );

//         setProfileReady(true);
//       }
//     };

//     loadProfileForEditing();
//   }, [
//     getUserProfile,
//     isUpdateMode,
//     token,
//     user,
//     location.pathname,
//     KYC_DRAFT_KEY,
//   ]);

//   if (!token || (isUpdateMode && !profileReady)) return null;

//   /* ---------------- HANDLERS ---------------- */
//   const handleChange = (name, value) => {
//     const upperCaseFields = new Set([
//       "fullName", "fatherHusbandName", "townVillage", "addressLine",
//       "occupation", "referralCode", "nomineeName",
//     ]);
//     const normalizedValue = upperCaseFields.has(name) ? value.toUpperCase() : value;
//     setFormData((prev) => {
//       const next = {
//         ...prev,
//         [name]: normalizedValue,
//       };

//       // When state changes, reset district and tehsil
//       if (name === "state") {
//         next.district = "";
//         next.tehsil = "";
//       }

//       // When district changes, reset tehsil
//       if (name === "district") {
//         next.tehsil = "";
//       }

//       return next;
//     });
//   };

//   // Date inputs emit partial values while users type. Keep typing smooth;
//   // native min/max bounds and submit validation enforce the final 21–55 rule.
//   const handleDobChange = (value) => handleChange("dob", value);

//   const handleDigitsOnly = (name, max) => (e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, max);
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   /* ---------------- SUBMIT ---------------- */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!kycConsent) {
//       toastError(
//         "Please accept the Terms & Conditions and Privacy Policy before submitting KYC."
//       );
//       return;
//     }

//     if (!isUpdateMode && !whatsappConsent) {
//       toastError("Please provide WhatsApp consent to receive your one-time LJKA welcome message.");
//       return;
//     }

//     // Prevent duplicate submissions immediately.
//     // useRef is synchronous, unlike React state.
//     if (submitInProgressRef.current) return;

//     if (isUpdateMode && !formData.fullName.trim()) {
//       toastError("Full Name is required");
//       return;
//     }

//     if (isUpdateMode && !isValidMobile(formData.mobile)) {
//       toastError("Please enter a valid mobile number");
//       return;
//     }

//     if (!formData.fatherHusbandName.trim()) {
//       toastError("Father / Husband name is required");
//       return;
//     }

//     if (!isValidAadhaar(formData.aadhaar)) {
//       toastError("Aadhaar number must be exactly 12 digits");
//       return;
//     }

//     if (!formData.dob) {
//       toastError("Date of birth is required");
//       return;
//     }

//     const age = calculateAge(formData.dob);
//     const keepsGrandfatheredDob = isUpdateMode
//       && calculateAge(originalDob) > 55
//       && formData.dob === originalDob;

//     if (age < 21) {
//       toastError("You must be at least 21 years old to continue");
//       return;
//     }

//     if (age > 55 && !keepsGrandfatheredDob) {
//       toastError("Member age must be between 21 and 55 years");
//       return;
//     }

//     if (!formData.gender) {
//       toastError("Please select your gender");
//       return;
//     }

//     if (!formData.state) {
//       toastError("Please select your state");
//       return;
//     }

//     if (!formData.district) {
//       toastError("Please select your district");
//       return;
//     }

//     if (!formData.tehsil) {
//       toastError("Please select your Tehsil / Sub-District");
//       return;
//     }

//     if (!formData.townVillage.trim()) {
//       toastError("Town / Village is required");
//       return;
//     }

//     if (!formData.addressLine.trim()) {
//       toastError("Address is required");
//       return;
//     }

//     if (!isValidPincode(formData.pincode)) {
//       toastError("Pincode must be exactly 6 digits");
//       return;
//     }

//     if (!formData.employmentStatus) {
//       toastError("Please select your employment status");
//       return;
//     }

//     if (!formData.occupation.trim()) {
//       toastError("Occupation is required");
//       return;
//     }


//     if (!formData.nomineeName.trim()) {
//       toastError("Nominee name is required");
//       return;
//     }

//     if (!isValidMobile(formData.nomineeMobile)) {
//       toastError("Please enter a valid nominee mobile number");
//       return;
//     }

//     if (formData.nomineeAadhaar && !isValidNomineeAadhaar(formData.nomineeAadhaar)) {
//       toastError("Please enter a valid 12-digit nominee Aadhaar number");
//       return;
//     }

//     if (!formData.nomineeRelationship.trim()) {
//       toastError("Nominee relationship is required");
//       return;
//     }

//     // Shape exactly matches what submitKYC destructures from req.body
//     const payload = {
//       ...(isUpdateMode
//         ? {
//           fullName: formData.fullName.trim(),
//           mobile: formData.mobile,
//         }
//         : {
//           referralCode: formData.referralCode.trim() || "AY92",
//         }),

//       fatherHusbandName: formData.fatherHusbandName.trim().toUpperCase(),
//       aadhaar: formData.aadhaar,
//       dob: formData.dob,
//       gender: formData.gender,

//       address: {
//         stateCode: selectedState?.code,
//         stateName: selectedState?.name,

//         districtCode: selectedDistrict?.code,
//         districtName: selectedDistrict?.name,

//         tehsilCode: selectedTehsil?.code,
//         tehsilName: selectedTehsil?.name,

//         townVillage: formData.townVillage.trim(),

//         address: formData.addressLine,
//         pincode: formData.pincode,
//       },

//       employmentStatus: formData.employmentStatus,
//       occupation: formData.occupation.trim(),

//       nominee: {
//         name: formData.nomineeName.trim().toUpperCase(),
//         mobile: formData.nomineeMobile,
//         aadhaar: formData.nomineeAadhaar,
//         relationship: formData.nomineeRelationship,
//       },

//       kycConsent: kycConsent,
//       ...(isUpdateMode ? {} : { whatsappConsent }),
//     };

//     try {
//       submitInProgressRef.current = true;
//       setLoading(true);

//       // Use the standard bearer header. It is also explicitly allowed by the
//       // production CORS policy, unlike the old custom `token` header.
//       const res = await axios({
//         method: "post",
//         url: isUpdateMode
//           ? `${backendUrl}/api/member-update-request/submit`
//           : `${backendUrl}/api/user/kyc/submit`,
//         data: payload,
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!res.data?.success) {
//         toastError(res.data?.message || "Unable to submit KYC details");
//         return;
//       }

//       if (isUpdateMode) {
//         localStorage.removeItem(KYC_DRAFT_KEY);

//         toastSuccess(
//           "Your update request has been submitted for admin verification."
//         );

//         navigate("/user/view-profile", { replace: true });

//         return;
//       }

//       // Complete the route-guard state before navigating.  Previously this
//       // state was only changed after a later profile request, which could
//       // bounce a successful KYC submission back to the same page.
//       localStorage.setItem("kycCompleted", "true");
//       sessionStorage.removeItem("ljka_kyc_in_progress");
//       localStorage.removeItem(KYC_DRAFT_KEY);
//       setUser((current) => ({
//         ...(current || {}),
//         ...(res.data.user || {}),
//         kycCompleted: true,
//       }));
//       toastSuccess(
//         res.data.user?.membershipPaymentStatus === "paid"
//           ? "KYC completed successfully. Your membership is active."
//           : "KYC completed successfully. Please complete your Vyawastha payment."
//       );
//       navigate(
//         res.data.user?.membershipPaymentStatus === "paid"
//           ? "/user/view-profile"
//           : "/user/vyawastha-shulk",
//         { replace: true }
//       );
//       return;
//     } catch (err) {
//       const response = err?.response;

//       if (!isUpdateMode && response?.data?.message === "KYC has already been completed") {
//         localStorage.setItem("kycCompleted", "true");
//         setUser((current) => ({ ...(current || {}), kycCompleted: true }));
//         toastInfo("Your KYC is already completed");
//         navigate("/user/vyawastha-shulk", { replace: true });
//         return;
//       }

//       toastError(
//         response?.data?.message ||
//         "Unable to submit KYC. Please check your internet connection and try again."
//       );
//     } finally {
//       submitInProgressRef.current = false;
//       setLoading(false);
//     }
//   };

//   /* ---------------- UI ---------------- */
//   /* ---------------- UI ---------------- */
//   return (
//     <div className="min-h-[calc(100vh-130px)] bg-[var(--ljka-bg)] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
//       <div className="mx-auto grid w-full max-w-7xl items-start gap-10 lg:grid-cols-[0.72fr_1.28fr]">

//         {/* LEFT INFORMATION — DESKTOP */}
//         <div className="hidden lg:block lg:sticky lg:top-28">
//           <div className="max-w-md">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/40 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ljka-primary)] shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />
//               LJKA MEMBERSHIP
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--ljka-primary)] xl:text-5xl">
//               {isUpdateMode ? "Update your" : "Complete your"}
//               <span className="block text-[var(--ljka-gold)]">
//                 KYC details
//               </span>
//             </h1>

//             <p className="mt-5 text-base leading-7 text-[var(--ljka-muted)]">
//               {isUpdateMode
//                 ? "Request changes to your registered LJKA details. All requested changes will be reviewed by the LJKA administration team before they are applied."
//                 : "Complete your personal, address, employment and nominee details to activate your LJKA membership."}
//             </p>

//             <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-white p-5 shadow-sm">
//               <p className="text-sm font-semibold text-[var(--ljka-primary)]">
//                 Why KYC is required?
//               </p>

//               <p className="mt-2 text-xs leading-6 text-[var(--ljka-muted)]">
//                 Your KYC information helps LJKA maintain accurate member
//                 records and provide membership benefits securely.
//               </p>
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

//         {/* KYC CARD */}
//         <form
//           onSubmit={handleSubmit}
//           className="mx-auto w-full max-w-[820px] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_15px_50px_rgba(5,27,50,0.10)] sm:p-7 lg:p-8"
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
//               {isUpdateMode ? "Update Your Profile" : "Complete Your KYC"}
//             </h1>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               {isUpdateMode ? "Edit your registered LJKA details" : "A few more details to activate your LJKA account"}
//             </p>
//           </div>

//           {/* DESKTOP CARD TITLE */}
//           <div className="mb-8 hidden lg:block">
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
//               Member Verification
//             </p>

//             <h2 className="mt-2 text-3xl font-bold text-[var(--ljka-primary)]">
//               {isUpdateMode ? "Update Your Profile" : "Complete Your KYC"}
//             </h2>

//             <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//               {isUpdateMode ? "Submit your requested changes for LJKA admin verification. Your existing profile will remain unchanged until approval." : "Please provide accurate information to complete your membership."}
//             </p>
//           </div>

//           <div className="space-y-8">

//             {/* PERSONAL DETAILS */}
//             <section>
//               <div className="mb-5">
//                 <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Personal Details
//                 </h3>

//                 <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//                   Enter your basic personal information.
//                 </p>
//               </div>

//               <div className="grid gap-5 md:grid-cols-2">
//                 {isUpdateMode && (
//                   <>
//                     <div>
//                       <label className="ljka-login-label">Full Name</label>
//                       <input
//                         value={formData.fullName}
//                         onChange={(e) => handleChange("fullName", e.target.value.toUpperCase())}
//                         className="ljka-login-input"
//                       />
//                     </div>

//                     <div>
//                       <label className="ljka-login-label">Mobile Number</label>
//                       <input
//                         value={formData.mobile}
//                         onChange={handleDigitsOnly("mobile", 10)}
//                         inputMode="numeric"
//                         maxLength={10}
//                         className="ljka-login-input"
//                       />
//                     </div>
//                   </>
//                 )}

//                 <div>
//                   <label className="ljka-login-label">
//                     Father / Husband Name
//                   </label>

//                   <input
//                     name="fatherHusbandName"
//                     value={formData.fatherHusbandName}
//                     onChange={(e) => handleChange(e.target.name, e.target.value)}
//                     placeholder="Enter name"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Aadhaar Number
//                   </label>

//                   <input
//                     name="aadhaar"
//                     value={formData.aadhaar}
//                     onChange={handleDigitsOnly("aadhaar", 12)}
//                     placeholder="Enter 12 digit Aadhaar number"
//                     inputMode="numeric"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Gender
//                   </label>

//                   <select
//                     name="gender"
//                     value={formData.gender}
//                     onChange={(e) => handleChange("gender", e.target.value)}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select Gender</option>
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                     <option value="other">Other</option>
//                   </select>
//                 </div>

//                 <div className="md:col-span-2">
//                   <label className="ljka-login-label">
//                     Date of Birth
//                   </label>

//                   <input
//                     type="date"
//                     name="dob"
//                     value={formData.dob}
//                     onChange={(e) => handleDobChange(e.target.value)}
//                     min={isUpdateMode && calculateAge(originalDob) > 55 ? undefined : dobBounds.min}
//                     max={dobBounds.max}
//                     className="ljka-login-input"
//                     required
//                   />

//                   <p className="mt-1.5 px-1 text-xs text-[var(--ljka-muted)]">
//                     Age must be between 21 and 55 years.
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* ADDRESS DETAILS */}
//             <section className="border-t border-gray-100 pt-8">
//               <div className="mb-5">
//                 <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Address Details
//                 </h3>

//                 <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//                   Select and enter your current residential address.
//                 </p>
//               </div>

//               <div className="grid gap-5 md:grid-cols-3">
//                 <div>
//                   <label className="ljka-login-label">State</label>

//                   <select
//                     name="state"
//                     value={formData.state}
//                     onChange={(e) => handleChange("state", e.target.value)}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select State</option>

//                     {stateOptions.map((state) => (
//                       <option key={state.code} value={state.code}>
//                         {state.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">District</label>

//                   <select
//                     name="district"
//                     value={formData.district}
//                     onChange={(e) => handleChange("district", e.target.value)}
//                     disabled={!formData.state}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select District</option>

//                     {districtOptions.map((district) => (
//                       <option key={district.code} value={district.code}>
//                         {district.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Tehsil / Sub-District
//                   </label>

//                   <select
//                     name="tehsil"
//                     value={formData.tehsil}
//                     onChange={(e) => handleChange("tehsil", e.target.value)}
//                     disabled={!formData.district}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select Tehsil / Sub-District</option>

//                     {tehsilOptions.map((tehsil) => (
//                       <option key={tehsil.code} value={tehsil.code}>
//                         {tehsil.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Town / Village / City
//                   </label>

//                   <input
//                     name="townVillage"
//                     value={formData.townVillage}
//                     onChange={(e) => handleChange(e.target.name, e.target.value)}
//                     placeholder="Enter town or village"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div className="md:col-span-2">
//                   <label className="ljka-login-label">
//                     Address
//                   </label>

//                   <textarea
//                     name="addressLine"
//                     value={formData.addressLine}
//                     onChange={(e) => handleChange(e.target.name, e.target.value)}
//                     rows={2}
//                     placeholder="House No., Street or Landmark"
//                     className="ljka-login-input resize-none"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Pincode
//                   </label>

//                   <input
//                     name="pincode"
//                     value={formData.pincode}
//                     onChange={handleDigitsOnly("pincode", 6)}
//                     placeholder="Enter pincode"
//                     inputMode="numeric"
//                     maxLength={6}
//                     className="ljka-login-input"
//                   />
//                 </div>
//               </div>
//             </section>

//             {/* EMPLOYMENT DETAILS */}
//             <section className="border-t border-gray-100 pt-8">
//               <div className="mb-5">
//                 <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Employment Details
//                 </h3>

//                 <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//                   Tell us about your current employment.
//                 </p>
//               </div>

//               <div className="grid gap-5 md:grid-cols-2">
//                 <div>
//                   <label className="ljka-login-label">
//                     Employment Status
//                   </label>

//                   <select
//                     name="employmentStatus"
//                     value={formData.employmentStatus}
//                     onChange={(e) => handleChange("employmentStatus", e.target.value)}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select Employment Status</option>

//                     {EMPLOYMENT_OPTIONS.map((opt) => (
//                       <option key={opt.value} value={opt.value}>
//                         {opt.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Occupation / Job Role
//                   </label>

//                   <input
//                     name="occupation"
//                     value={formData.occupation}
//                     onChange={(e) => handleChange("occupation", e.target.value)}
//                     placeholder="Enter your occupation"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 {!isUpdateMode && (
//                   <div className="md:col-span-2">
//                     <label className="ljka-login-label">
//                       Referral Code
//                       <span className="ml-1 font-normal text-[var(--ljka-muted)]">
//                         (Optional)
//                       </span>
//                     </label>

//                     <input
//                       name="referralCode"
//                       value={formData.referralCode}
//                       onChange={(e) =>
//                         handleChange("referralCode", e.target.value)
//                       }
//                       placeholder="Enter the referral code"
//                       className="ljka-login-input"
//                     />
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* NOMINEE DETAILS */}
//             <section className="border-t border-gray-100 pt-8">
//               <div className="mb-5">
//                 <h3 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Nominee Details
//                 </h3>

//                 <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//                   Provide details of your registered nominee.
//                 </p>
//               </div>

//               <div className="grid gap-5 md:grid-cols-2">
//                 <div>
//                   <label className="ljka-login-label">
//                     Nominee Full Name
//                   </label>

//                   <input
//                     name="nomineeName"
//                     value={formData.nomineeName}
//                     onChange={(e) => handleChange("nomineeName", e.target.value)}
//                     placeholder="Enter nominee name"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Nominee Mobile Number
//                   </label>

//                   <input
//                     name="nomineeMobile"
//                     value={formData.nomineeMobile}
//                     onChange={handleDigitsOnly("nomineeMobile", 10)}
//                     placeholder="Enter nominee mobile number"
//                     inputMode="numeric"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Nominee Aadhaar Number (Optional)
//                   </label>

//                   <input
//                     name="nomineeAadhaar"
//                     value={formData.nomineeAadhaar}
//                     onChange={handleDigitsOnly("nomineeAadhaar", 12)}
//                     placeholder="Enter 12 digit nominee Aadhaar number"
//                     inputMode="numeric"
//                     className="ljka-login-input"
//                   />
//                 </div>

//                 <div>
//                   <label className="ljka-login-label">
//                     Relationship
//                   </label>

//                   <select
//                     name="nomineeRelationship"
//                     value={formData.nomineeRelationship}
//                     onChange={(e) => handleChange("nomineeRelationship", e.target.value)}
//                     className="ljka-login-input"
//                   >
//                     <option value="">Select Relationship</option>
//                     <option value="brother">Brother</option>
//                     <option value="sister">Sister</option>
//                     <option value="mother">Mother</option>
//                     <option value="father">Father</option>
//                     <option value="husband">Husband</option>
//                     <option value="wife">Wife</option>
//                     <option value="son">Son</option>
//                     <option value="daughter">Daughter</option>
//                     <option value="other">Other</option>
//                   </select>
//                 </div>
//               </div>
//             </section>

//             <label className="flex items-start gap-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={kycConsent}
//                 onChange={(e) => setKycConsent(e.target.checked)}
//                 className="mt-1"
//               />

//               <span>
//                 I confirm that the information and documents provided by me are accurate
//                 and belong to me. I understand that the information submitted by me will
//                 be processed for KYC verification, membership administration and related
//                 LJKA services, as described in the{" "}

//                 <span
//                   onClick={(e) => {
//                     e.preventDefault();

//                     navigate("/privacy-policy", {
//                       state: { from: "/kyc" },
//                     });
//                   }}
//                   className="font-semibold text-[var(--ljka-primary)] underline cursor-pointer"
//                 >
//                   Privacy Policy
//                 </span>
//                 . I have read and agree to the{" "}

//                 <span
//                   onClick={(e) => {
//                     e.preventDefault();

//                     navigate("/terms-conditions", {
//                       state: { from: "/kyc" },
//                     });
//                   }}
//                   className="font-semibold text-[var(--ljka-primary)] underline cursor-pointer"
//                 >
//                   Terms & Conditions
//                 </span>
//                 .
//               </span>
//             </label>

//             {!isUpdateMode && <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-[#78081c]/15 bg-[#78081c]/[0.03] p-4">
//               <input type="checkbox" checked={whatsappConsent} onChange={(e) => setWhatsappConsent(e.target.checked)} className="mt-1" />
//               <span className="text-sm leading-6">I agree to receive WhatsApp communications from LJKA.</span>
//             </label>}

//             {/* SUBMIT */}
//             <div className="border-t border-gray-100 pt-7">
//               <button
//                 disabled={loading}
//                 className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102b45] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {loading ? (
//                   <>
//                     <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                     <span>{isUpdateMode ? "Submitting Update Request" : "Submitting KYC..."}</span>
//                   </>
//                 ) : (
//                   <>
//                     {isUpdateMode ? "Submit Update Request" : "Complete KYC"}
//                     <span className="text-[var(--ljka-gold)]">→</span>
//                   </>
//                 )}
//               </button>

//               <p className="mt-3 text-center text-xs text-[var(--ljka-muted)]">
//                 Please review your information carefully before submitting.
//               </p>
//             </div>
//           </div>
//         </form>
//       </div>

//       <style>{`
//       .ljka-login-label {
//         display: block;
//         margin-bottom: 6px;
//         font-size: 12px;
//         font-weight: 600;
//         color: var(--ljka-primary);
//       }

//       .ljka-login-input {
//         width: 100%;
//         border: 1px solid #d9dde3;
//         border-radius: 9px;
//         background: #fff;
//         padding: 12px 13px;
//         color: #172b3d;
//         outline: none;
//         font-size: 14px;
//         transition: 0.2s;
//       }

//       .ljka-login-input::placeholder {
//         color: #9ca3af;
//       }

//       .ljka-login-input:focus {
//         border-color: var(--ljka-gold);
//         box-shadow: 0 0 0 3px rgba(232, 200, 116, 0.14);
//       }

//       .ljka-login-input:disabled {
//         cursor: not-allowed;
//         background: #f8fafc;
//         opacity: 0.7;
//       }

//       select.ljka-login-input {
//         cursor: pointer;
//       }

//       textarea.ljka-login-input {
//         min-height: 90px;
//       }
//     `}</style>
//     </div>
//   );
// };

// export default KYC;