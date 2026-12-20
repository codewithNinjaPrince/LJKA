
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaClipboardCheck,
  FaExclamationTriangle,
  FaFileContract,
  FaGavel,
  FaIdCard,
  FaLock,
  FaShieldAlt,
  FaUserCheck,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

// =============================================================
// ENGLISH & HINDI CONTENT
// =============================================================

const pageContent = {
  en: {
    heroLabel: "Please Read Carefully",
    heading: "Terms & Conditions",
    description:
      "These Terms & Conditions govern your use of the Lakhdatar Jeevan Kalyan Association (LJKA) website, account registration, membership, KYC verification and related association services.",

    mottoMeaning: "Service is the Highest Duty",

    agreementTitle: "Agreement to These Terms",

    agreementText:
      "By accessing or using the LJKA website, creating an account, applying for membership, submitting KYC information or using an LJKA service, you agree to comply with these Terms & Conditions and any applicable LJKA rules, policies and procedures.",

    agreementNote:
      "If you do not agree with these Terms & Conditions, please do not use the relevant LJKA services or submit information through the website.",

    backRegistration: "Back to Registration",
    backKyc: "Back to KYC",
    backHome: "Back to Home",

    importantTitle: "Important Notice",

    importantText:
      "Submission of registration or KYC information does not by itself guarantee membership approval, KYC approval, financial assistance, claim approval or any other benefit. Each request remains subject to the applicable LJKA rules, eligibility conditions, verification and documentation requirements.",

    importantNote:
      "Members should carefully review the Privacy Policy before submitting personal, identity, nominee or KYC information.",

    acceptanceTitle: "By Using LJKA Services",

    acceptanceText:
      "By creating an account, registering as a member, submitting KYC information or otherwise using LJKA services, you confirm that you have read and understood these Terms & Conditions and agree to comply with them, together with the applicable LJKA policies and procedures.",

    privacyPolicy: "Privacy Policy",

    cards: [
      {
        title: "Eligibility & Membership",
        paragraphs: [
          "Membership with LJKA is subject to the eligibility requirements, membership rules and verification procedures applicable to the relevant membership category.",

          "Creating an account or submitting a membership application does not by itself guarantee membership approval, KYC approval, eligibility for any support or access to any particular LJKA benefit.",

          "LJKA may review the information submitted by an applicant and may approve, reject, suspend or otherwise restrict an account where reasonably necessary in accordance with applicable rules, verification requirements or security considerations.",
        ],
      },

      {
        title: "Registration & Account Information",
        paragraphs: [
          "Members must provide accurate, complete and current information during registration and throughout their relationship with LJKA.",

          "Registration information may include your full name, email address and other information required for account creation. Additional information may be required during KYC or membership processing.",

          "Members must not knowingly provide false, misleading, altered, fraudulent or impersonated information.",

          "If information changes, members should update the relevant information through the available LJKA process where applicable.",
        ],
      },

      {
        title: "Email, Mobile & OTP Verification",
        paragraphs: [
          "LJKA may use email addresses and mobile numbers for account verification, authentication, membership communication, security notifications and other legitimate association-related purposes.",

          "Where OTP verification is required, the member must enter the verification code received through the applicable communication channel.",

          "OTPs are intended for the person who requested the verification and should not be shared with another person.",

          "LJKA may require verification to be repeated where a verification has expired, is invalid, or where additional verification is reasonably required for account security.",
        ],
      },

      {
        title: "KYC & Identity Verification",
        paragraphs: [
          "Certain membership or association services may require completion of KYC or identity verification before access to those services is provided.",

          "KYC information may include personal and identity information such as date of birth, gender, residential address, employment information and identity documents or Aadhaar details where required for the relevant verification process.",

          "Members authorize LJKA to review the information submitted for the purpose of carrying out the applicable verification and membership process.",

          "Submission of KYC information does not guarantee successful verification. LJKA may request additional information or documentation where reasonably necessary.",
        ],
      },

      {
        title: "Aadhaar & Identity Documents",
        paragraphs: [
          "Where Aadhaar information or another identity document is requested for KYC or verification, members must provide information that belongs to them and is accurate to the best of their knowledge.",

          "Members must not upload, submit or use another person's identity document or Aadhaar information as their own.",

          "Identity information submitted to LJKA may be reviewed and processed for legitimate identity, membership and verification purposes and will be handled in accordance with the applicable privacy and data-protection requirements.",

          "LJKA does not guarantee approval merely because an identity document or Aadhaar information has been submitted.",
        ],
      },

      {
        title: "Nominee Information",
        paragraphs: [
          "Where a member provides nominee information, the member is responsible for providing accurate nominee details, including the nominee's name, contact information and relationship.",

          "Nominee information may be used for membership administration, support or claim-related processes and other legitimate association purposes.",

          "Providing a person as a nominee does not by itself establish that the person is entitled to any particular payment, benefit or claim. Any such request remains subject to LJKA's applicable verification, eligibility and claim procedures.",
        ],
      },

      {
        title: "Support & Claim Requests",
        paragraphs: [
          "Any support, assistance or claim-related request submitted through LJKA is subject to the applicable membership rules, eligibility conditions, verification requirements and documentation requirements.",

          "A request, application or submission does not automatically create an entitlement to payment, financial assistance or another benefit.",

          "LJKA may require supporting documents and may verify the identity, membership status, nominee information and other relevant facts before deciding a request.",

          "LJKA may reject or delay a request where information is incomplete, inaccurate, inconsistent, unverifiable or otherwise does not satisfy the applicable requirements.",
        ],
      },

      {
        title: "Account Security",
        paragraphs: [
          "Members are responsible for maintaining the confidentiality of their account credentials, passwords and OTPs and for taking reasonable precautions to prevent unauthorized access to their account.",

          "Members should not share passwords, OTPs or authentication credentials with other persons.",

          "If a member believes that an account has been accessed without authorization or that account credentials have been compromised, the member should notify LJKA as soon as reasonably possible.",

          "LJKA may temporarily restrict or suspend access where reasonably necessary to protect an account, member information or the security of its systems.",
        ],
      },

      {
        title: "Member Responsibilities",
        paragraphs: [
          "Members must use the LJKA website and services lawfully and responsibly.",

          "Members must not attempt to gain unauthorized access to LJKA systems, interfere with website functionality, introduce malicious software, misuse another person's account or attempt to circumvent security or verification controls.",

          "Members must not submit fraudulent documents, impersonate another person, create duplicate or deceptive accounts, or knowingly provide misleading information.",

          "Members must not use LJKA services for unlawful, abusive, fraudulent or harmful activities.",
        ],
      },

      {
        title: "Website Availability",
        paragraphs: [
          "LJKA aims to keep its website and services available and functional, but continuous or uninterrupted availability cannot be guaranteed.",

          "The website may occasionally be unavailable due to maintenance, updates, technical problems, security measures, network failures or circumstances outside LJKA's reasonable control.",

          "LJKA may modify, suspend or discontinue any website feature, process or service where reasonably necessary.",
        ],
      },

      {
        title: "Third-Party Services & Links",
        paragraphs: [
          "LJKA may use third-party technology or service providers for functions such as hosting, communication, verification, infrastructure, security or other website-related services.",

          "Third-party services may operate under their own terms, conditions and privacy policies. Where applicable, users should review those terms before using the relevant third-party service.",

          "LJKA may provide links to external websites for convenience. LJKA does not control and is not responsible for the content, availability, security or policies of external websites.",
        ],
      },

      {
        title: "Privacy",
        paragraphs: [
          "LJKA's collection and use of personal information is described in its Privacy Policy, which forms an important part of the overall terms governing use of LJKA's website and services.",

          "Members should review the Privacy Policy before submitting registration, KYC, nominee or other personal information.",

          "By using LJKA services and providing information, members acknowledge that their information may be processed for the purposes described in the applicable Privacy Policy and these Terms & Conditions.",
        ],
      },

      {
        title: "Suspension or Termination",
        paragraphs: [
          "LJKA may suspend, restrict or terminate an account or access to particular services where reasonably necessary due to security concerns, suspected fraud, misuse, violation of these Terms, inaccurate or unverifiable information, or failure to satisfy applicable membership or verification requirements.",

          "Where appropriate, LJKA may provide an opportunity for the member to clarify or correct information before taking further action.",

          "Suspension or termination of access does not automatically remove obligations or rights that arose before the suspension or termination where those obligations or rights continue to apply.",
        ],
      },

      {
        title: "Intellectual Property",
        paragraphs: [
          "Unless otherwise stated, the LJKA website and its content, including logos, branding, graphics, text, design elements, materials and other original content, are owned by or used by LJKA with appropriate rights.",

          "Users must not copy, reproduce, modify, distribute, publish, sell or commercially exploit LJKA content without appropriate authorization, except where permitted by applicable law.",
        ],
      },

      {
        title: "Limitation & No Guarantee",
        paragraphs: [
          "LJKA provides its website and services subject to the applicable membership rules, verification requirements and operational conditions.",

          "Information displayed on the website is intended for general association-related purposes and may be updated or changed.",

          "Membership registration, KYC submission or account creation should not be understood as a guarantee of eligibility, approval, financial assistance, claim settlement or any particular benefit unless LJKA has specifically confirmed the relevant entitlement under its applicable rules.",
        ],
      },

      {
        title: "Changes to These Terms",
        paragraphs: [
          "LJKA may update these Terms & Conditions from time to time to reflect changes in its website, membership processes, services, operational requirements or applicable legal and regulatory requirements.",

          "Updated Terms & Conditions will be published on this page. Continued use of the relevant LJKA services after an update may constitute acceptance of the updated terms to the extent permitted by applicable law.",
        ],
      },

      {
        title: "Applicable Law & Disputes",
        paragraphs: [
          "These Terms & Conditions are intended to govern the use of LJKA website and services subject to applicable laws and regulations.",

          "Any dispute or concern should first be raised with LJKA through its designated contact or grievance process so that the matter may be reviewed and addressed where possible.",

          "Nothing in these Terms is intended to exclude or restrict any rights or remedies that cannot lawfully be excluded or restricted under applicable law.",
        ],
      },

      {
        title: "Contact & Grievances",
        paragraphs: [
          "If you have questions regarding these Terms & Conditions, membership, KYC, account access, support or privacy-related matters, please contact LJKA using the official contact information provided on the website.",

          "When contacting LJKA regarding an account or personal information, you may be asked to provide reasonable information to verify your identity before account-specific information can be disclosed or changed.",
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI CONTENT
  // ===========================================================

  hi: {
    heroLabel: "कृपया ध्यानपूर्वक पढ़ें",
    heading: "नियम एवं शर्तें",
    description:
      "लखदातार जीवन कल्याण एसोसिएशन (LJKA) की वेबसाइट के उपयोग, खाता पंजीकरण, सदस्यता, केवाईसी सत्यापन एवं संबंधित संगठनात्मक सेवाओं पर ये नियम एवं शर्तें लागू होती हैं।",

    mottoMeaning: "सेवा ही सर्वोच्च कर्तव्य है",

    agreementTitle: "इन नियमों से सहमति",

    agreementText:
      "LJKA की वेबसाइट पर आने, उसका उपयोग करने, खाता बनाने, सदस्यता के लिए आवेदन करने, केवाईसी जानकारी जमा करने या LJKA की किसी भी सेवा का उपयोग करने पर आप इन नियमों एवं शर्तों तथा लागू LJKA नियमों, नीतियों और प्रक्रियाओं का पालन करने के लिए सहमत होते हैं।",

    agreementNote:
      "यदि आप इन नियमों एवं शर्तों से सहमत नहीं हैं, तो कृपया संबंधित LJKA सेवाओं का उपयोग न करें और वेबसाइट के माध्यम से कोई जानकारी जमा न करें।",

    backRegistration: "पंजीकरण पर वापस जाएँ",
    backKyc: "केवाईसी पर वापस जाएँ",
    backHome: "मुख्य पृष्ठ पर वापस जाएँ",

    importantTitle: "महत्वपूर्ण सूचना",

    importantText:
      "पंजीकरण या केवाईसी जानकारी जमा करने मात्र से सदस्यता स्वीकृति, केवाईसी स्वीकृति, आर्थिक सहायता, दावा स्वीकृति या किसी अन्य लाभ की गारंटी नहीं मिलती है। प्रत्येक अनुरोध लागू LJKA नियमों, पात्रता शर्तों, सत्यापन एवं दस्तावेज़ संबंधी आवश्यकताओं के अधीन रहेगा।",

    importantNote:
      "सदस्यों को व्यक्तिगत, पहचान, नामांकित व्यक्ति (नॉमिनी) या केवाईसी संबंधी जानकारी जमा करने से पहले गोपनीयता नीति को ध्यानपूर्वक पढ़ना चाहिए।",

    acceptanceTitle: "LJKA सेवाओं का उपयोग करके",

    acceptanceText:
      "खाता बनाकर, सदस्य के रूप में पंजीकरण करके, केवाईसी जानकारी जमा करके या किसी अन्य तरीके से LJKA सेवाओं का उपयोग करके आप पुष्टि करते हैं कि आपने इन नियमों एवं शर्तों को पढ़ और समझ लिया है तथा लागू LJKA नीतियों एवं प्रक्रियाओं के साथ इनका पालन करने के लिए सहमत हैं।",

    privacyPolicy: "गोपनीयता नीति",

    cards: [
      {
        title: "पात्रता एवं सदस्यता",
        paragraphs: [
          "LJKA की सदस्यता संबंधित सदस्यता श्रेणी पर लागू पात्रता आवश्यकताओं, सदस्यता नियमों एवं सत्यापन प्रक्रियाओं के अधीन है।",

          "खाता बनाने या सदस्यता आवेदन जमा करने मात्र से सदस्यता स्वीकृति, केवाईसी स्वीकृति, किसी सहायता की पात्रता या LJKA के किसी विशेष लाभ की गारंटी नहीं मिलती है।",

          "LJKA आवेदक द्वारा जमा की गई जानकारी की समीक्षा कर सकता है तथा लागू नियमों, सत्यापन आवश्यकताओं या सुरक्षा कारणों के अनुसार आवश्यक होने पर किसी खाते को स्वीकृत, अस्वीकृत, निलंबित या प्रतिबंधित कर सकता है।",
        ],
      },

      {
        title: "पंजीकरण एवं खाते की जानकारी",
        paragraphs: [
          "सदस्यों को पंजीकरण के समय और LJKA के साथ अपने पूरे सदस्यता संबंध के दौरान सही, पूर्ण एवं अद्यतन जानकारी प्रदान करनी होगी।",

          "पंजीकरण में आपका पूरा नाम, ईमेल पता तथा खाता बनाने के लिए आवश्यक अन्य जानकारी शामिल हो सकती है। केवाईसी या सदस्यता प्रक्रिया के दौरान अतिरिक्त जानकारी की आवश्यकता हो सकती है।",

          "सदस्यों को जानबूझकर गलत, भ्रामक, परिवर्तित, धोखाधड़ीपूर्ण या किसी अन्य व्यक्ति की पहचान से संबंधित जानकारी प्रदान नहीं करनी चाहिए।",

          "यदि किसी जानकारी में परिवर्तन होता है, तो सदस्यों को जहाँ लागू हो, LJKA की उपलब्ध प्रक्रिया के माध्यम से उसे अद्यतन करना चाहिए।",
        ],
      },

      {
        title: "ईमेल, मोबाइल एवं ओटीपी सत्यापन",
        paragraphs: [
          "LJKA खाता सत्यापन, प्रमाणीकरण, सदस्यता संबंधी संचार, सुरक्षा सूचनाओं एवं अन्य वैध संगठनात्मक उद्देश्यों के लिए ईमेल पते और मोबाइल नंबर का उपयोग कर सकता है।",

          "जहाँ ओटीपी सत्यापन आवश्यक है, वहाँ सदस्य को संबंधित संचार माध्यम से प्राप्त सत्यापन कोड दर्ज करना होगा।",

          "ओटीपी केवल उस व्यक्ति के लिए होता है जिसने सत्यापन का अनुरोध किया है। इसे किसी अन्य व्यक्ति के साथ साझा नहीं करना चाहिए।",

          "यदि सत्यापन की अवधि समाप्त हो गई है, सत्यापन अमान्य है या खाते की सुरक्षा के लिए अतिरिक्त सत्यापन आवश्यक है, तो LJKA दोबारा सत्यापन करने का अनुरोध कर सकता है।",
        ],
      },

      {
        title: "केवाईसी एवं पहचान सत्यापन",
        paragraphs: [
          "कुछ सदस्यता या संगठनात्मक सेवाओं का लाभ प्राप्त करने से पहले केवाईसी अथवा पहचान सत्यापन पूरा करना आवश्यक हो सकता है।",

          "केवाईसी जानकारी में जन्म तिथि, लिंग, निवास का पता, रोजगार संबंधी जानकारी तथा संबंधित सत्यापन प्रक्रिया के लिए आवश्यक पहचान दस्तावेज़ या आधार विवरण शामिल हो सकते हैं।",

          "सदस्य संबंधित सत्यापन एवं सदस्यता प्रक्रिया को पूरा करने के उद्देश्य से जमा की गई जानकारी की समीक्षा करने के लिए LJKA को अधिकृत करते हैं।",

          "केवाईसी जानकारी जमा करने से सफल सत्यापन की गारंटी नहीं मिलती है। उचित आवश्यकता होने पर LJKA अतिरिक्त जानकारी या दस्तावेज़ माँग सकता है।",
        ],
      },

      {
        title: "आधार एवं पहचान दस्तावेज़",
        paragraphs: [
          "जब केवाईसी या सत्यापन के लिए आधार की जानकारी अथवा किसी अन्य पहचान दस्तावेज़ की माँग की जाती है, तो सदस्यों को अपनी ही जानकारी प्रदान करनी होगी, जो उनकी सर्वोत्तम जानकारी के अनुसार सही हो।",

          "सदस्यों को किसी अन्य व्यक्ति का पहचान दस्तावेज़ या आधार विवरण अपना बताकर अपलोड, जमा या उपयोग नहीं करना चाहिए।",

          "LJKA को प्रदान की गई पहचान संबंधी जानकारी की समीक्षा एवं प्रक्रिया वैध पहचान, सदस्यता और सत्यापन उद्देश्यों के लिए की जा सकती है। इसे लागू गोपनीयता एवं डेटा संरक्षण आवश्यकताओं के अनुसार संभाला जाएगा।",

          "केवल पहचान दस्तावेज़ या आधार विवरण जमा करने के आधार पर LJKA स्वीकृति की गारंटी नहीं देता है।",
        ],
      },

      {
        title: "नॉमिनी की जानकारी",
        paragraphs: [
          "जब कोई सदस्य नॉमिनी की जानकारी प्रदान करता है, तो नॉमिनी का नाम, संपर्क विवरण एवं संबंध सहित सभी विवरण सही प्रदान करने की जिम्मेदारी उस सदस्य की होगी।",

          "नॉमिनी की जानकारी का उपयोग सदस्यता प्रबंधन, सहायता या दावा संबंधी प्रक्रियाओं एवं अन्य वैध संगठनात्मक उद्देश्यों के लिए किया जा सकता है।",

          "किसी व्यक्ति को नॉमिनी बनाने मात्र से वह किसी विशेष भुगतान, लाभ या दावे का स्वतः अधिकारी नहीं बन जाता है। ऐसा प्रत्येक अनुरोध LJKA की लागू सत्यापन, पात्रता एवं दावा प्रक्रियाओं के अधीन रहेगा।",
        ],
      },

      {
        title: "सहायता एवं दावा अनुरोध",
        paragraphs: [
          "LJKA के माध्यम से प्रस्तुत कोई भी सहायता, सहयोग या दावा संबंधी अनुरोध लागू सदस्यता नियमों, पात्रता शर्तों, सत्यापन एवं दस्तावेज़ संबंधी आवश्यकताओं के अधीन होगा।",

          "कोई अनुरोध, आवेदन या जानकारी जमा करने से भुगतान, आर्थिक सहायता या किसी अन्य लाभ का स्वतः अधिकार प्राप्त नहीं होता है।",

          "किसी अनुरोध पर निर्णय लेने से पहले LJKA सहायक दस्तावेज़ माँग सकता है तथा पहचान, सदस्यता की स्थिति, नॉमिनी की जानकारी और अन्य संबंधित तथ्यों का सत्यापन कर सकता है।",

          "यदि जानकारी अधूरी, गलत, असंगत, सत्यापित न होने योग्य है या लागू आवश्यकताओं को पूरा नहीं करती है, तो LJKA अनुरोध को अस्वीकार कर सकता है या उस पर निर्णय लेने में देरी कर सकता है।",
        ],
      },

      {
        title: "खाते की सुरक्षा",
        paragraphs: [
          "सदस्य अपने खाते के लॉगिन विवरण, पासवर्ड एवं ओटीपी को गोपनीय रखने तथा खाते तक अनधिकृत पहुँच रोकने के लिए उचित सावधानियाँ बरतने के लिए जिम्मेदार हैं।",

          "सदस्यों को अपने पासवर्ड, ओटीपी या प्रमाणीकरण संबंधी जानकारी किसी अन्य व्यक्ति के साथ साझा नहीं करनी चाहिए।",

          "यदि किसी सदस्य को लगता है कि उसके खाते का अनधिकृत उपयोग हुआ है या खाते की लॉगिन जानकारी किसी अन्य व्यक्ति के हाथ लग गई है, तो उसे यथाशीघ्र LJKA को सूचित करना चाहिए।",

          "किसी खाते, सदस्य की जानकारी या अपने सिस्टम की सुरक्षा के लिए उचित आवश्यकता होने पर LJKA अस्थायी रूप से पहुँच प्रतिबंधित या निलंबित कर सकता है।",
        ],
      },

      {
        title: "सदस्यों की जिम्मेदारियाँ",
        paragraphs: [
          "सदस्यों को LJKA की वेबसाइट एवं सेवाओं का उपयोग कानूनी और जिम्मेदार तरीके से करना चाहिए।",

          "सदस्यों को LJKA के सिस्टम में अनधिकृत प्रवेश का प्रयास नहीं करना चाहिए, वेबसाइट की कार्यप्रणाली में बाधा नहीं डालनी चाहिए, हानिकारक सॉफ्टवेयर नहीं डालना चाहिए, किसी अन्य व्यक्ति के खाते का दुरुपयोग नहीं करना चाहिए और सुरक्षा या सत्यापन नियंत्रणों को दरकिनार करने का प्रयास नहीं करना चाहिए।",

          "सदस्यों को धोखाधड़ी वाले दस्तावेज़ जमा नहीं करने चाहिए, किसी अन्य व्यक्ति की पहचान का उपयोग नहीं करना चाहिए, डुप्लिकेट या भ्रामक खाते नहीं बनाने चाहिए और जानबूझकर गलत जानकारी नहीं देनी चाहिए।",

          "सदस्यों को LJKA की सेवाओं का उपयोग गैरकानूनी, अपमानजनक, धोखाधड़ीपूर्ण या हानिकारक गतिविधियों के लिए नहीं करना चाहिए।",
        ],
      },

      {
        title: "वेबसाइट की उपलब्धता",
        paragraphs: [
          "LJKA अपनी वेबसाइट एवं सेवाओं को उपलब्ध और सुचारु रखने का प्रयास करता है, लेकिन उनकी निरंतर या निर्बाध उपलब्धता की गारंटी नहीं दी जा सकती है।",

          "रखरखाव, अपडेट, तकनीकी समस्याओं, सुरक्षा उपायों, नेटवर्क विफलता या LJKA के उचित नियंत्रण से बाहर की परिस्थितियों के कारण वेबसाइट कभी-कभी अनुपलब्ध हो सकती है।",

          "उचित आवश्यकता होने पर LJKA वेबसाइट की किसी भी सुविधा, प्रक्रिया या सेवा में परिवर्तन कर सकता है, उसे निलंबित कर सकता है या बंद कर सकता है।",
        ],
      },

      {
        title: "तृतीय-पक्ष सेवाएँ एवं लिंक",
        paragraphs: [
          "LJKA होस्टिंग, संचार, सत्यापन, बुनियादी ढाँचे, सुरक्षा या वेबसाइट से संबंधित अन्य सेवाओं के लिए तृतीय-पक्ष तकनीक या सेवा प्रदाताओं का उपयोग कर सकता है।",

          "तृतीय-पक्ष सेवाएँ अपनी स्वयं की शर्तों एवं गोपनीयता नीतियों के अंतर्गत संचालित हो सकती हैं। जहाँ लागू हो, उपयोगकर्ताओं को संबंधित तृतीय-पक्ष सेवा का उपयोग करने से पहले उनकी शर्तों को पढ़ना चाहिए।",

          "LJKA सुविधा के लिए बाहरी वेबसाइटों के लिंक प्रदान कर सकता है। LJKA का बाहरी वेबसाइटों की सामग्री, उपलब्धता, सुरक्षा या नीतियों पर नियंत्रण नहीं है और वह उनके लिए जिम्मेदार नहीं है।",
        ],
      },

      {
        title: "गोपनीयता",
        paragraphs: [
          "LJKA द्वारा व्यक्तिगत जानकारी के संग्रह और उपयोग का विवरण उसकी गोपनीयता नीति में दिया गया है, जो LJKA की वेबसाइट एवं सेवाओं के उपयोग से संबंधित समग्र नियमों का एक महत्वपूर्ण हिस्सा है।",

          "सदस्यों को पंजीकरण, केवाईसी, नॉमिनी या अन्य व्यक्तिगत जानकारी जमा करने से पहले गोपनीयता नीति पढ़नी चाहिए।",

          "LJKA सेवाओं का उपयोग करके और जानकारी प्रदान करके सदस्य स्वीकार करते हैं कि उनकी जानकारी को लागू गोपनीयता नीति तथा इन नियमों एवं शर्तों में वर्णित उद्देश्यों के लिए संसाधित किया जा सकता है।",
        ],
      },

      {
        title: "खाते का निलंबन या समाप्ति",
        paragraphs: [
          "सुरक्षा संबंधी चिंताओं, संदिग्ध धोखाधड़ी, दुरुपयोग, इन नियमों के उल्लंघन, गलत या सत्यापित न होने योग्य जानकारी अथवा लागू सदस्यता या सत्यापन आवश्यकताओं को पूरा न करने के कारण LJKA उचित आवश्यकता होने पर किसी खाते या विशेष सेवाओं तक पहुँच को निलंबित, प्रतिबंधित या समाप्त कर सकता है।",

          "जहाँ उचित हो, LJKA आगे की कार्रवाई करने से पहले सदस्य को जानकारी स्पष्ट करने या सुधारने का अवसर दे सकता है।",

          "पहुँच के निलंबन या समाप्ति से पहले उत्पन्न अधिकार या दायित्व स्वतः समाप्त नहीं होते हैं, यदि वे निलंबन या समाप्ति के बाद भी लागू रहते हैं।",
        ],
      },

      {
        title: "बौद्धिक संपदा अधिकार",
        paragraphs: [
          "जब तक अन्यथा उल्लेख न किया गया हो, LJKA की वेबसाइट एवं उसकी सामग्री, जिसमें लोगो, ब्रांडिंग, ग्राफिक्स, टेक्स्ट, डिजाइन, सामग्री एवं अन्य मौलिक विषयवस्तु शामिल हैं, LJKA के स्वामित्व में हैं या LJKA उनका उचित अधिकारों के साथ उपयोग करता है।",

          "लागू कानून द्वारा अनुमति दिए जाने के अतिरिक्त, उपयोगकर्ताओं को उचित अनुमति के बिना LJKA की सामग्री की नकल, पुनरुत्पादन, संशोधन, वितरण, प्रकाशन, बिक्री या व्यावसायिक उपयोग नहीं करना चाहिए।",
        ],
      },

      {
        title: "सीमाएँ एवं गारंटी का अभाव",
        paragraphs: [
          "LJKA अपनी वेबसाइट एवं सेवाएँ लागू सदस्यता नियमों, सत्यापन आवश्यकताओं और संचालन संबंधी शर्तों के अधीन प्रदान करता है।",

          "वेबसाइट पर प्रदर्शित जानकारी सामान्य संगठनात्मक उद्देश्यों के लिए है और इसमें समय-समय पर अपडेट या परिवर्तन किया जा सकता है।",

          "सदस्यता पंजीकरण, केवाईसी जमा करने या खाता बनाने को पात्रता, स्वीकृति, आर्थिक सहायता, दावा निपटान या किसी विशेष लाभ की गारंटी नहीं माना जाना चाहिए, जब तक कि LJKA ने अपने लागू नियमों के अंतर्गत संबंधित अधिकार की विशेष रूप से पुष्टि न की हो।",
        ],
      },

      {
        title: "नियमों एवं शर्तों में परिवर्तन",
        paragraphs: [
          "LJKA अपनी वेबसाइट, सदस्यता प्रक्रियाओं, सेवाओं, संचालन आवश्यकताओं या लागू कानूनी एवं नियामक आवश्यकताओं में होने वाले परिवर्तनों के अनुसार समय-समय पर इन नियमों एवं शर्तों को अपडेट कर सकता है।",

          "अद्यतन नियम एवं शर्तें इसी पृष्ठ पर प्रकाशित की जाएँगी। अपडेट के बाद संबंधित LJKA सेवाओं का निरंतर उपयोग, लागू कानून द्वारा अनुमत सीमा तक, अद्यतन नियमों की स्वीकृति माना जा सकता है।",
        ],
      },

      {
        title: "लागू कानून एवं विवाद",
        paragraphs: [
          "ये नियम एवं शर्तें लागू कानूनों और विनियमों के अधीन LJKA की वेबसाइट एवं सेवाओं के उपयोग को नियंत्रित करने के लिए बनाई गई हैं।",

          "किसी भी विवाद या समस्या को पहले LJKA की निर्धारित संपर्क या शिकायत निवारण प्रक्रिया के माध्यम से उठाया जाना चाहिए, ताकि जहाँ संभव हो, उसकी समीक्षा कर समाधान किया जा सके।",

          "इन नियमों में ऐसा कुछ भी नहीं है जिसका उद्देश्य उन अधिकारों या कानूनी उपायों को समाप्त या प्रतिबंधित करना हो, जिन्हें लागू कानून के अंतर्गत कानूनी रूप से समाप्त या प्रतिबंधित नहीं किया जा सकता है।",
        ],
      },

      {
        title: "संपर्क एवं शिकायत निवारण",
        paragraphs: [
          "यदि आपको इन नियमों एवं शर्तों, सदस्यता, केवाईसी, खाते तक पहुँच, सहायता या गोपनीयता से संबंधित कोई प्रश्न है, तो कृपया वेबसाइट पर उपलब्ध आधिकारिक संपर्क जानकारी के माध्यम से LJKA से संपर्क करें।",

          "खाते या व्यक्तिगत जानकारी के संबंध में LJKA से संपर्क करते समय, खाते से संबंधित जानकारी साझा करने या उसमें परिवर्तन करने से पहले आपकी पहचान सत्यापित करने के लिए उचित जानकारी माँगी जा सकती है।",
        ],
      },
    ],
  },
};

// =============================================================
// CARD ICONS
// =============================================================

const cardIcons = [
  FaUserCheck,
  FaClipboardCheck,
  FaCheckCircle,
  FaIdCard,
  FaShieldAlt,
  FaUserCheck,
  FaClipboardCheck,
  FaLock,
  FaCheckCircle,
  FaShieldAlt,
  FaShieldAlt,
  FaUserCheck,
  FaExclamationTriangle,
  FaFileContract,
  FaExclamationTriangle,
  FaGavel,
  FaGavel,
  FaShieldAlt,
];

// =============================================================
// TERMS & CONDITIONS PAGE
// =============================================================

const TermsConditions = () => {
  const { language } = useLanguage();

  const t = pageContent[language] || pageContent.hi;

  const location = useLocation();
  const navigate = useNavigate();

  const returnPath = location.state?.from;

  const returnLabel =
    returnPath === "/register"
      ? t.backRegistration
      : returnPath === "/kyc"
        ? t.backKyc
        : t.backHome;

  const handleBack = () => {
    navigate(returnPath || "/");
  };

  return (
    <main className="min-h-screen bg-[var(--ljka-bg)]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)]">

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--ljka-gold)]/[0.07] blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[var(--ljka-primary)]/[0.035] blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="max-w-3xl">

            {/* Label */}

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[var(--ljka-gold)]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
                {t.heroLabel}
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
                  {t.mottoMeaning}
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="py-12 sm:py-16 lg:py-20">

        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">

          {/* =================================================
              INTRODUCTION
          ================================================= */}

          <div className="mb-8 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
                <FaFileContract />
              </div>

              <div>

                <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.agreementTitle}
                </h2>

                <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.agreementText}
                </p>

                <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.agreementNote}
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              TERMS CARDS
          ================================================= */}

          <div className="grid gap-6 lg:grid-cols-2">

            {t.cards.map((card, index) => {
              const Icon = cardIcons[index];

              return (
                <TermsCard
                  key={index}
                  number={String(index + 1).padStart(2, "0")}
                  title={card.title}
                  icon={<Icon />}
                >
                  {card.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className={pIndex > 0 ? "mt-3" : ""}
                    >
                      {paragraph}
                    </p>
                  ))}
                </TermsCard>
              );
            })}

          </div>

          {/* =================================================
              IMPORTANT NOTICE
          ================================================= */}

          <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-[var(--ljka-primary-bg)] p-6 sm:p-8">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
                <FaExclamationTriangle />
              </div>

              <div>

                <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.importantTitle}
                </h2>

                <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.importantText}
                </p>

                <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.importantNote}
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              ACCEPTANCE
          ================================================= */}

          <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
                <FaCheckCircle />
              </div>

              <div>

                <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
                  {t.acceptanceTitle}
                </h2>

                <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.acceptanceText}
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              BOTTOM LINKS
          ================================================= */}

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
              to="/privacy-policy"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold-dark)]"
            >
              {t.privacyPolicy}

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

// =============================================================
// REUSABLE TERMS CARD
// =============================================================

const TermsCard = ({ number, title, icon, children }) => (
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
      {children}
    </div>

    {/* Bottom Accent */}

    <div className="mt-5 h-[2px] w-7 rounded-full bg-[var(--ljka-gold)] transition-all duration-300 group-hover:w-12" />

  </article>
);

export default TermsConditions;



// import React from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaCheckCircle,
//   FaClipboardCheck,
//   FaExclamationTriangle,
//   FaFileContract,
//   FaGavel,
//   FaIdCard,
//   FaLock,
//   FaShieldAlt,
//   FaUserCheck,
// } from "react-icons/fa";

// const TermsConditions = () => {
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
//                 Please Read Carefully
//               </span>
//             </div>

//             {/* Heading */}
//             <h1 className="text-3xl font-extrabold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
//               Terms & Conditions
//             </h1>

//             <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               These Terms & Conditions govern your use of the Lakhdatar
//               Jeevan Kalyan Association (LJKA) website, account registration,
//               membership, KYC verification and related association services.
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
//                 <FaFileContract />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Agreement to These Terms
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   By accessing or using the LJKA website, creating an account,
//                   applying for membership, submitting KYC information or using
//                   an LJKA service, you agree to comply with these Terms &
//                   Conditions and any applicable LJKA rules, policies and
//                   procedures.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   If you do not agree with these Terms & Conditions, please do
//                   not use the relevant LJKA services or submit information
//                   through the website.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               TERMS CARDS
//           ===================================================== */}
//           <div className="grid gap-6 lg:grid-cols-2">


//             <TermsCard
//               number="01"
//               title="Eligibility & Membership"
//               icon={<FaUserCheck />}
//             >

//               <p>
//                 Membership with LJKA is subject to the eligibility requirements,
//                 membership rules and verification procedures applicable to the
//                 relevant membership category.
//               </p>

//               <p className="mt-3">
//                 Creating an account or submitting a membership application does
//                 not by itself guarantee membership approval, KYC approval,
//                 eligibility for any support or access to any particular LJKA
//                 benefit.
//               </p>

//               <p className="mt-3">
//                 LJKA may review the information submitted by an applicant and
//                 may approve, reject, suspend or otherwise restrict an account
//                 where reasonably necessary in accordance with applicable rules,
//                 verification requirements or security considerations.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="02"
//               title="Registration & Account Information"
//               icon={<FaClipboardCheck />}
//             >

//               <p>
//                 Members must provide accurate, complete and current information
//                 during registration and throughout their relationship with
//                 LJKA.
//               </p>

//               <p className="mt-3">
//                 Registration information may include your full name, email
//                 address and other information required for account creation.
//                 Additional information may be required during KYC or membership
//                 processing.
//               </p>

//               <p className="mt-3">
//                 Members must not knowingly provide false, misleading, altered,
//                 fraudulent or impersonated information.
//               </p>

//               <p className="mt-3">
//                 If information changes, members should update the relevant
//                 information through the available LJKA process where applicable.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="03"
//               title="Email, Mobile & OTP Verification"
//               icon={<FaCheckCircle />}
//             >

//               <p>
//                 LJKA may use email addresses and mobile numbers for account
//                 verification, authentication, membership communication,
//                 security notifications and other legitimate association-related
//                 purposes.
//               </p>

//               <p className="mt-3">
//                 Where OTP verification is required, the member must enter the
//                 verification code received through the applicable communication
//                 channel.
//               </p>

//               <p className="mt-3">
//                 OTPs are intended for the person who requested the verification
//                 and should not be shared with another person.
//               </p>

//               <p className="mt-3">
//                 LJKA may require verification to be repeated where a
//                 verification has expired, is invalid, or where additional
//                 verification is reasonably required for account security.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="04"
//               title="KYC & Identity Verification"
//               icon={<FaIdCard />}
//             >

//               <p>
//                 Certain membership or association services may require
//                 completion of KYC or identity verification before access to
//                 those services is provided.
//               </p>

//               <p className="mt-3">
//                 KYC information may include personal and identity information
//                 such as date of birth, gender, residential address, employment
//                 information and identity documents or Aadhaar details where
//                 required for the relevant verification process.
//               </p>

//               <p className="mt-3">
//                 Members authorize LJKA to review the information submitted for
//                 the purpose of carrying out the applicable verification and
//                 membership process.
//               </p>

//               <p className="mt-3">
//                 Submission of KYC information does not guarantee successful
//                 verification. LJKA may request additional information or
//                 documentation where reasonably necessary.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="05"
//               title="Aadhaar & Identity Documents"
//               icon={<FaShieldAlt />}
//             >

//               <p>
//                 Where Aadhaar information or another identity document is
//                 requested for KYC or verification, members must provide
//                 information that belongs to them and is accurate to the best
//                 of their knowledge.
//               </p>

//               <p className="mt-3">
//                 Members must not upload, submit or use another person's identity
//                 document or Aadhaar information as their own.
//               </p>

//               <p className="mt-3">
//                 Identity information submitted to LJKA may be reviewed and
//                 processed for legitimate identity, membership and verification
//                 purposes and will be handled in accordance with the applicable
//                 privacy and data-protection requirements.
//               </p>

//               <p className="mt-3">
//                 LJKA does not guarantee approval merely because an identity
//                 document or Aadhaar information has been submitted.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="06"
//               title="Nominee Information"
//               icon={<FaUserCheck />}
//             >

//               <p>
//                 Where a member provides nominee information, the member is
//                 responsible for providing accurate nominee details, including
//                 the nominee's name, contact information and relationship.
//               </p>

//               <p className="mt-3">
//                 Nominee information may be used for membership administration,
//                 support or claim-related processes and other legitimate
//                 association purposes.
//               </p>

//               <p className="mt-3">
//                 Providing a person as a nominee does not by itself establish
//                 that the person is entitled to any particular payment, benefit
//                 or claim. Any such request remains subject to LJKA's applicable
//                 verification, eligibility and claim procedures.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="07"
//               title="Support & Claim Requests"
//               icon={<FaClipboardCheck />}
//             >

//               <p>
//                 Any support, assistance or claim-related request submitted
//                 through LJKA is subject to the applicable membership rules,
//                 eligibility conditions, verification requirements and
//                 documentation requirements.
//               </p>

//               <p className="mt-3">
//                 A request, application or submission does not automatically
//                 create an entitlement to payment, financial assistance or
//                 another benefit.
//               </p>

//               <p className="mt-3">
//                 LJKA may require supporting documents and may verify the
//                 identity, membership status, nominee information and other
//                 relevant facts before deciding a request.
//               </p>

//               <p className="mt-3">
//                 LJKA may reject or delay a request where information is
//                 incomplete, inaccurate, inconsistent, unverifiable or otherwise
//                 does not satisfy the applicable requirements.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="08"
//               title="Account Security"
//               icon={<FaLock />}
//             >

//               <p>
//                 Members are responsible for maintaining the confidentiality of
//                 their account credentials, passwords and OTPs and for taking
//                 reasonable precautions to prevent unauthorized access to their
//                 account.
//               </p>

//               <p className="mt-3">
//                 Members should not share passwords, OTPs or authentication
//                 credentials with other persons.
//               </p>

//               <p className="mt-3">
//                 If a member believes that an account has been accessed without
//                 authorization or that account credentials have been compromised,
//                 the member should notify LJKA as soon as reasonably possible.
//               </p>

//               <p className="mt-3">
//                 LJKA may temporarily restrict or suspend access where
//                 reasonably necessary to protect an account, member information
//                 or the security of its systems.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="09"
//               title="Member Responsibilities"
//               icon={<FaCheckCircle />}
//             >

//               <p>
//                 Members must use the LJKA website and services lawfully and
//                 responsibly.
//               </p>

//               <p className="mt-3">
//                 Members must not attempt to gain unauthorized access to LJKA
//                 systems, interfere with website functionality, introduce
//                 malicious software, misuse another person's account or attempt
//                 to circumvent security or verification controls.
//               </p>

//               <p className="mt-3">
//                 Members must not submit fraudulent documents, impersonate
//                 another person, create duplicate or deceptive accounts, or
//                 knowingly provide misleading information.
//               </p>

//               <p className="mt-3">
//                 Members must not use LJKA services for unlawful, abusive,
//                 fraudulent or harmful activities.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="10"
//               title="Website Availability"
//               icon={<FaShieldAlt />}
//             >

//               <p>
//                 LJKA aims to keep its website and services available and
//                 functional, but continuous or uninterrupted availability cannot
//                 be guaranteed.
//               </p>

//               <p className="mt-3">
//                 The website may occasionally be unavailable due to maintenance,
//                 updates, technical problems, security measures, network
//                 failures or circumstances outside LJKA's reasonable control.
//               </p>

//               <p className="mt-3">
//                 LJKA may modify, suspend or discontinue any website feature,
//                 process or service where reasonably necessary.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="11"
//               title="Third-Party Services & Links"
//               icon={<FaShieldAlt />}
//             >

//               <p>
//                 LJKA may use third-party technology or service providers for
//                 functions such as hosting, communication, verification,
//                 infrastructure, security or other website-related services.
//               </p>

//               <p className="mt-3">
//                 Third-party services may operate under their own terms,
//                 conditions and privacy policies. Where applicable, users should
//                 review those terms before using the relevant third-party
//                 service.
//               </p>

//               <p className="mt-3">
//                 LJKA may provide links to external websites for convenience.
//                 LJKA does not control and is not responsible for the content,
//                 availability, security or policies of external websites.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="12"
//               title="Privacy"
//               icon={<FaUserCheck />}
//             >

//               <p>
//                 LJKA's collection and use of personal information is described
//                 in its Privacy Policy, which forms an important part of the
//                 overall terms governing use of LJKA's website and services.
//               </p>

//               <p className="mt-3">
//                 Members should review the Privacy Policy before submitting
//                 registration, KYC, nominee or other personal information.
//               </p>

//               <p className="mt-3">
//                 By using LJKA services and providing information, members
//                 acknowledge that their information may be processed for the
//                 purposes described in the applicable Privacy Policy and these
//                 Terms & Conditions.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="13"
//               title="Suspension or Termination"
//               icon={<FaExclamationTriangle />}
//             >

//               <p>
//                 LJKA may suspend, restrict or terminate an account or access to
//                 particular services where reasonably necessary due to security
//                 concerns, suspected fraud, misuse, violation of these Terms,
//                 inaccurate or unverifiable information, or failure to satisfy
//                 applicable membership or verification requirements.
//               </p>

//               <p className="mt-3">
//                 Where appropriate, LJKA may provide an opportunity for the
//                 member to clarify or correct information before taking further
//                 action.
//               </p>

//               <p className="mt-3">
//                 Suspension or termination of access does not automatically
//                 remove obligations or rights that arose before the suspension
//                 or termination where those obligations or rights continue to
//                 apply.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="14"
//               title="Intellectual Property"
//               icon={<FaFileContract />}
//             >

//               <p>
//                 Unless otherwise stated, the LJKA website and its content,
//                 including logos, branding, graphics, text, design elements,
//                 materials and other original content, are owned by or used by
//                 LJKA with appropriate rights.
//               </p>

//               <p className="mt-3">
//                 Users must not copy, reproduce, modify, distribute, publish,
//                 sell or commercially exploit LJKA content without appropriate
//                 authorization, except where permitted by applicable law.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="15"
//               title="Limitation & No Guarantee"
//               icon={<FaExclamationTriangle />}
//             >

//               <p>
//                 LJKA provides its website and services subject to the
//                 applicable membership rules, verification requirements and
//                 operational conditions.
//               </p>

//               <p className="mt-3">
//                 Information displayed on the website is intended for general
//                 association-related purposes and may be updated or changed.
//               </p>

//               <p className="mt-3">
//                 Membership registration, KYC submission or account creation
//                 should not be understood as a guarantee of eligibility,
//                 approval, financial assistance, claim settlement or any
//                 particular benefit unless LJKA has specifically confirmed the
//                 relevant entitlement under its applicable rules.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="16"
//               title="Changes to These Terms"
//               icon={<FaGavel />}
//             >

//               <p>
//                 LJKA may update these Terms & Conditions from time to time to
//                 reflect changes in its website, membership processes, services,
//                 operational requirements or applicable legal and regulatory
//                 requirements.
//               </p>

//               <p className="mt-3">
//                 Updated Terms & Conditions will be published on this page.
//                 Continued use of the relevant LJKA services after an update
//                 may constitute acceptance of the updated terms to the extent
//                 permitted by applicable law.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="17"
//               title="Applicable Law & Disputes"
//               icon={<FaGavel />}
//             >

//               <p>
//                 These Terms & Conditions are intended to govern the use of LJKA
//                 website and services subject to applicable laws and regulations.
//               </p>

//               <p className="mt-3">
//                 Any dispute or concern should first be raised with LJKA through
//                 its designated contact or grievance process so that the matter
//                 may be reviewed and addressed where possible.
//               </p>

//               <p className="mt-3">
//                 Nothing in these Terms is intended to exclude or restrict any
//                 rights or remedies that cannot lawfully be excluded or
//                 restricted under applicable law.
//               </p>

//             </TermsCard>


//             <TermsCard
//               number="18"
//               title="Contact & Grievances"
//               icon={<FaShieldAlt />}
//             >

//               <p>
//                 If you have questions regarding these Terms & Conditions,
//                 membership, KYC, account access, support or privacy-related
//                 matters, please contact LJKA using the official contact
//                 information provided on the website.
//               </p>

//               <p className="mt-3">
//                 When contacting LJKA regarding an account or personal
//                 information, you may be asked to provide reasonable information
//                 to verify your identity before account-specific information
//                 can be disclosed or changed.
//               </p>

//             </TermsCard>

//           </div>


//           {/* =====================================================
//               IMPORTANT NOTICE
//           ===================================================== */}
//           <div className="mt-8 rounded-2xl border border-[var(--ljka-gold)]/30 bg-[var(--ljka-primary-bg)] p-6 sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
//                 <FaExclamationTriangle />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   Important Notice
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Submission of registration or KYC information does not by
//                   itself guarantee membership approval, KYC approval, financial
//                   assistance, claim approval or any other benefit. Each request
//                   remains subject to the applicable LJKA rules, eligibility
//                   conditions, verification and documentation requirements.
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Members should carefully review the Privacy Policy before
//                   submitting personal, identity, nominee or KYC information.
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* =====================================================
//               ACCEPTANCE
//           ===================================================== */}
//           <div className="mt-6 rounded-2xl border border-[var(--ljka-border)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//             <div className="flex items-start gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//                 <FaCheckCircle />
//               </div>

//               <div>

//                 <h2 className="text-lg font-bold text-[var(--ljka-primary)]">
//                   By Using LJKA Services
//                 </h2>

//                 <p className="mt-2 text-sm leading-7 text-[var(--ljka-muted)]">
//                   By creating an account, registering as a member, submitting
//                   KYC information or otherwise using LJKA services, you confirm
//                   that you have read and understood these Terms & Conditions and
//                   agree to comply with them, together with the applicable LJKA
//                   policies and procedures.
//                 </p>

//               </div>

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
//               to="/privacy-policy"
//               className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--ljka-primary)] transition hover:text-[var(--ljka-gold-dark)]"
//             >
//               Privacy Policy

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
//    TERMS CARD
// ============================================================= */

// const TermsCard = ({ number, title, icon, children }) => (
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


// export default TermsConditions;