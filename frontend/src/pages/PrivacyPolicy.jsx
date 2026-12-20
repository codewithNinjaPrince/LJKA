import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

import {
  FaArrowLeft,
  FaCheckCircle,
  FaDatabase,
  FaEnvelope,
  FaEye,
  FaLock,
  FaShieldAlt,
  FaUserShield,
} from "react-icons/fa";

/* =============================================================
   LANGUAGE CONTENT
============================================================= */

const privacyContent = {
  en: {
    label: "Your Privacy Matters",
    heading: "Privacy Policy",

    description:
      "This Privacy Policy explains how Lakhdatar Jeevan Kalyan Association (LJKA) collects, uses, protects and manages personal information provided through its website, account registration, membership and KYC processes.",

    motto: "Service is the Highest Duty",

    backRegistration: "Back to Registration",
    backKyc: "Back to KYC",
    backHome: "Back to Home",

    introduction: {
      title: "Our Commitment to Privacy",
      paragraphs: [
        "LJKA respects the privacy of its members, visitors and users. We understand that information provided during registration, membership and KYC processes may be personal or sensitive. LJKA is committed to handling such information responsibly and using it only for legitimate membership, verification, administrative, support and association-related purposes.",

        "By using the LJKA website or submitting information through its forms, you acknowledge the practices described in this Privacy Policy. Where consent or another lawful basis is required for processing personal information, LJKA will process such information accordingly.",
      ],
    },

    cards: [
      {
        title: "Information We Collect",
        paragraphs: [
          "Depending on the services and processes you use, LJKA may collect personal information that you provide during account registration, membership, KYC, verification, support or other association-related activities.",

          "This may include your full name, email address, mobile number, father's or husband's name where required, date of birth, gender, residential address, state, district, tehsil, town/village and PIN code.",

          "We may also collect employment status, occupation, referral information, membership or member ID information, KYC status, verification information and other information necessary for legitimate association-related purposes.",

          "Where required for identity or KYC purposes, LJKA may request Aadhaar details or supporting identity documents. Such information will be handled as confidential personal information and will not be intentionally displayed publicly.",

          "If you provide nominee information, we may collect the nominee's name, mobile number, Aadhaar number and relationship with you for membership, support, claim or related administrative purposes.",
        ],
      },

      {
        title: "How We Use Information",
        paragraphs: [
          "Information may be used to create and manage your LJKA account, process membership registration, verify your email or mobile number, complete KYC requirements and maintain accurate membership records.",

          "We may also use information to communicate with members, provide account-related notifications, respond to support requests, administer membership activities and process legitimate support or claim-related requests in accordance with applicable LJKA rules.",

          "Information may also be used to prevent fraud, duplicate accounts, misuse of services, unauthorized access and other activities that may compromise the security or integrity of LJKA systems.",

          "Where necessary, information may be used to comply with applicable legal requirements, resolve disputes, establish or protect legal rights, and protect LJKA, its members and other persons.",
        ],
      },

      {
        title: "KYC & Verification",
        paragraphs: [
          "Certain LJKA membership or support processes may require identity and KYC verification. Information submitted for these purposes may be reviewed by authorized LJKA personnel or authorized service providers where necessary for the relevant process.",

          "KYC information may include identity information, Aadhaar details or supporting documents, date of birth, gender, address and other information reasonably required for verification.",

          "Aadhaar or other identity information will be treated as confidential and will not be intentionally published as part of a public member profile or directory.",

          "LJKA may use verification information to confirm identity, prevent duplicate or fraudulent membership, process legitimate association requests and maintain appropriate membership records.",

          "Members are responsible for providing accurate and genuine information. False, misleading, altered or fraudulent information may result in rejection of registration, suspension of relevant services or other action in accordance with applicable LJKA rules and requirements.",
        ],
      },

      {
        title: "Protection of Information",
        paragraphs: [
          "LJKA takes reasonable technical and organizational measures to protect personal information submitted through its website and associated systems against unauthorized access, misuse, alteration, loss or disclosure.",

          "Access to personal and KYC information should be limited to persons or systems that require such information for legitimate membership, verification, administration, support, security or other authorized purposes.",

          "Account passwords are intended to be protected through secure password handling and should not be publicly displayed or shared with LJKA personnel or other members.",

          "No internet-based system can be guaranteed to be completely secure. Members should also take reasonable care of their passwords, OTPs, devices and account credentials.",
        ],
      },

      {
        title: "Information Sharing",
        paragraphs: [
          "LJKA does not intend to sell or commercially trade members' personal information.",

          "Personal information may be accessed by authorized LJKA personnel when reasonably necessary for membership administration, KYC verification, support, claims, communication, security or other legitimate association activities.",

          "Where necessary to operate services, LJKA may use trusted technology, hosting, communication, verification or other service providers. Such providers should receive only the information reasonably necessary for the service they provide and should be subject to appropriate confidentiality and security obligations.",

          "Information may also be disclosed where required by law, legal process, government authority, protection of rights, prevention of fraud or protection of the safety and security of LJKA and its members.",
        ],
      },

      {
        title: "Public Member Information",
        paragraphs: [
          "LJKA may, where appropriate and permitted, display limited non-sensitive membership information publicly for transparency, community or membership-related purposes.",

          "Publicly displayed information should be limited to information specifically intended for public display, such as a member's name, membership ID or other non-sensitive membership information where applicable.",

          "LJKA will not intentionally display Aadhaar numbers, passwords, OTPs, complete identity documents, nominee contact details, complete residential addresses, or other confidential KYC information as public member information.",

          "Members should also avoid voluntarily posting confidential personal information in public areas of the website.",
        ],
      },

      {
        title: "Cookies & Website Usage",
        paragraphs: [
          "The website may use basic technical mechanisms, including cookies, browser storage or similar technologies, where necessary for website functionality, security, authentication, remembering temporary form information or improving the user experience.",

          "Temporary information stored in the browser may help users continue an incomplete registration or form process after navigating between pages or refreshing the website.",

          "Such temporary browser information is different from the personal information maintained in LJKA's account or membership systems. Users should avoid using shared or public devices when entering confidential information.",
        ],
      },

      {
        title: "Your Responsibility",
        paragraphs: [
          "Users are responsible for ensuring that information submitted through the website is accurate, complete and up to date, particularly information used for registration, KYC, membership or nominee purposes.",

          "Users should keep their passwords, OTPs and account credentials confidential and should not share them with other persons.",

          "If you provide information relating to another person, including a nominee, you should provide accurate information and, where appropriate, inform that person that their information has been provided to LJKA.",

          "If you believe your account or personal information has been compromised, please contact LJKA as soon as reasonably possible.",
        ],
      },
    ],

    nominee: {
      title: "Nominee Information",
      paragraphs: [
        "Where a member provides nominee information, LJKA may collect the nominee's name, mobile number, Aadhaar number and relationship with the member. This information may be used for membership administration, support, claim processing, communication or other legitimate association-related purposes.",

        "Nominee information will be treated as personal information and should not be displayed publicly. Members should take reasonable care to provide accurate nominee information and inform the nominee where appropriate.",
      ],
    },

    aadhaar: {
      title: "Aadhaar & Sensitive Personal Information",
      paragraphs: [
        "Where Aadhaar information or other identity information is requested for KYC or verification, LJKA will use it only for legitimate identity, membership, verification or related purposes for which it was collected.",

        "Aadhaar information, identity documents and other sensitive KYC information should be accessible only to authorized persons or systems that require it for the relevant process. Such information should not be intentionally displayed in public member profiles, public directories or publicly accessible areas of the website.",

        "LJKA will handle such information in accordance with applicable privacy, data-protection and identity-verification requirements. Where a specific verification service or authentication process is used, additional requirements may apply to that process.",
      ],
    },

    retention: {
      title: "Retention of Information",
      paragraphs: [
        "LJKA may retain personal information for as long as reasonably necessary to provide and manage membership, complete verification and KYC processes, maintain appropriate membership and administrative records, process support or claim-related matters, resolve disputes, prevent fraud, meet applicable requirements or protect the interests of LJKA and its members.",

        "Different categories of information may need to be retained for different periods depending on their purpose and any applicable legal, regulatory, administrative or operational requirements.",

        "When personal information is no longer reasonably required for its legitimate purpose, LJKA may delete, anonymize or otherwise dispose of it in accordance with its applicable retention and security practices, subject to information that must be retained for legitimate legal or administrative purposes.",
      ],
    },

    requests: {
      title: "Privacy Requests & Your Information",
      paragraphs: [
        "Depending on applicable law and the circumstances of the request, members may contact LJKA regarding their personal information, including questions about the information held about them, correction of inaccurate information, or other privacy-related requests.",

        "LJKA may need to verify the identity of the person making a request before providing access to, correcting, changing or deleting personal information. Some information may need to be retained where required for legitimate legal, security, administrative or dispute-resolution purposes.",

        "To raise a privacy-related request or concern, please use the contact details provided by LJKA on its official website or contact the association using the details provided below.",
      ],
    },

    thirdParty: {
      title: "Third-Party Services & External Links",
      paragraphs: [
        "LJKA may use third-party technology or service providers where reasonably necessary to operate the website, provide communication or verification services, maintain infrastructure, improve security or provide other legitimate services.",

        "Where third-party providers process personal information on behalf of LJKA, LJKA should take reasonable steps to ensure that such processing is limited to the relevant purpose and subject to appropriate confidentiality and security requirements.",

        "The LJKA website may also contain links to external websites or services. These third-party websites operate under their own privacy policies and practices. LJKA is not responsible for the privacy practices, security or content of external websites.",
      ],
    },

    changes: {
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "LJKA may update this Privacy Policy from time to time to reflect changes in its services, website, membership processes, information practices or applicable requirements.",

        "Any updated version will be published on this page. Where appropriate, LJKA may provide additional notice for material changes in accordance with its applicable practices and requirements.",
      ],
    },

    contact: {
      label: "Privacy Questions?",
      title: "Need more information?",
      description:
        "If you have a question about how your personal information is collected, used, stored or handled by LJKA, please get in touch with the association.",
      button: "Contact LJKA",
    },

    terms: "Terms & Conditions",
  },

  /* ===========================================================
     HINDI TRANSLATIONS
  =========================================================== */

  hi: {
    label: "आपकी गोपनीयता महत्वपूर्ण है",
    heading: "गोपनीयता नीति",

    description:
      "यह गोपनीयता नीति बताती है कि लखदातार जीवन कल्याण एसोसिएशन (LJKA) अपनी वेबसाइट, खाता पंजीकरण, सदस्यता और KYC प्रक्रियाओं के माध्यम से प्राप्त व्यक्तिगत जानकारी को कैसे एकत्रित, उपयोग, सुरक्षित और प्रबंधित करता है।",

    motto: "सेवा ही सर्वोच्च कर्तव्य है",

    backRegistration: "पंजीकरण पर वापस जाएं",
    backKyc: "KYC पर वापस जाएं",
    backHome: "होम पेज पर वापस जाएं",

    introduction: {
      title: "गोपनीयता के प्रति हमारी प्रतिबद्धता",
      paragraphs: [
        "LJKA अपने सदस्यों, आगंतुकों और उपयोगकर्ताओं की गोपनीयता का सम्मान करता है। हम समझते हैं कि पंजीकरण, सदस्यता और KYC प्रक्रियाओं के दौरान प्रदान की गई जानकारी व्यक्तिगत या संवेदनशील हो सकती है। LJKA ऐसी जानकारी को जिम्मेदारी से संभालने और केवल वैध सदस्यता, सत्यापन, प्रशासन, सहायता तथा संस्था से संबंधित उद्देश्यों के लिए उपयोग करने के लिए प्रतिबद्ध है।",

        "LJKA की वेबसाइट का उपयोग करके या इसके फॉर्म के माध्यम से जानकारी जमा करके, आप इस गोपनीयता नीति में वर्णित प्रक्रियाओं को स्वीकार करते हैं। जहां व्यक्तिगत जानकारी के प्रसंस्करण के लिए सहमति या किसी अन्य वैध आधार की आवश्यकता होगी, वहां LJKA उसी के अनुसार जानकारी का प्रसंस्करण करेगा।",
      ],
    },

    cards: [
      {
        title: "हम कौन-सी जानकारी एकत्रित करते हैं",
        paragraphs: [
          "आपके द्वारा उपयोग की जाने वाली सेवाओं और प्रक्रियाओं के आधार पर, LJKA खाता पंजीकरण, सदस्यता, KYC, सत्यापन, सहायता या संस्था से संबंधित अन्य गतिविधियों के दौरान आपके द्वारा प्रदान की गई व्यक्तिगत जानकारी एकत्रित कर सकता है।",

          "इसमें आपका पूरा नाम, ईमेल पता, मोबाइल नंबर, आवश्यक होने पर पिता या पति का नाम, जन्मतिथि, लिंग, आवासीय पता, राज्य, जिला, तहसील, शहर/गांव और पिन कोड शामिल हो सकते हैं।",

          "हम रोजगार की स्थिति, व्यवसाय, रेफरल संबंधी जानकारी, सदस्यता या सदस्य आईडी की जानकारी, KYC की स्थिति, सत्यापन संबंधी जानकारी और संस्था के वैध उद्देश्यों के लिए आवश्यक अन्य जानकारी भी एकत्रित कर सकते हैं।",

          "जहां पहचान या KYC के लिए आवश्यक हो, LJKA आधार विवरण या सहायक पहचान दस्तावेज मांग सकता है। ऐसी जानकारी को गोपनीय व्यक्तिगत जानकारी के रूप में संभाला जाएगा और जानबूझकर सार्वजनिक नहीं किया जाएगा।",

          "यदि आप नामांकित व्यक्ति (नॉमिनी) की जानकारी प्रदान करते हैं, तो हम सदस्यता, सहायता, दावा या संबंधित प्रशासनिक उद्देश्यों के लिए उनका नाम, मोबाइल नंबर, आधार नंबर और आपके साथ उनका संबंध एकत्रित कर सकते हैं।",
        ],
      },

      {
        title: "हम जानकारी का उपयोग कैसे करते हैं",
        paragraphs: [
          "जानकारी का उपयोग आपका LJKA खाता बनाने और प्रबंधित करने, सदस्यता पंजीकरण की प्रक्रिया पूरी करने, आपके ईमेल या मोबाइल नंबर का सत्यापन करने, KYC की आवश्यकताओं को पूरा करने और सही सदस्यता रिकॉर्ड बनाए रखने के लिए किया जा सकता है।",

          "हम जानकारी का उपयोग सदस्यों से संवाद करने, खाता संबंधी सूचनाएं प्रदान करने, सहायता अनुरोधों का उत्तर देने, सदस्यता गतिविधियों का संचालन करने और LJKA के लागू नियमों के अनुसार वैध सहायता या दावे संबंधी अनुरोधों को संसाधित करने के लिए भी कर सकते हैं।",

          "जानकारी का उपयोग धोखाधड़ी, एक से अधिक खाते बनाने, सेवाओं के दुरुपयोग, अनधिकृत पहुंच और LJKA की प्रणालियों की सुरक्षा या विश्वसनीयता को प्रभावित करने वाली अन्य गतिविधियों को रोकने के लिए भी किया जा सकता है।",

          "जहां आवश्यक हो, जानकारी का उपयोग लागू कानूनी आवश्यकताओं का पालन करने, विवादों का समाधान करने, कानूनी अधिकार स्थापित या सुरक्षित करने तथा LJKA, उसके सदस्यों और अन्य व्यक्तियों की सुरक्षा के लिए किया जा सकता है।",
        ],
      },

      {
        title: "KYC एवं सत्यापन",
        paragraphs: [
          "LJKA की कुछ सदस्यता या सहायता प्रक्रियाओं के लिए पहचान और KYC सत्यापन आवश्यक हो सकता है। इन उद्देश्यों के लिए प्रस्तुत जानकारी की समीक्षा अधिकृत LJKA कर्मचारी या अधिकृत सेवा प्रदाता संबंधित प्रक्रिया की आवश्यकता के अनुसार कर सकते हैं।",

          "KYC जानकारी में पहचान संबंधी जानकारी, आधार विवरण या सहायक दस्तावेज, जन्मतिथि, लिंग, पता और सत्यापन के लिए उचित रूप से आवश्यक अन्य जानकारी शामिल हो सकती है।",

          "आधार या अन्य पहचान संबंधी जानकारी को गोपनीय रखा जाएगा और इसे किसी सार्वजनिक सदस्य प्रोफाइल या निर्देशिका में जानबूझकर प्रकाशित नहीं किया जाएगा।",

          "LJKA सत्यापन संबंधी जानकारी का उपयोग पहचान की पुष्टि करने, एक से अधिक या धोखाधड़ीपूर्ण सदस्यता को रोकने, संस्था के वैध अनुरोधों को संसाधित करने और उचित सदस्यता रिकॉर्ड बनाए रखने के लिए कर सकता है।",

          "सही और वास्तविक जानकारी प्रदान करने की जिम्मेदारी सदस्यों की है। गलत, भ्रामक, परिवर्तित या धोखाधड़ीपूर्ण जानकारी देने पर LJKA के लागू नियमों और आवश्यकताओं के अनुसार पंजीकरण अस्वीकार किया जा सकता है, संबंधित सेवाएं निलंबित की जा सकती हैं या अन्य कार्रवाई की जा सकती है।",
        ],
      },

      {
        title: "जानकारी की सुरक्षा",
        paragraphs: [
          "LJKA अपनी वेबसाइट और संबंधित प्रणालियों के माध्यम से प्रस्तुत व्यक्तिगत जानकारी को अनधिकृत पहुंच, दुरुपयोग, परिवर्तन, हानि या खुलासे से बचाने के लिए उचित तकनीकी और संगठनात्मक उपाय करता है।",

          "व्यक्तिगत और KYC जानकारी तक पहुंच केवल उन व्यक्तियों या प्रणालियों तक सीमित होनी चाहिए, जिन्हें वैध सदस्यता, सत्यापन, प्रशासन, सहायता, सुरक्षा या अन्य अधिकृत उद्देश्यों के लिए इसकी आवश्यकता है।",

          "खाते के पासवर्ड को सुरक्षित तरीके से संभालने का प्रावधान है। इन्हें सार्वजनिक रूप से प्रदर्शित नहीं किया जाना चाहिए और न ही LJKA के कर्मचारियों या अन्य सदस्यों के साथ साझा किया जाना चाहिए।",

          "किसी भी इंटरनेट आधारित प्रणाली की पूर्ण सुरक्षा की गारंटी नहीं दी जा सकती। सदस्यों को भी अपने पासवर्ड, OTP, उपकरणों और खाता संबंधी गोपनीय जानकारी की सुरक्षा का उचित ध्यान रखना चाहिए।",
        ],
      },

      {
        title: "जानकारी साझा करना",
        paragraphs: [
          "LJKA का सदस्यों की व्यक्तिगत जानकारी बेचने या उसका व्यावसायिक व्यापार करने का कोई इरादा नहीं है।",

          "सदस्यता प्रशासन, KYC सत्यापन, सहायता, दावों, संचार, सुरक्षा या संस्था की अन्य वैध गतिविधियों के लिए उचित रूप से आवश्यक होने पर अधिकृत LJKA कर्मचारी व्यक्तिगत जानकारी तक पहुंच सकते हैं।",

          "सेवाओं के संचालन के लिए आवश्यक होने पर LJKA विश्वसनीय तकनीकी, होस्टिंग, संचार, सत्यापन या अन्य सेवा प्रदाताओं का उपयोग कर सकता है। ऐसे सेवा प्रदाताओं को केवल उतनी ही जानकारी मिलनी चाहिए जितनी उनकी सेवा के लिए आवश्यक है। उन्हें उचित गोपनीयता और सुरक्षा दायित्वों का पालन करना चाहिए।",

          "कानून, कानूनी प्रक्रिया, सरकारी प्राधिकरण के निर्देश, अधिकारों की रक्षा, धोखाधड़ी की रोकथाम या LJKA और उसके सदस्यों की सुरक्षा के लिए आवश्यक होने पर जानकारी का खुलासा भी किया जा सकता है।",
        ],
      },

      {
        title: "सदस्यों की सार्वजनिक जानकारी",
        paragraphs: [
          "जहां उचित और अनुमत हो, LJKA पारदर्शिता, सामुदायिक या सदस्यता संबंधी उद्देश्यों के लिए सीमित गैर-संवेदनशील सदस्यता जानकारी सार्वजनिक रूप से प्रदर्शित कर सकता है।",

          "सार्वजनिक रूप से प्रदर्शित जानकारी केवल उस जानकारी तक सीमित होनी चाहिए जिसे विशेष रूप से सार्वजनिक करने के लिए निर्धारित किया गया है, जैसे सदस्य का नाम, सदस्यता आईडी या अन्य गैर-संवेदनशील सदस्यता जानकारी।",

          "LJKA आधार नंबर, पासवर्ड, OTP, पूर्ण पहचान दस्तावेज, नॉमिनी की संपर्क जानकारी, पूरा आवासीय पता या अन्य गोपनीय KYC जानकारी को सार्वजनिक सदस्य जानकारी के रूप में जानबूझकर प्रदर्शित नहीं करेगा।",

          "सदस्यों को भी वेबसाइट के सार्वजनिक क्षेत्रों में स्वेच्छा से गोपनीय व्यक्तिगत जानकारी साझा करने से बचना चाहिए।",
        ],
      },

      {
        title: "कुकीज़ एवं वेबसाइट का उपयोग",
        paragraphs: [
          "वेबसाइट की कार्यक्षमता, सुरक्षा, प्रमाणीकरण, अस्थायी फॉर्म जानकारी को याद रखने या उपयोगकर्ता अनुभव को बेहतर बनाने के लिए वेबसाइट आवश्यकतानुसार कुकीज़, ब्राउज़र स्टोरेज या समान तकनीकों का उपयोग कर सकती है।",

          "ब्राउज़र में संग्रहीत अस्थायी जानकारी उपयोगकर्ताओं को अलग-अलग पेजों पर जाने या वेबसाइट को रिफ्रेश करने के बाद अधूरे पंजीकरण या फॉर्म की प्रक्रिया जारी रखने में सहायता कर सकती है।",

          "ब्राउज़र में संग्रहीत ऐसी अस्थायी जानकारी, LJKA की खाता या सदस्यता प्रणालियों में रखी गई व्यक्तिगत जानकारी से अलग होती है। गोपनीय जानकारी दर्ज करते समय उपयोगकर्ताओं को साझा या सार्वजनिक उपकरणों का उपयोग करने से बचना चाहिए।",
        ],
      },

      {
        title: "आपकी जिम्मेदारी",
        paragraphs: [
          "वेबसाइट के माध्यम से प्रस्तुत की गई जानकारी को सही, पूर्ण और अद्यतन रखना उपयोगकर्ताओं की जिम्मेदारी है, विशेष रूप से पंजीकरण, KYC, सदस्यता या नॉमिनी से संबंधित जानकारी।",

          "उपयोगकर्ताओं को अपने पासवर्ड, OTP और खाता संबंधी गोपनीय जानकारी को सुरक्षित रखना चाहिए तथा इसे अन्य व्यक्तियों के साथ साझा नहीं करना चाहिए।",

          "यदि आप किसी अन्य व्यक्ति, जिसमें नॉमिनी भी शामिल है, से संबंधित जानकारी प्रदान करते हैं, तो आपको सही जानकारी प्रदान करनी चाहिए और जहां उचित हो, उस व्यक्ति को सूचित करना चाहिए कि उसकी जानकारी LJKA को दी गई है।",

          "यदि आपको लगता है कि आपके खाते या व्यक्तिगत जानकारी की सुरक्षा प्रभावित हुई है, तो कृपया यथाशीघ्र LJKA से संपर्क करें।",
        ],
      },
    ],

    nominee: {
      title: "नॉमिनी की जानकारी",
      paragraphs: [
        "जब कोई सदस्य नॉमिनी की जानकारी प्रदान करता है, तो LJKA नॉमिनी का नाम, मोबाइल नंबर, आधार नंबर और सदस्य के साथ उसका संबंध एकत्रित कर सकता है। इस जानकारी का उपयोग सदस्यता प्रशासन, सहायता, दावा प्रक्रिया, संचार या संस्था के अन्य वैध उद्देश्यों के लिए किया जा सकता है।",

        "नॉमिनी की जानकारी को व्यक्तिगत जानकारी के रूप में सुरक्षित रखा जाएगा और इसे सार्वजनिक रूप से प्रदर्शित नहीं किया जाना चाहिए। सदस्यों को सही नॉमिनी जानकारी प्रदान करने और जहां उचित हो, नॉमिनी को सूचित करने का ध्यान रखना चाहिए।",
      ],
    },

    aadhaar: {
      title: "आधार एवं संवेदनशील व्यक्तिगत जानकारी",
      paragraphs: [
        "जहां KYC या सत्यापन के लिए आधार संबंधी जानकारी या अन्य पहचान संबंधी जानकारी मांगी जाती है, वहां LJKA उसका उपयोग केवल उन वैध पहचान, सदस्यता, सत्यापन या संबंधित उद्देश्यों के लिए करेगा, जिनके लिए उसे एकत्रित किया गया था।",

        "आधार की जानकारी, पहचान दस्तावेज और अन्य संवेदनशील KYC जानकारी तक पहुंच केवल उन अधिकृत व्यक्तियों या प्रणालियों को होनी चाहिए, जिन्हें संबंधित प्रक्रिया के लिए इसकी आवश्यकता है। ऐसी जानकारी को सार्वजनिक सदस्य प्रोफाइल, सार्वजनिक निर्देशिकाओं या वेबसाइट के सार्वजनिक रूप से उपलब्ध क्षेत्रों में जानबूझकर प्रदर्शित नहीं किया जाना चाहिए।",

        "LJKA ऐसी जानकारी को लागू गोपनीयता, डेटा सुरक्षा और पहचान सत्यापन संबंधी आवश्यकताओं के अनुसार संभालेगा। जहां किसी विशेष सत्यापन सेवा या प्रमाणीकरण प्रक्रिया का उपयोग किया जाता है, वहां उस प्रक्रिया के लिए अतिरिक्त आवश्यकताएं लागू हो सकती हैं।",
      ],
    },

    retention: {
      title: "जानकारी को संग्रहीत रखने की अवधि",
      paragraphs: [
        "LJKA व्यक्तिगत जानकारी को तब तक संग्रहीत रख सकता है, जब तक सदस्यता प्रदान करने और प्रबंधित करने, सत्यापन एवं KYC प्रक्रियाएं पूरी करने, उचित सदस्यता और प्रशासनिक रिकॉर्ड बनाए रखने, सहायता या दावा संबंधी मामलों को संसाधित करने, विवादों का समाधान करने, धोखाधड़ी रोकने, लागू आवश्यकताओं का पालन करने या LJKA और उसके सदस्यों के हितों की रक्षा करने के लिए उचित रूप से आवश्यक हो।",

        "जानकारी की विभिन्न श्रेणियों को उनके उद्देश्य और लागू कानूनी, नियामक, प्रशासनिक या संचालन संबंधी आवश्यकताओं के आधार पर अलग-अलग अवधि तक संग्रहीत रखने की आवश्यकता हो सकती है।",

        "जब व्यक्तिगत जानकारी अपने वैध उद्देश्य के लिए उचित रूप से आवश्यक नहीं रह जाती है, तब LJKA अपनी लागू डेटा प्रतिधारण और सुरक्षा प्रक्रियाओं के अनुसार उसे हटा सकता है, उसकी पहचान संबंधी विवरण समाप्त कर सकता है या अन्य उचित तरीके से निपटा सकता है। हालांकि, वैध कानूनी या प्रशासनिक उद्देश्यों के लिए आवश्यक जानकारी को संग्रहीत रखा जा सकता है।",
      ],
    },

    requests: {
      title: "गोपनीयता संबंधी अनुरोध एवं आपकी जानकारी",
      paragraphs: [
        "लागू कानून और अनुरोध की परिस्थितियों के आधार पर, सदस्य अपनी व्यक्तिगत जानकारी के संबंध में LJKA से संपर्क कर सकते हैं। इसमें उनके बारे में संग्रहीत जानकारी से संबंधित प्रश्न, गलत जानकारी में सुधार या अन्य गोपनीयता संबंधी अनुरोध शामिल हो सकते हैं।",

        "व्यक्तिगत जानकारी तक पहुंच प्रदान करने, उसमें सुधार करने, परिवर्तन करने या उसे हटाने से पहले LJKA को अनुरोध करने वाले व्यक्ति की पहचान सत्यापित करने की आवश्यकता हो सकती है। वैध कानूनी, सुरक्षा, प्रशासनिक या विवाद समाधान संबंधी उद्देश्यों के लिए कुछ जानकारी को संग्रहीत रखना आवश्यक हो सकता है।",

        "गोपनीयता संबंधी अनुरोध या शिकायत के लिए कृपया LJKA की आधिकारिक वेबसाइट पर उपलब्ध संपर्क विवरण का उपयोग करें या नीचे दिए गए विवरण के माध्यम से संस्था से संपर्क करें।",
      ],
    },

    thirdParty: {
      title: "तृतीय-पक्ष सेवाएं एवं बाहरी लिंक",
      paragraphs: [
        "LJKA वेबसाइट के संचालन, संचार या सत्यापन सेवाएं प्रदान करने, तकनीकी बुनियादी ढांचे के रखरखाव, सुरक्षा में सुधार या अन्य वैध सेवाओं के लिए आवश्यकतानुसार तृतीय-पक्ष तकनीकी या सेवा प्रदाताओं का उपयोग कर सकता है।",

        "जहां तृतीय-पक्ष सेवा प्रदाता LJKA की ओर से व्यक्तिगत जानकारी का प्रसंस्करण करते हैं, वहां LJKA को यह सुनिश्चित करने के लिए उचित कदम उठाने चाहिए कि ऐसा प्रसंस्करण संबंधित उद्देश्य तक सीमित रहे और उचित गोपनीयता एवं सुरक्षा आवश्यकताओं के अधीन हो।",

        "LJKA की वेबसाइट पर बाहरी वेबसाइटों या सेवाओं के लिंक भी हो सकते हैं। ये तृतीय-पक्ष वेबसाइटें अपनी स्वयं की गोपनीयता नीतियों और प्रक्रियाओं के अनुसार संचालित होती हैं। बाहरी वेबसाइटों की गोपनीयता प्रक्रियाओं, सुरक्षा या सामग्री के लिए LJKA जिम्मेदार नहीं है।",
      ],
    },

    changes: {
      title: "इस गोपनीयता नीति में परिवर्तन",
      paragraphs: [
        "LJKA अपनी सेवाओं, वेबसाइट, सदस्यता प्रक्रियाओं, जानकारी प्रबंधन प्रक्रियाओं या लागू आवश्यकताओं में होने वाले परिवर्तनों को दर्शाने के लिए समय-समय पर इस गोपनीयता नीति को अद्यतन कर सकता है।",

        "नीति का कोई भी अद्यतन संस्करण इसी पेज पर प्रकाशित किया जाएगा। जहां उचित हो, LJKA अपनी लागू प्रक्रियाओं और आवश्यकताओं के अनुसार महत्वपूर्ण परिवर्तनों के लिए अतिरिक्त सूचना प्रदान कर सकता है।",
      ],
    },

    contact: {
      label: "गोपनीयता संबंधी प्रश्न?",
      title: "अधिक जानकारी चाहिए?",
      description:
        "यदि आपकी व्यक्तिगत जानकारी को LJKA द्वारा एकत्रित करने, उपयोग करने, संग्रहीत करने या संभालने के संबंध में आपका कोई प्रश्न है, तो कृपया संस्था से संपर्क करें।",
      button: "LJKA से संपर्क करें",
    },

    terms: "नियम एवं शर्तें",
  },
};

/* =============================================================
   CARD ICONS
============================================================= */

const cardIcons = [
  FaDatabase,
  FaEye,
  FaCheckCircle,
  FaLock,
  FaShieldAlt,
  FaEye,
  FaDatabase,
  FaUserShield,
];

/* =============================================================
   REUSABLE POLICY SECTION
============================================================= */

const PolicySection = ({
  section,
  icon: Icon,
  highlighted = false,
  className = "",
}) => (
  <div
    className={`rounded-2xl border border-[var(--ljka-border)] p-6 sm:p-8 ${
      highlighted
        ? "bg-[var(--ljka-primary-bg)]"
        : "bg-white shadow-[var(--ljka-shadow-sm)]"
    } ${className}`}
  >
    <div className={Icon ? "flex items-start gap-4" : ""}>
      {Icon && (
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--ljka-primary)] ${
            highlighted
              ? "bg-white shadow-sm"
              : "bg-[var(--ljka-primary-bg)]"
          }`}
        >
          <Icon />
        </div>
      )}

      <div>
        <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
          {section.title}
        </h2>

        {section.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  </div>
);

/* =============================================================
   PRIVACY CARD
============================================================= */

const PrivacyCard = ({ number, title, icon, paragraphs }) => (
  <article className="group relative overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ljka-gold)]/40 hover:shadow-[var(--ljka-shadow-md)] sm:p-7">

    {/* Number */}
    <div className="absolute right-5 top-5 text-4xl font-extrabold text-[var(--ljka-primary)]/[0.045]">
      {number}
    </div>

    {/* Icon */}
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)] transition-colors group-hover:bg-[var(--ljka-gold-light)]">
      {icon}
    </div>

    {/* Title */}
    <h2 className="mt-5 text-lg font-bold text-[var(--ljka-primary)]">
      {title}
    </h2>

    {/* Content */}
    <div className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={index > 0 ? "mt-3" : ""}
        >
          {paragraph}
        </p>
      ))}
    </div>

    <div className="mt-5 h-[2px] w-7 rounded-full bg-[var(--ljka-gold)] transition-all duration-300 group-hover:w-12" />

  </article>
);

/* =============================================================
   MAIN PRIVACY POLICY COMPONENT
============================================================= */

const PrivacyPolicy = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { language } = useLanguage();

  const t = privacyContent[language] || privacyContent.hi;

  const returnPath = location.state?.from;

  const returnLabel =
    returnPath === "/register"
      ? t.backRegistration
      : returnPath === "/kyc"
        ? t.backKyc
        : t.backHome;

  const handleBack = () => {
    if (returnPath) {
      navigate(returnPath);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="min-h-screen bg-[var(--ljka-bg)]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative overflow-hidden border-b border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)]">

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--ljka-gold)]/[0.07] blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[var(--ljka-primary)]/[0.035] blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="max-w-3xl">

            {/* Label */}

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[var(--ljka-gold)]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
                {t.label}
              </span>
            </div>

            {/* Heading */}

            <h1 className="text-3xl font-extrabold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
              {t.description}
            </p>

            {/* Motto */}

            <div className="mt-7 flex items-center gap-3">

              <span className="h-9 w-1 rounded-full bg-[var(--ljka-gold)]" />

              <div>
                <p
                  className="text-lg font-bold text-[var(--ljka-primary)]"
                  style={{
                    fontFamily: "'Noto Serif Devanagari', serif",
                  }}
                >
                  सेवा परमो धर्मः
                </p>

                <p className="text-xs font-medium text-[var(--ljka-muted)]">
                  {t.motto}
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <section className="py-12 sm:py-16 lg:py-20">

        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">

          {/* INTRODUCTION */}

          <PolicySection
            section={t.introduction}
            icon={FaUserShield}
            className="mb-8"
          />

          {/* =====================================================
              PRIVACY CARDS
          ===================================================== */}

          <div className="grid gap-6 lg:grid-cols-2">

            {t.cards.map((card, index) => {
              const Icon = cardIcons[index];

              return (
                <PrivacyCard
                  key={index}
                  number={String(index + 1).padStart(2, "0")}
                  title={card.title}
                  icon={<Icon />}
                  paragraphs={card.paragraphs}
                />
              );
            })}

          </div>

          {/* =====================================================
              NOMINEE INFORMATION
          ===================================================== */}

          <PolicySection
            section={t.nominee}
            icon={FaUserShield}
            highlighted
            className="mt-8"
          />

          {/* =====================================================
              AADHAAR & SENSITIVE INFORMATION
          ===================================================== */}

          <PolicySection
            section={t.aadhaar}
            icon={FaShieldAlt}
            className="mt-6"
          />

          {/* =====================================================
              DATA RETENTION
          ===================================================== */}

          <PolicySection
            section={t.retention}
            icon={FaDatabase}
            highlighted
            className="mt-8"
          />

          {/* =====================================================
              USER RIGHTS & REQUESTS
          ===================================================== */}

          <PolicySection
            section={t.requests}
            className="mt-6"
          />

          {/* =====================================================
              THIRD-PARTY SERVICES
          ===================================================== */}

          <PolicySection
            section={t.thirdParty}
            className="mt-6"
          />

          {/* =====================================================
              POLICY CHANGES
          ===================================================== */}

          <PolicySection
            section={t.changes}
            className="mt-6"
          />

          {/* =====================================================
              CONTACT
          ===================================================== */}

          <div className="mt-8 rounded-2xl bg-[var(--ljka-primary)] p-6 text-white shadow-[var(--ljka-shadow-md)] sm:p-8">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ljka-gold-light)]">
                  {t.contact.label}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {t.contact.title}
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-white/60">
                  {t.contact.description}
                </p>

              </div>

              <a
                href="tel:9569503829"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[var(--ljka-gold)] px-5 py-3 text-sm font-bold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-gold-dark)]"
              >
                <FaEnvelope className="text-xs" />

                {t.contact.button}
              </a>

            </div>

          </div>

          {/* =====================================================
              BOTTOM LINKS
          ===================================================== */}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

            <button
              type="button"
              onClick={handleBack}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-muted)] transition hover:text-[var(--ljka-primary)]"
            >
              <FaArrowLeft className="text-xs transition-transform group-hover:-translate-x-1" />

              {returnLabel}
            </button>

            <Link
              to="/terms-conditions"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold-dark)]"
            >
              {t.terms}

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default PrivacyPolicy;


// import React from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaCheckCircle,
//   FaDatabase,
//   FaEnvelope,
//   FaEye,
//   FaLock,
//   FaShieldAlt,
//   FaUserShield,
// } from "react-icons/fa";

// const PrivacyPolicy = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const returnPath = location.state?.from;

//   const returnLabel =
//     returnPath === "/register"
//       ? "Back to Registration"
//       : returnPath === "/kyc"
//         ? "Back to KYC"
//         : "Back to Home";

//   const handleBack = () => {
//     if (returnPath) {
//       navigate(returnPath);
//     } else {
//       navigate("/");
//     }
//   };
//   return (
//     <main className="min-h-screen bg-[var(--ljka-bg)]">

//       {/* =========================================================
//           HERO
//       ========================================================= */}
//       <section className="relative overflow-hidden border-b border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)]">

//         <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--ljka-gold)]/[0.07] blur-3xl" />

//         <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[var(--ljka-primary)]/[0.035] blur-3xl" />

//         <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

//           <div className="max-w-3xl">

//             {/* Label */}
//             <div className="mb-5 flex items-center gap-3">
//               <span className="h-[2px] w-8 rounded-full bg-[var(--ljka-gold)]" />

//               <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
//                 Your Privacy Matters
//               </span>
//             </div>

//             {/* Heading */}
//             <h1 className="text-3xl font-extrabold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
//               Privacy Policy
//             </h1>

//             <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               This Privacy Policy explains how Lakhdatar Jeevan Kalyan
//               Association (LJKA) collects, uses, protects and manages
//               personal information provided through its website, account
//               registration, membership and KYC processes.
//             </p>

//             {/* Motto */}
//             <div className="mt-7 flex items-center gap-3">

//               <span className="h-9 w-1 rounded-full bg-[var(--ljka-gold)]" />

//               <div>
//                 <p
//                   className="text-lg font-bold text-[var(--ljka-primary)]"
//                   style={{
//                     fontFamily: "'Noto Serif Devanagari', serif",
//                   }}
//                 >
//                   सेवा परमो धर्मः
//                 </p>

//                 <p className="text-xs font-medium text-[var(--ljka-muted)]">
//                   Service is the Highest Duty
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>
//       </section>


//       {/* =========================================================
//           CONTENT
//       ========================================================= */}
//       <section className="py-12 sm:py-16 lg:py-20">

//         <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">


//           {/* =====================================================
//               INTRODUCTION
//           ===================================================== */}
//           <div className="mb-8 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//                 <FaUserShield />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Our Commitment to Privacy
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   LJKA respects the privacy of its members, visitors and
//                   users. We understand that information provided during
//                   registration, membership and KYC processes may be personal
//                   or sensitive. LJKA is committed to handling such information
//                   responsibly and using it only for legitimate membership,
//                   verification, administrative, support and association-related
//                   purposes.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   By using the LJKA website or submitting information through
//                   its forms, you acknowledge the practices described in this
//                   Privacy Policy. Where consent or another lawful basis is
//                   required for processing personal information, LJKA will
//                   process such information accordingly.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               PRIVACY CARDS
//           ===================================================== */}
//           <div className="grid gap-6 lg:grid-cols-2">


//             <PrivacyCard
//               number="01"
//               title="Information We Collect"
//               icon={<FaDatabase />}
//             >

//               <p>
//                 Depending on the services and processes you use, LJKA may
//                 collect personal information that you provide during account
//                 registration, membership, KYC, verification, support or
//                 other association-related activities.
//               </p>

//               <p className="mt-3">
//                 This may include your full name, email address, mobile number,
//                 father's or husband's name where required, date of birth,
//                 gender, residential address, state, district, tehsil,
//                 town/village and PIN code.
//               </p>

//               <p className="mt-3">
//                 We may also collect employment status, occupation, referral
//                 information, membership or member ID information, KYC status,
//                 verification information and other information necessary for
//                 legitimate association-related purposes.
//               </p>

//               <p className="mt-3">
//                 Where required for identity or KYC purposes, LJKA may request
//                 Aadhaar details or supporting identity documents. Such
//                 information will be handled as confidential personal
//                 information and will not be intentionally displayed publicly.
//               </p>

//               <p className="mt-3">
//                 If you provide nominee information, we may collect the
//                 nominee's name, mobile number, Aadhaar number and relationship
//                 with you for membership, support, claim or related
//                 administrative purposes.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="02"
//               title="How We Use Information"
//               icon={<FaEye />}
//             >

//               <p>
//                 Information may be used to create and manage your LJKA
//                 account, process membership registration, verify your email
//                 or mobile number, complete KYC requirements and maintain
//                 accurate membership records.
//               </p>

//               <p className="mt-3">
//                 We may also use information to communicate with members,
//                 provide account-related notifications, respond to support
//                 requests, administer membership activities and process
//                 legitimate support or claim-related requests in accordance
//                 with applicable LJKA rules.
//               </p>

//               <p className="mt-3">
//                 Information may also be used to prevent fraud, duplicate
//                 accounts, misuse of services, unauthorized access and other
//                 activities that may compromise the security or integrity of
//                 LJKA systems.
//               </p>

//               <p className="mt-3">
//                 Where necessary, information may be used to comply with
//                 applicable legal requirements, resolve disputes, establish
//                 or protect legal rights, and protect LJKA, its members and
//                 other persons.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="03"
//               title="KYC & Verification"
//               icon={<FaCheckCircle />}
//             >

//               <p>
//                 Certain LJKA membership or support processes may require
//                 identity and KYC verification. Information submitted for
//                 these purposes may be reviewed by authorized LJKA personnel
//                 or authorized service providers where necessary for the
//                 relevant process.
//               </p>

//               <p className="mt-3">
//                 KYC information may include identity information, Aadhaar
//                 details or supporting documents, date of birth, gender,
//                 address and other information reasonably required for
//                 verification.
//               </p>

//               <p className="mt-3">
//                 Aadhaar or other identity information will be treated as
//                 confidential and will not be intentionally published as part
//                 of a public member profile or directory.
//               </p>

//               <p className="mt-3">
//                 LJKA may use verification information to confirm identity,
//                 prevent duplicate or fraudulent membership, process
//                 legitimate association requests and maintain appropriate
//                 membership records.
//               </p>

//               <p className="mt-3">
//                 Members are responsible for providing accurate and genuine
//                 information. False, misleading, altered or fraudulent
//                 information may result in rejection of registration,
//                 suspension of relevant services or other action in accordance
//                 with applicable LJKA rules and requirements.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="04"
//               title="Protection of Information"
//               icon={<FaLock />}
//             >

//               <p>
//                 LJKA takes reasonable technical and organizational measures
//                 to protect personal information submitted through its website
//                 and associated systems against unauthorized access, misuse,
//                 alteration, loss or disclosure.
//               </p>

//               <p className="mt-3">
//                 Access to personal and KYC information should be limited to
//                 persons or systems that require such information for legitimate
//                 membership, verification, administration, support, security
//                 or other authorized purposes.
//               </p>

//               <p className="mt-3">
//                 Account passwords are intended to be protected through secure
//                 password handling and should not be publicly displayed or
//                 shared with LJKA personnel or other members.
//               </p>

//               <p className="mt-3">
//                 No internet-based system can be guaranteed to be completely
//                 secure. Members should also take reasonable care of their
//                 passwords, OTPs, devices and account credentials.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="05"
//               title="Information Sharing"
//               icon={<FaShieldAlt />}
//             >

//               <p>
//                 LJKA does not intend to sell or commercially trade members'
//                 personal information.
//               </p>

//               <p className="mt-3">
//                 Personal information may be accessed by authorized LJKA
//                 personnel when reasonably necessary for membership
//                 administration, KYC verification, support, claims,
//                 communication, security or other legitimate association
//                 activities.
//               </p>

//               <p className="mt-3">
//                 Where necessary to operate services, LJKA may use trusted
//                 technology, hosting, communication, verification or other
//                 service providers. Such providers should receive only the
//                 information reasonably necessary for the service they provide
//                 and should be subject to appropriate confidentiality and
//                 security obligations.
//               </p>

//               <p className="mt-3">
//                 Information may also be disclosed where required by law,
//                 legal process, government authority, protection of rights,
//                 prevention of fraud or protection of the safety and security
//                 of LJKA and its members.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="06"
//               title="Public Member Information"
//               icon={<FaEye />}
//             >

//               <p>
//                 LJKA may, where appropriate and permitted, display limited
//                 non-sensitive membership information publicly for transparency,
//                 community or membership-related purposes.
//               </p>

//               <p className="mt-3">
//                 Publicly displayed information should be limited to information
//                 specifically intended for public display, such as a member's
//                 name, membership ID or other non-sensitive membership
//                 information where applicable.
//               </p>

//               <p className="mt-3">
//                 LJKA will not intentionally display Aadhaar numbers,
//                 passwords, OTPs, complete identity documents, nominee contact
//                 details, complete residential addresses, or other confidential
//                 KYC information as public member information.
//               </p>

//               <p className="mt-3">
//                 Members should also avoid voluntarily posting confidential
//                 personal information in public areas of the website.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="07"
//               title="Cookies & Website Usage"
//               icon={<FaDatabase />}
//             >

//               <p>
//                 The website may use basic technical mechanisms, including
//                 cookies, browser storage or similar technologies, where
//                 necessary for website functionality, security, authentication,
//                 remembering temporary form information or improving the user
//                 experience.
//               </p>

//               <p className="mt-3">
//                 Temporary information stored in the browser may help users
//                 continue an incomplete registration or form process after
//                 navigating between pages or refreshing the website.
//               </p>

//               <p className="mt-3">
//                 Such temporary browser information is different from the
//                 personal information maintained in LJKA's account or membership
//                 systems. Users should avoid using shared or public devices
//                 when entering confidential information.
//               </p>

//             </PrivacyCard>


//             <PrivacyCard
//               number="08"
//               title="Your Responsibility"
//               icon={<FaUserShield />}
//             >

//               <p>
//                 Users are responsible for ensuring that information submitted
//                 through the website is accurate, complete and up to date,
//                 particularly information used for registration, KYC,
//                 membership or nominee purposes.
//               </p>

//               <p className="mt-3">
//                 Users should keep their passwords, OTPs and account credentials
//                 confidential and should not share them with other persons.
//               </p>

//               <p className="mt-3">
//                 If you provide information relating to another person,
//                 including a nominee, you should provide accurate information
//                 and, where appropriate, inform that person that their
//                 information has been provided to LJKA.
//               </p>

//               <p className="mt-3">
//                 If you believe your account or personal information has been
//                 compromised, please contact LJKA as soon as reasonably
//                 possible.
//               </p>

//             </PrivacyCard>

//           </div>


//           {/* =====================================================
//               NOMINEE INFORMATION
//           ===================================================== */}
//           <div className="mt-8 rounded-2xl border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] p-6 sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
//                 <FaUserShield />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Nominee Information
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Where a member provides nominee information, LJKA may collect
//                   the nominee's name, mobile number, Aadhaar number and
//                   relationship with the member. This information may be used
//                   for membership administration, support, claim processing,
//                   communication or other legitimate association-related
//                   purposes.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Nominee information will be treated as personal information
//                   and should not be displayed publicly. Members should take
//                   reasonable care to provide accurate nominee information and
//                   inform the nominee where appropriate.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               AADHAAR & SENSITIVE INFORMATION
//           ===================================================== */}
//           <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//                 <FaShieldAlt />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Aadhaar & Sensitive Personal Information
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Where Aadhaar information or other identity information is
//                   requested for KYC or verification, LJKA will use it only for
//                   legitimate identity, membership, verification or related
//                   purposes for which it was collected.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Aadhaar information, identity documents and other sensitive
//                   KYC information should be accessible only to authorized
//                   persons or systems that require it for the relevant process.
//                   Such information should not be intentionally displayed in
//                   public member profiles, public directories or publicly
//                   accessible areas of the website.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   LJKA will handle such information in accordance with
//                   applicable privacy, data-protection and identity-verification
//                   requirements. Where a specific verification service or
//                   authentication process is used, additional requirements may
//                   apply to that process.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               DATA RETENTION
//           ===================================================== */}
//           <div className="mt-8 rounded-2xl border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] p-6 sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
//                 <FaDatabase />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Retention of Information
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   LJKA may retain personal information for as long as
//                   reasonably necessary to provide and manage membership,
//                   complete verification and KYC processes, maintain appropriate
//                   membership and administrative records, process support or
//                   claim-related matters, resolve disputes, prevent fraud,
//                   meet applicable requirements or protect the interests of
//                   LJKA and its members.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Different categories of information may need to be retained
//                   for different periods depending on their purpose and any
//                   applicable legal, regulatory, administrative or operational
//                   requirements.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   When personal information is no longer reasonably required
//                   for its legitimate purpose, LJKA may delete, anonymize or
//                   otherwise dispose of it in accordance with its applicable
//                   retention and security practices, subject to information
//                   that must be retained for legitimate legal or administrative
//                   purposes.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               USER RIGHTS & REQUESTS
//           ===================================================== */}
//           <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//               Privacy Requests & Your Information
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               Depending on applicable law and the circumstances of the
//               request, members may contact LJKA regarding their personal
//               information, including questions about the information held
//               about them, correction of inaccurate information, or other
//               privacy-related requests.
//             </p>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               LJKA may need to verify the identity of the person making a
//               request before providing access to, correcting, changing or
//               deleting personal information. Some information may need to be
//               retained where required for legitimate legal, security,
//               administrative or dispute-resolution purposes.
//             </p>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               To raise a privacy-related request or concern, please use the
//               contact details provided by LJKA on its official website or
//               contact the association using the details provided below.
//             </p>

//           </div>


//           {/* =====================================================
//               THIRD PARTY SERVICES
//           ===================================================== */}
//           <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//               Third-Party Services & External Links
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               LJKA may use third-party technology or service providers where
//               reasonably necessary to operate the website, provide
//               communication or verification services, maintain infrastructure,
//               improve security or provide other legitimate services.
//             </p>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               Where third-party providers process personal information on
//               behalf of LJKA, LJKA should take reasonable steps to ensure that
//               such processing is limited to the relevant purpose and subject
//               to appropriate confidentiality and security requirements.
//             </p>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               The LJKA website may also contain links to external websites or
//               services. These third-party websites operate under their own
//               privacy policies and practices. LJKA is not responsible for the
//               privacy practices, security or content of external websites.
//             </p>

//           </div>


//           {/* =====================================================
//               POLICY CHANGES
//           ===================================================== */}
//           <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//               Changes to This Privacy Policy
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               LJKA may update this Privacy Policy from time to time to
//               reflect changes in its services, website, membership processes,
//               information practices or applicable requirements.
//             </p>

//             <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//               Any updated version will be published on this page. Where
//               appropriate, LJKA may provide additional notice for material
//               changes in accordance with its applicable practices and
//               requirements.
//             </p>

//           </div>


//           {/* =====================================================
//               CONTACT
//           ===================================================== */}
//           <div className="mt-8 rounded-2xl bg-[var(--ljka-primary)] p-6 text-white shadow-[var(--ljka-shadow-md)] sm:p-8">

//             <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

//               <div>

//                 <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ljka-gold-light)]">
//                   Privacy Questions?
//                 </p>

//                 <h2 className="mt-2 text-xl font-bold">
//                   Need more information?
//                 </h2>

//                 <p className="mt-2 max-w-xl text-sm leading-6 text-white/60">
//                   If you have a question about how your personal information
//                   is collected, used, stored or handled by LJKA, please get
//                   in touch with the association.
//                 </p>

//               </div>


//               <a
//                 href="tel:9569503829"
//                 className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[var(--ljka-gold)] px-5 py-3 text-sm font-bold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-gold-dark)]"
//               >
//                 <FaEnvelope className="text-xs" />
//                 Contact LJKA
//               </a>

//             </div>

//           </div>


//           {/* =====================================================
//               BOTTOM LINKS
//           ===================================================== */}
//           <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

//             <button
//               type="button"
//               onClick={handleBack}
//               className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-muted)] transition hover:text-[var(--ljka-primary)]"
//             >
//               <FaArrowLeft className="text-xs transition-transform group-hover:-translate-x-1" />

//               {returnLabel}
//             </button>


//             <Link
//               to="/terms-conditions"
//               className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold-dark)]"
//             >
//               Terms & Conditions

//               <span className="transition-transform group-hover:translate-x-1">
//                 →
//               </span>
//             </Link>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// };


// /* =============================================================
//    PRIVACY CARD
// ============================================================= */

// const PrivacyCard = ({ number, title, icon, children }) => (
//   <article className="group relative overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ljka-gold)]/40 hover:shadow-[var(--ljka-shadow-md)] sm:p-7">

//     {/* Number */}
//     <div className="absolute right-5 top-5 text-4xl font-extrabold text-[var(--ljka-primary)]/[0.045]">
//       {number}
//     </div>


//     {/* Icon */}
//     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)] transition-colors group-hover:bg-[var(--ljka-gold-light)]">
//       {icon}
//     </div>


//     <h2 className="mt-5 text-lg font-bold text-[var(--ljka-primary)]">
//       {title}
//     </h2>


//     <div className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//       {children}
//     </div>


//     <div className="mt-5 h-[2px] w-7 rounded-full bg-[var(--ljka-gold)] transition-all duration-300 group-hover:w-12" />

//   </article>
// );


// export default PrivacyPolicy;
