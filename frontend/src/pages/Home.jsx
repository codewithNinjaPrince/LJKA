import React from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  FaArrowRight,
  FaUsers,
  FaUserCheck,
  FaFileAlt,
  FaHandHoldingHeart,
  FaShieldAlt,
  FaCheckCircle,
  FaHeart,
  FaLock,
  FaStar,
} from "react-icons/fa";

import HeroCarousel from "../components/HeroCarousel";
import SahyogAlertList from "../components/SahyogAlertList";
import { useLanguage } from "../context/LanguageContext";

// ======================================================
// HOMEPAGE TRANSLATIONS
// ======================================================

const HOME_CONTENT = {
  en: {
    quickActions: {
      join: {
        title: "Join LJKA",
        text: "Start your membership journey",
      },
      rules: {
        title: "Niyamawali",
        text: "Know the rules and process",
      },
      donations: {
        title: "Donation Portal",
        text: "Support the LJKA community",
      },
      members: {
        title: "Member's List",
        text: "View all LJKA members",
      },
    },

    membership: {
      label: "Limited member benefit",
      heading: "Special fee for the first 1,100 members",
      description:
        "Become one of the first 1,100 LJKA members and pay the special annual membership fee of ₹251.",
      button: "Become a Member",
      firstMembers: "First 1,100 members",
      afterMembers: "After 1,100 members",
      annualFee: "Annual fee",
    },

    introduction: {
      label: "Introduction",
      name: "Lakhdatar Jeevan Kalyan Association",
      motto: "For the community, with the community",
      paragraph1:
        "is a social organization established with the spirit of working for the community, with the community. We strive to ensure that no family feels alone during difficult times and that the community stands by them when they need support.",
      paragraph2:
        "Our main initiative is a mutual social support system. In the event of the sudden death of a member, the organization seeks to provide financial assistance to the member's family through voluntary contributions from other active members, after following the prescribed rules and completing the necessary verification.",
      paragraph3:
        "We believe that when thousands of people come together, even a small contribution from each person can become a great source of support for a family.",
      paragraph4:
        "Carrying this spirit forward, the organization will also strive to contribute to education, healthcare, assistance for people in need, environmental protection, disaster relief and other public welfare activities, according to available resources.",
      commitmentTitle: "Our commitment —",
      commitmentText:
        "To ensure that no family is left alone in difficult times and to turn the spirit of mutual support into an organized social effort.",
      button: "Know More",
    },

    kanyadan: {
      label: "Collective support initiative",
      heading: "Kanyadan Sahyog Sahayta",
      descriptionStart: "Once the LJKA community reaches",
      memberCount: "25,000 members",
      descriptionMiddle:
        "Kanyadan Sahayata will begin. During the marriage of any Kanya, every member will contribute",
      contribution: "₹20",
      descriptionEnd: "as collective Sahyog.",
      button: "Join the LJKA Community",
      supportLabel: "Support from each member",
      supportText:
        "Small individual support, meaningful help for a Kanya's marriage.",
    },

    mission: {
      label: "Our Mission",
      heading: "Standing Together When",
      headingHighlight: "Support Matters Most",
      mottoMeaning: "Service is the Highest Duty",
      paragraph1:
        "LJKA's mission is to build a trusted community where members stand together through mutual support, collective responsibility and humanity. We believe that no family should have to face a difficult time alone.",
      paragraph2:
        "Through a structured community network, transparent processes and a shared sense of responsibility, LJKA aims to create meaningful support for members and their families when it is needed most.",
      button: "Learn More About LJKA",
      points: [
        {
          title: "Community First",
          text: "Building a connected community where members stand by one another.",
        },
        {
          title: "Mutual Support",
          text: "Creating a system of collective responsibility and assistance.",
        },
        {
          title: "Trust & Transparency",
          text: "Following clear processes with responsibility and accountability.",
        },
        {
          title: "Humanity",
          text: "Keeping compassion and service at the heart of every effort.",
        },
      ],
    },

    process: {
      label: "HOW IT WORKS",
      heading: "A simple and responsible process.",
      description:
        "From becoming a member to participating in the LJKA community, the focus remains on clarity, responsibility and trust.",
      cards: [
        {
          title: "Become a Member",
          text: "Register and complete the required membership information.",
        },
        {
          title: "Complete Verification",
          text: "Required information is reviewed through the appropriate process.",
        },
        {
          title: "Be Part of the Community",
          text: "Participate responsibly in the LJKA community and its initiatives.",
        },
      ],
    },

    trust: {
      label: "TRUST & RESPONSIBILITY",
      heading: "Built with a responsible approach.",
      description:
        "Important membership and support-related processes are designed around review, verification and community accountability.",
      badgeTitle: "Responsible process",
      badgeText: "Verification before important support decisions",
      cards: [
        {
          title: "Member Verification",
          text: "Membership information can be reviewed through the required process.",
        },
        {
          title: "Document Review",
          text: "Required documents can be reviewed for relevant cases.",
        },
        {
          title: "Nominee Verification",
          text: "Relevant nominee and banking details can be checked before release.",
        },
        {
          title: "Clear Process",
          text: "The focus remains on responsible handling and accountability.",
        },
      ],
    },

    finalCta: {
      heading: "Become part of the",
      highlight: "LJKA community.",
      description:
        "Join a growing community focused on responsibility, collective support and a better future together.",
      joinButton: "Become a Member",
      learnButton: "Learn More",
    },
  },

  hi: {
    quickActions: {
      join: {
        title: "LJKA से जुड़ें",
        text: "सदस्यता की शुरुआत करें",
      },
      rules: {
        title: "नियमावली",
        text: "नियमों और प्रक्रिया को जानें",
      },
      donations: {
        title: "सहयोग पोर्टल",
        text: "LJKA समुदाय को सहयोग दें",
      },
      members: {
        title: "सदस्य सूची",
        text: "LJKA के सभी सदस्यों को देखें",
      },
    },

    membership: {
      label: "विशेष सदस्यता लाभ",
      heading: "पहले 1,100 सदस्यों के लिए विशेष शुल्क",
      description:
        "LJKA के पहले 1,100 सदस्यों में शामिल हों और मात्र ₹251 का विशेष वार्षिक सदस्यता शुल्क दें।",
      button: "सदस्य बनें",
      firstMembers: "पहले 1,100 सदस्य",
      afterMembers: "1,100 सदस्यों के बाद",
      annualFee: "वार्षिक शुल्क",
    },

    introduction: {
      label: "परिचय",
      name: "लखदातार जीवन कल्याण एसोसिएशन",
      motto: "समाज के लिए, समाज के साथ",
      paragraph1:
        "एक सामाजिक संस्था है, जो “समाज के लिए, समाज के साथ” की भावना से कार्य करने के उद्देश्य से स्थापित की गई है। हमारा प्रयास है कि कठिन परिस्थितियों में कोई परिवार स्वयं को अकेला न समझे और आवश्यकता के समय समाज उसके साथ खड़ा हो।",
      paragraph2:
        "हमारी मुख्य पहल एक पारस्परिक सामाजिक सहयोग व्यवस्था है, जिसके अंतर्गत संस्था से जुड़े सदस्यों के परिवार को सदस्य की आकस्मिक मृत्यु की स्थिति में, निर्धारित नियमों एवं आवश्यक सत्यापन के पश्चात, समुदाय के अन्य सक्रिय सदस्यों के स्वैच्छिक सहयोग के माध्यम से आर्थिक सहायता पहुँचाने का प्रयास किया जाता है।",
      paragraph3:
        "हमारा विश्वास है कि एक व्यक्ति का छोटा सहयोग, जब हजारों लोग मिलकर करें, तो किसी परिवार के लिए बहुत बड़ा सहारा बन सकता है।",
      paragraph4:
        "इसी सामाजिक भावना को आगे बढ़ाते हुए संस्था भविष्य में उपलब्ध संसाधनों के अनुसार शिक्षा, स्वास्थ्य, जरूरतमंदों की सहायता, पर्यावरण संरक्षण, आपदा राहत तथा अन्य जनकल्याणकारी कार्यों में भी योगदान देने का प्रयास करेगी।",
      commitmentTitle: "हमारा संकल्प —",
      commitmentText:
        "कठिन समय में किसी परिवार को अकेला न छोड़ना और सहयोग की भावना को एक संगठित सामाजिक प्रयास में बदलना।",
      button: "और जानें",
    },

    kanyadan: {
      label: "सामूहिक सहयोग पहल",
      heading: "कन्यादान सहयोग सहायता",
      descriptionStart: "जब LJKA परिवार में",
      memberCount: "25,000 सदस्य",
      descriptionMiddle:
        "हो जाएंगे, तब कन्यादान सहायता की शुरुआत की जाएगी। किसी भी कन्या के विवाह के अवसर पर प्रत्येक सदस्य सामूहिक सहयोग के रूप में",
      contribution: "₹20",
      descriptionEnd: "का योगदान देगा।",
      button: "LJKA परिवार से जुड़ें",
      supportLabel: "प्रत्येक सदस्य का सहयोग",
      supportText:
        "प्रत्येक सदस्य का छोटा सा सहयोग, कन्या के विवाह में बड़ा सहारा।",
    },

    mission: {
      label: "हमारा उद्देश्य",
      heading: "जब सहयोग की सबसे अधिक आवश्यकता हो,",
      headingHighlight: "तब साथ खड़े रहना",
      mottoMeaning: "सेवा ही सर्वोच्च कर्तव्य है",
      paragraph1:
        "LJKA का उद्देश्य एक ऐसे विश्वसनीय समुदाय का निर्माण करना है, जहाँ सदस्य आपसी सहयोग, सामूहिक जिम्मेदारी और मानवता की भावना से एक-दूसरे के साथ खड़े रहें। हमारा विश्वास है कि किसी भी परिवार को कठिन समय में अकेले संघर्ष न करना पड़े।",
      paragraph2:
        "एक संगठित सामुदायिक नेटवर्क, पारदर्शी प्रक्रियाओं और साझा जिम्मेदारी की भावना के माध्यम से LJKA का प्रयास है कि आवश्यकता के समय सदस्यों और उनके परिवारों को सार्थक सहयोग मिल सके।",
      button: "LJKA के बारे में और जानें",
      points: [
        {
          title: "समाज सर्वोपरि",
          text: "एक ऐसा जुड़ा हुआ समुदाय बनाना, जहाँ सदस्य एक-दूसरे का साथ दें।",
        },
        {
          title: "आपसी सहयोग",
          text: "सामूहिक जिम्मेदारी और सहायता की एक व्यवस्था बनाना।",
        },
        {
          title: "विश्वास और पारदर्शिता",
          text: "जिम्मेदारी और जवाबदेही के साथ स्पष्ट प्रक्रियाओं का पालन करना।",
        },
        {
          title: "मानवता",
          text: "हर प्रयास के केंद्र में करुणा और सेवा की भावना रखना।",
        },
      ],
    },

    process: {
      label: "कार्यप्रणाली",
      heading: "एक सरल और जिम्मेदार प्रक्रिया।",
      description:
        "सदस्य बनने से लेकर LJKA परिवार में सहभागिता तक, हमारा ध्यान स्पष्टता, जिम्मेदारी और विश्वास पर रहता है।",
      cards: [
        {
          title: "सदस्य बनें",
          text: "पंजीकरण करें और सदस्यता के लिए आवश्यक जानकारी भरें।",
        },
        {
          title: "सत्यापन पूरा करें",
          text: "आवश्यक जानकारी की निर्धारित प्रक्रिया के अनुसार समीक्षा की जाती है।",
        },
        {
          title: "समुदाय का हिस्सा बनें",
          text: "LJKA समुदाय और उसकी पहलों में जिम्मेदारी के साथ भाग लें।",
        },
      ],
    },

    trust: {
      label: "विश्वास और जिम्मेदारी",
      heading: "जिम्मेदारी के साथ बनाई गई व्यवस्था।",
      description:
        "सदस्यता और सहयोग से जुड़ी महत्वपूर्ण प्रक्रियाओं में समीक्षा, सत्यापन और सामुदायिक जवाबदेही पर विशेष ध्यान दिया जाता है।",
      badgeTitle: "जिम्मेदार प्रक्रिया",
      badgeText: "महत्वपूर्ण सहयोग निर्णयों से पहले सत्यापन",
      cards: [
        {
          title: "सदस्य सत्यापन",
          text: "सदस्यता संबंधी जानकारी की निर्धारित प्रक्रिया के अनुसार समीक्षा की जा सकती है।",
        },
        {
          title: "दस्तावेज़ों की समीक्षा",
          text: "संबंधित मामलों में आवश्यक दस्तावेज़ों की समीक्षा की जा सकती है।",
        },
        {
          title: "नामांकित व्यक्ति का सत्यापन",
          text: "सहायता राशि जारी करने से पहले नामांकित व्यक्ति और बैंक संबंधी विवरणों की जाँच की जा सकती है।",
        },
        {
          title: "स्पष्ट प्रक्रिया",
          text: "जिम्मेदारी और जवाबदेही के साथ प्रत्येक प्रक्रिया का संचालन करना।",
        },
      ],
    },

    finalCta: {
      heading: "LJKA परिवार का",
      highlight: "हिस्सा बनें।",
      description:
        "जिम्मेदारी, सामूहिक सहयोग और बेहतर भविष्य की भावना से जुड़े हमारे बढ़ते परिवार का हिस्सा बनें।",
      joinButton: "सदस्य बनें",
      learnButton: "और जानें",
    },
  },
};

// ======================================================
// HOME PAGE
// ======================================================

const Home = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const t = HOME_CONTENT[language] || HOME_CONTENT.hi;

  const processIcons = [
    <FaUsers />,
    <FaUserCheck />,
    <FaHeart />,
  ];

  const trustIcons = [
    <FaUserCheck />,
    <FaFileAlt />,
    <FaShieldAlt />,
    <FaCheckCircle />,
  ];

  return (
    <main className="w-full overflow-hidden bg-[var(--ljka-bg)] text-[var(--ljka-text)]">

      <HeroCarousel />

      <SahyogAlertList />

      {/* =====================================================
          QUICK ACTIONS
          ===================================================== */}

      <section className="relative z-20 border-b border-[var(--ljka-border-light)] bg-white">
        <div className="mx-auto grid max-w-[1450px] divide-y divide-[var(--ljka-border-light)] sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-y-0">

          <QuickAction
            icon={<FaUsers />}
            title={t.quickActions.join.title}
            text={t.quickActions.join.text}
            onClick={() => navigate("/register")}
          />

          <QuickAction
            icon={<FaFileAlt />}
            title={t.quickActions.rules.title}
            text={t.quickActions.rules.text}
            onClick={() => navigate("/niyamawali")}
          />

          <QuickAction
            icon={<FaHeart />}
            title={t.quickActions.donations.title}
            text={t.quickActions.donations.text}
            onClick={() => navigate("/sahyog-list")}
          />

          <QuickAction
            icon={<FaHeart />}
            title={t.quickActions.members.title}
            text={t.quickActions.members.text}
            onClick={() => navigate("/user-list")}
          />

        </div>
      </section>

      {/* =====================================================
          MEMBERSHIP FEE POSTER
          ===================================================== */}

      <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)] py-10 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[var(--ljka-gold)]/20 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-md)]">

            <div className="grid lg:grid-cols-[1.1fr_.9fr]">

              <div className="p-6 sm:p-9 lg:p-10">

                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ljka-gold-light)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
                  <FaStar className="text-[var(--ljka-gold-dark)]" />
                  {t.membership.label}
                </div>

                <h2 className="mt-5 text-3xl font-extrabold text-[var(--ljka-primary)] sm:text-4xl">
                  {t.membership.heading}
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                  {t.membership.description}
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]"
                >
                  {t.membership.button}
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>

              </div>

              <div className="grid grid-cols-2 bg-[var(--ljka-primary)] text-center text-white">

                <div className="flex flex-col justify-center border-r border-white/20 p-5 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/70">
                    {t.membership.firstMembers}
                  </p>

                  <p className="mt-3 text-5xl font-extrabold text-[var(--ljka-gold-light)] sm:text-6xl">
                    ₹251
                  </p>

                  <p className="mt-2 text-xs text-white/80">
                    {t.membership.annualFee}
                  </p>
                </div>

                <div className="flex flex-col justify-center p-5 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/70">
                    {t.membership.afterMembers}
                  </p>

                  <p className="mt-3 text-5xl font-extrabold text-white sm:text-6xl">
                    ₹365
                  </p>

                  <p className="mt-2 text-xs text-white/80">
                    {t.membership.annualFee}
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          LJKA INTRODUCTION
          ===================================================== */}

      <section className="relative z-20 bg-[var(--ljka-bg)] py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

          <div className="mb-8 text-center sm:mb-10">

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ljka-gold-dark)]">
              {t.introduction.label}
            </p>

            <h2 className="text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl lg:text-4xl">
              {t.introduction.name}
            </h2>

            <p className="mt-3 text-base font-semibold text-[var(--ljka-gold-dark)] sm:text-lg">
              “{t.introduction.motto}”
            </p>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />

          </div>

          <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-sm)]">

            <div className="h-1.5 bg-[var(--ljka-primary)]" />

            <div className="p-5 sm:p-8 md:p-10 lg:p-12">

              <p className="text-justify text-sm leading-7 text-[var(--ljka-text)] sm:text-base sm:leading-8">
                <strong className="font-semibold text-[var(--ljka-primary)]">
                  {t.introduction.name}
                </strong>{" "}
                {t.introduction.paragraph1}
              </p>

              <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
                {t.introduction.paragraph2}
              </p>

              <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
                {t.introduction.paragraph3}
              </p>

              <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
                {t.introduction.paragraph4}
              </p>

              <div className="mt-7 rounded-r-[var(--ljka-radius-md)] border-l-4 border-[var(--ljka-gold)] bg-[var(--ljka-gold-light)] px-5 py-4 sm:mt-8 sm:px-6 sm:py-5">

                <p className="text-sm font-semibold leading-7 text-[var(--ljka-primary)] sm:text-base sm:leading-8">
                  {t.introduction.commitmentTitle}{" "}
                  <span className="font-medium text-[var(--ljka-text)]">
                    {t.introduction.commitmentText}
                  </span>
                </p>

              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => navigate("/about")}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ljka-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--ljka-primary)] transition duration-200 hover:bg-[var(--ljka-primary)] hover:text-white"
            >
              {t.introduction.button}
              <span aria-hidden="true">→</span>
            </button>
          </div>

        </div>
      </section>

      {/* =====================================================
          KANYADAN SAHYOG SAHAYTA
          ===================================================== */}

      <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)] py-14 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute -left-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-md)]">

            <div className="grid lg:grid-cols-[1.15fr_.85fr]">

              <div className="p-6 sm:p-9 lg:p-11">

                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ljka-gold-light)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
                  <FaHandHoldingHeart className="text-[var(--ljka-gold-dark)]" />
                  {t.kanyadan.label}
                </div>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--ljka-primary)] sm:text-4xl">
                  {t.kanyadan.heading}
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-text)] sm:text-base sm:leading-8">
                  {t.kanyadan.descriptionStart}{" "}
                  <strong>{t.kanyadan.memberCount}</strong>,{" "}
                  {t.kanyadan.descriptionMiddle}{" "}
                  <strong>{t.kanyadan.contribution}</strong>{" "}
                  {t.kanyadan.descriptionEnd}
                </p>

                <p className="mt-4 text-sm font-semibold text-[var(--ljka-gold-dark)] sm:text-base">
                  सेवा परमो धर्मः
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]"
                >
                  {t.kanyadan.button}
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>

              </div>

              <div className="flex items-center justify-center border-t border-[var(--ljka-border-light)] bg-[var(--ljka-primary)] p-7 text-center lg:border-l lg:border-t-0 sm:p-10">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    {t.kanyadan.supportLabel}
                  </p>

                  <p className="mt-3 text-6xl font-bold tracking-tighter text-[var(--ljka-gold-light)] sm:text-7xl">
                    ₹20
                  </p>

                  <div className="mx-auto mt-5 h-px w-20 bg-[var(--ljka-gold)]/60" />

                  <p className="mx-auto mt-5 max-w-xs text-sm leading-6 text-white/85">
                    {t.kanyadan.supportText}
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR MISSION
          ===================================================== */}

      <section className="relative overflow-hidden bg-[var(--ljka-bg)] py-16 sm:py-20 lg:py-24">

        <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[var(--ljka-primary)]/[0.035] blur-3xl" />

        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[var(--ljka-gold)]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

            {/* Mission Image */}

            <div className="relative">

              <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-[var(--ljka-gold)] sm:-left-4 sm:-top-4" />

              <div className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-3xl border-b-2 border-r-2 border-[var(--ljka-gold)] sm:-bottom-4 sm:-right-4" />

              <div className="relative overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-white p-2 shadow-[var(--ljka-shadow-lg)]">

                <img
                  src="/img/Mission image.png"
                  alt={language === "hi" ? "LJKA समुदाय और आपसी सहयोग" : "LJKA community and mutual support"}
                  className="h-[280px] w-full rounded-xl object-cover sm:h-[360px] lg:h-[440px]"
                />

                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[var(--ljka-primary)]/90 px-5 py-4 backdrop-blur-md">

                  <p
                    className="text-lg font-bold text-white"
                    style={{
                      fontFamily: "'Noto Serif Devanagari', serif",
                    }}
                  >
                    सेवा परमो धर्मः
                  </p>

                  <p className="mt-0.5 text-xs font-medium text-white/70">
                    {t.mission.mottoMeaning}
                  </p>

                </div>
              </div>
            </div>

            {/* Mission Content */}

            <div>

              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[var(--ljka-gold)]" />

                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
                  {t.mission.label}
                </span>
              </div>

              <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-[44px]">
                {t.mission.heading}
                <span className="text-[var(--ljka-gold-dark)]">
                  {" "}{t.mission.headingHighlight}
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                {t.mission.paragraph1}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                {t.mission.paragraph2}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">

                {t.mission.points.map((point, index) => (
                  <MissionPoint
                    key={index}
                    title={point.title}
                    text={point.text}
                  />
                ))}

              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white shadow-[var(--ljka-shadow-sm)] transition-all duration-300 hover:bg-[var(--ljka-primary-dark)] hover:shadow-[var(--ljka-shadow-md)]"
                >
                  {t.mission.button}
                  <FaArrowRight className="text-[11px] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW LJKA WORKS
          ===================================================== */}

      <section className="border-y border-[var(--ljka-border-light)] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl">

            <SectionLabel text={t.process.label} />

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
              {t.process.heading}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
              {t.process.description}
            </p>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {t.process.cards.map((item, index) => (
              <ProcessCard
                key={index}
                number={`0${index + 1}`}
                icon={processIcons[index]}
                title={item.title}
                text={item.text}
              />
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST & RESPONSIBILITY
          ===================================================== */}

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">

            <div>

              <SectionLabel text={t.trust.label} />

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
                {t.trust.heading}
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                {t.trust.description}
              </p>

              <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-4 py-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
                  <FaLock />
                </div>

                <div>
                  <p className="text-xs font-bold text-[var(--ljka-text)]">
                    {t.trust.badgeTitle}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[var(--ljka-muted)]">
                    {t.trust.badgeText}
                  </p>
                </div>

              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              {t.trust.cards.map((item, index) => (
                <TrustCard
                  key={index}
                  icon={trustIcons[index]}
                  title={item.title}
                  text={item.text}
                />
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
          ===================================================== */}

      <section className="bg-[var(--ljka-bg)] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

          <div className="relative overflow-hidden rounded-[30px] border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] px-6 py-14 text-center sm:px-10 sm:py-16">

            <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lg text-[var(--ljka-primary)] shadow-[var(--ljka-shadow-sm)]">
                <FaHeart />
              </div>

              <h2 className="mt-6 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
                {t.finalCta.heading}
                <span className="block text-[var(--ljka-primary)]">
                  {t.finalCta.highlight}
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                {t.finalCta.description}
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]"
                >
                  {t.finalCta.joinButton}
                  <FaArrowRight />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/about")}
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--ljka-border)] bg-white px-5 py-3 text-sm font-bold text-[var(--ljka-text)] transition hover:border-[var(--ljka-primary)] hover:text-[var(--ljka-primary)]"
                >
                  {t.finalCta.learnButton}
                </button>

              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

const MissionPoint = ({ title, text }) => (
  <div className="group rounded-xl border border-[var(--ljka-border)] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ljka-gold)]/40 hover:shadow-[var(--ljka-shadow-sm)]">

    <div className="flex items-start gap-3">

      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--ljka-gold)]" />

      <div>
        <h3 className="text-sm font-bold text-[var(--ljka-primary)]">
          {title}
        </h3>

        <p className="mt-1.5 text-xs leading-5 text-[var(--ljka-muted)]">
          {text}
        </p>
      </div>

    </div>
  </div>
);

const SectionLabel = ({ text }) => (
  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-[var(--ljka-gold)]" />

    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ljka-primary)]">
      {text}
    </span>
  </div>
);

const QuickAction = ({ icon, title, text, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex items-center gap-4 px-5 py-6 text-left transition hover:bg-[var(--ljka-primary-bg)] sm:px-7"
  >
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
      {icon}
    </div>

    <div className="min-w-0">
      <p className="text-sm font-bold text-[var(--ljka-text)]">
        {title}
      </p>

      <p className="mt-1 text-xs text-[var(--ljka-muted)]">
        {text}
      </p>
    </div>

    <FaArrowRight className="ml-auto shrink-0 text-xs text-[var(--ljka-gold)] transition-transform group-hover:translate-x-1" />
  </button>
);

const ProcessCard = ({ number, icon, title, text }) => (
  <div className="group rounded-[22px] border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--ljka-shadow-md)]">

    <div className="flex items-center justify-between">

      <span className="text-xs font-bold text-[var(--ljka-gold-dark)]">
        {number}
      </span>

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
        {icon}
      </div>

    </div>

    <h3 className="mt-6 text-lg font-bold text-[var(--ljka-text)]">
      {title}
    </h3>

    <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
      {text}
    </p>

  </div>
);

const TrustCard = ({ icon, title, text }) => (
  <div className="group rounded-[22px] border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--ljka-shadow-sm)]">

    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
      {icon}
    </div>

    <h3 className="mt-5 text-sm font-bold text-[var(--ljka-text)]">
      {title}
    </h3>

    <p className="mt-2 text-xs leading-6 text-[var(--ljka-muted)]">
      {text}
    </p>

  </div>
);

export default Home;



// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";

// import {
//   FaArrowRight,
//   FaUsers,
//   FaUserCheck,
//   FaFileAlt,
//   FaHandHoldingHeart,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaHeart,
//   FaLock,
//   FaStar,
//   FaBell,
// } from "react-icons/fa";

// import HeroCarousel from "../components/HeroCarousel";
// import SahyogAlertList from "../components/SahyogAlertList";
// import { LJKAContext } from "../context/LJKAContext";

// const MissionPoint = ({ title, text }) => (
//   <div className="group rounded-xl border border-[var(--ljka-border)] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ljka-gold)]/40 hover:shadow-[var(--ljka-shadow-sm)]">

//     <div className="flex items-start gap-3">

//       <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--ljka-gold)]" />

//       <div>
//         <h3 className="text-sm font-bold text-[var(--ljka-primary)]">
//           {title}
//         </h3>

//         <p className="mt-1.5 text-xs leading-5 text-[var(--ljka-muted)]">
//           {text}
//         </p>
//       </div>

//     </div>

//   </div>
// );

// const Home = () => {
//   const navigate = useNavigate();
//   const { sahyogAlert } = useContext(LJKAContext);

//   return (
//     <main className="w-full overflow-hidden bg-[var(--ljka-bg)] text-[var(--ljka-text)]">

//       <HeroCarousel />

//       <SahyogAlertList />

//       {/* =========================================================
//           QUICK ACTIONS
//           ========================================================= */}

//       <section className="relative z-20 border-b border-[var(--ljka-border-light)] bg-white">
//         <div className="mx-auto grid max-w-[1450px] divide-y divide-[var(--ljka-border-light)] sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-y-0">

//           <QuickAction
//             icon={<FaUsers />}
//             title="Join LJKA"
//             text="Start your membership journey"
//             onClick={() => navigate("/register")}
//           />

//           <QuickAction
//             icon={<FaFileAlt />}
//             title="Niyamawali"
//             text="Know the rules and process"
//             onClick={() => navigate("/niyamawali")}
//           />

//           <QuickAction
//             icon={<FaHeart />}
//             title="Donation Portal"
//             text="Support the LJKA community"
//             onClick={() => navigate("/sahyog-list")}
//           />

//           <QuickAction
//             icon={<FaHeart />}
//             title="Member's List"
//             text="View all LJKA members"
//             onClick={() => navigate("/user-list")}
//           />


//         </div>
//       </section>

//       {/* MEMBERSHIP FEE POSTER */}
//       <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)] py-10 sm:py-14">
//         <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[var(--ljka-gold)]/20 blur-3xl" />
//         <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
//           <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-md)]">
//             <div className="grid lg:grid-cols-[1.1fr_.9fr]">
//               <div className="p-6 sm:p-9 lg:p-10">
//                 <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ljka-gold-light)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
//                   <FaStar className="text-[var(--ljka-gold-dark)]" /> Limited member benefit
//                 </div>
//                 <h2 className="mt-5 text-3xl font-extrabold text-[var(--ljka-primary)] sm:text-4xl">पहले 1,100 सदस्यों के लिए विशेष शुल्क</h2>
//                 <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">Become one of the first 1,100 LJKA members and pay the special annual membership fee of ₹251.</p>
//                 <button type="button" onClick={() => navigate("/register")} className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]">
//                   Become a Member <FaArrowRight className="transition-transform group-hover:translate-x-1" />
//                 </button>
//               </div>
//               <div className="grid grid-cols-2 bg-[var(--ljka-primary)] text-center text-white">
//                 <div className="flex flex-col justify-center border-r border-white/20 p-5 sm:p-8">
//                   <p className="text-xs font-bold uppercase tracking-wider text-white/70">First 1,100 members</p>
//                   <p className="mt-3 text-5xl font-extrabold text-[var(--ljka-gold-light)] sm:text-6xl">₹251</p>
//                   <p className="mt-2 text-xs text-white/80">Annual fee</p>
//                 </div>
//                 <div className="flex flex-col justify-center p-5 sm:p-8">
//                   <p className="text-xs font-bold uppercase tracking-wider text-white/70">After 1,100 members</p>
//                   <p className="mt-3 text-5xl font-extrabold text-white sm:text-6xl">₹365</p>
//                   <p className="mt-2 text-xs text-white/80">Annual fee</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//     SAHYOG ALERT
//     ========================================================= */}
//       {false && sahyogAlert?.isActive && (
//         <section className="relative z-20 bg-[var(--ljka-primary-bg)] border-b border-[var(--ljka-border)]">
//           <div className="mx-auto max-w-[1450px] px-4 py-5 sm:px-6 md:py-6 lg:px-8">

//             <div className="relative overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-sm)]">

//               {/* Gold accent */}
//               <div className="absolute left-0 top-0 h-full w-1.5 bg-[var(--ljka-gold)]" />

//               <div className="flex flex-col gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-6">

//                 {/* Alert Content */}
//                 <div className="flex min-w-0 items-start gap-4">

//                   {/* Icon */}
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ljka-primary)] text-white">
//                     <FaBell className="text-lg" />
//                   </div>

//                   {/* Text */}
//                   <div className="min-w-0">
//                     <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
//                       {sahyogAlert.title}
//                     </p>

//                     <p className="text-sm leading-6 text-[var(--ljka-text)] sm:text-base">
//                       {sahyogAlert.message}
//                     </p>
//                   </div>

//                 </div>

//                 {/* Action */}
//                 <button
//                   type="button"
//                   onClick={() => navigate("/sahyog-list")}
//                   className="
//               shrink-0
//               self-start
//               rounded-full
//               bg-[var(--ljka-primary)]
//               px-5
//               py-2.5
//               text-sm
//               font-semibold
//               text-white
//               transition
//               duration-200
//               hover:bg-[var(--ljka-primary-dark)]
//               md:self-center
//             "
//                 >
//                   View Sahyog
//                 </button>

//               </div>
//             </div>

//           </div>
//         </section>
//       )}

//       {/* =========================================================
//     LJKA INTRODUCTION
//     ========================================================= */}
//       <section className="relative z-20 bg-[var(--ljka-bg)] py-10 sm:py-12 lg:py-16">
//         <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

//           {/* Section Heading */}
//           <div className="mb-8 text-center sm:mb-10">

//             <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ljka-gold-dark)]">
//               Introduction
//             </p>

//             <h2 className="text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl lg:text-4xl">
//               लखदातार जीवन कल्याण एसोसिएशन
//             </h2>

//             <p className="mt-3 text-base font-semibold text-[var(--ljka-gold-dark)] sm:text-lg">
//               “समाज के लिए, समाज के साथ”
//             </p>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />
//           </div>


//           {/* Introduction Card */}
//           <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-sm)]">

//             {/* Maroon top accent */}
//             <div className="h-1.5 bg-[var(--ljka-primary)]" />

//             <div className="p-5 sm:p-8 md:p-10 lg:p-12">

//               {/* Paragraph 1 */}
//               <p className="text-justify text-sm leading-7 text-[var(--ljka-text)] sm:text-base sm:leading-8">
//                 <strong className="font-semibold text-[var(--ljka-primary)]">
//                   लखदातार जीवन कल्याण एसोसिएशन
//                 </strong>{" "}
//                 एक सामाजिक संस्था है, जो “समाज के लिए, समाज के साथ” की भावना
//                 से कार्य करने के उद्देश्य से स्थापित की गई है। हमारा प्रयास है कि
//                 कठिन परिस्थितियों में कोई परिवार स्वयं को अकेला न समझे और
//                 आवश्यकता के समय समाज उसके साथ खड़ा हो।
//               </p>


//               {/* Paragraph 2 */}
//               <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
//                 हमारी मुख्य पहल एक पारस्परिक सामाजिक सहयोग व्यवस्था है, जिसके
//                 अंतर्गत संस्था से जुड़े सदस्यों के परिवार को सदस्य की आकस्मिक
//                 मृत्यु की स्थिति में, निर्धारित नियमों एवं आवश्यक सत्यापन के
//                 पश्चात, समुदाय के अन्य सक्रिय सदस्यों के स्वैच्छिक सहयोग के
//                 माध्यम से आर्थिक सहायता पहुँचाने का प्रयास किया जाता है।
//               </p>


//               {/* Paragraph 3 */}
//               <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
//                 हमारा विश्वास है कि एक व्यक्ति का छोटा सहयोग, जब हजारों लोग
//                 मिलकर करें, तो किसी परिवार के लिए बहुत बड़ा सहारा बन सकता है।
//               </p>


//               {/* Paragraph 4 */}
//               <p className="mt-5 text-justify text-sm leading-7 text-[var(--ljka-text)] sm:mt-6 sm:text-base sm:leading-8">
//                 इसी सामाजिक भावना को आगे बढ़ाते हुए संस्था भविष्य में उपलब्ध
//                 संसाधनों के अनुसार शिक्षा, स्वास्थ्य, जरूरतमंदों की सहायता,
//                 पर्यावरण संरक्षण, आपदा राहत तथा अन्य जनकल्याणकारी कार्यों में
//                 भी योगदान देने का प्रयास करेगी।
//               </p>


//               {/* Commitment */}
//               <div className="mt-7 rounded-r-[var(--ljka-radius-md)] border-l-4 border-[var(--ljka-gold)] bg-[var(--ljka-gold-light)] px-5 py-4 sm:mt-8 sm:px-6 sm:py-5">

//                 <p className="text-sm font-semibold leading-7 text-[var(--ljka-primary)] sm:text-base sm:leading-8">
//                   हमारा संकल्प —
//                   <span className="font-medium text-[var(--ljka-text)]">
//                     {" "}कठिन समय में किसी परिवार को अकेला न छोड़ना और सहयोग की
//                     भावना को एक संगठित सामाजिक प्रयास में बदलना।
//                   </span>
//                 </p>

//               </div>

//             </div>
//           </div>


//           {/* Read More */}
//           <div className="mt-6 text-center">
//             <button
//               type="button"
//               onClick={() => navigate("/about")}
//               className="
//           inline-flex
//           items-center
//           gap-2
//           rounded-full
//           border
//           border-[var(--ljka-primary)]
//           px-6
//           py-2.5
//           text-sm
//           font-semibold
//           text-[var(--ljka-primary)]
//           transition
//           duration-200
//           hover:bg-[var(--ljka-primary)]
//           hover:text-white
//         "
//             >
//               Know More
//               <span aria-hidden="true">→</span>
//             </button>
//           </div>

//         </div>
//       </section>

//          {/* =========================================================
//           KANYADAN SAHYOG SAHAYTA
//           ========================================================= */}
//       <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)] py-14 sm:py-16 lg:py-20">
//         <div className="pointer-events-none absolute -left-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
//           <div className="overflow-hidden rounded-[var(--ljka-radius-lg)] border border-[var(--ljka-border)] bg-white shadow-[var(--ljka-shadow-md)]">
//             <div className="grid lg:grid-cols-[1.15fr_.85fr]">
//               <div className="p-6 sm:p-9 lg:p-11">
//                 <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ljka-gold-light)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
//                   <FaHandHoldingHeart className="text-[var(--ljka-gold-dark)]" />
//                   Collective support initiative
//                 </div>

//                 <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--ljka-primary)] sm:text-4xl">
//                   Kanyadan Sahyog Sahayta
//                 </h2>

//                 <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-text)] sm:text-base sm:leading-8">
//                   Once the LJKA community reaches <strong>25,000 members</strong>,
//                   Kanyadan Sahayata will begin. During the marriage of any Kanya,
//                   every member will contribute <strong>₹20</strong> as collective
//                   Sahyog.
//                 </p>

//                 <p className="mt-4 text-sm font-semibold text-[var(--ljka-gold-dark)] sm:text-base">
//                   सेवा परमो धर्मः
//                 </p>

//                 <button
//                   type="button"
//                   onClick={() => navigate("/register")}
//                   className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]"
//                 >
//                   Join the LJKA Community
//                   <FaArrowRight className="transition-transform group-hover:translate-x-1" />
//                 </button>
//               </div>

//               <div className="flex items-center justify-center border-t border-[var(--ljka-border-light)] bg-[var(--ljka-primary)] p-7 text-center lg:border-l lg:border-t-0 sm:p-10">
//                 <div>
//                   <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
//                     Support from each member
//                   </p>
//                   <p className="mt-3 text-6xl font-bold tracking-tighter text-[var(--ljka-gold-light)] sm:text-7xl">
//                     ₹20
//                   </p>
//                   <div className="mx-auto mt-5 h-px w-20 bg-[var(--ljka-gold)]/60" />
//                   <p className="mx-auto mt-5 max-w-xs text-sm leading-6 text-white/85">
//                     Small individual support, meaningful help for a Kanya&apos;s marriage.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>



//       {/* =========================================================
//     OUR MISSION
// ========================================================= */}

//       <section className="relative overflow-hidden bg-[var(--ljka-bg)] py-16 sm:py-20 lg:py-24">

//         {/* Soft background decoration */}
//         <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[var(--ljka-primary)]/[0.035] blur-3xl" />

//         <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[var(--ljka-gold)]/[0.06] blur-3xl" />


//         <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

//           <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">


//             {/* =====================================================
//           IMAGE
//       ===================================================== */}

//             <div className="relative">

//               {/* Gold accent */}
//               <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-[var(--ljka-gold)] sm:-left-4 sm:-top-4" />

//               <div className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-3xl border-b-2 border-r-2 border-[var(--ljka-gold)] sm:-bottom-4 sm:-right-4" />


//               <div className="relative overflow-hidden rounded-2xl border border-[var(--ljka-border)] bg-white p-2 shadow-[var(--ljka-shadow-lg)]">

//                 <img
//                   src="/img/Mission image.png"
//                   alt="LJKA community and mutual support"
//                   className="h-[280px] w-full rounded-xl object-cover sm:h-[360px] lg:h-[440px]"
//                 />

//                 {/* Image overlay */}
//                 <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[var(--ljka-primary)]/90 px-5 py-4 backdrop-blur-md">

//                   <p
//                     className="text-lg font-bold text-white"
//                     style={{
//                       fontFamily: "'Noto Serif Devanagari', serif",
//                     }}
//                   >
//                     सेवा परमो धर्मः
//                   </p>

//                   <p className="mt-0.5 text-xs font-medium text-white/70">
//                     Service is the Highest Duty
//                   </p>

//                 </div>

//               </div>

//             </div>


//             {/* =====================================================
//           CONTENT
//       ===================================================== */}

//             <div>

//               {/* Eyebrow */}
//               <div className="mb-4 flex items-center gap-3">

//                 <span className="h-[2px] w-8 rounded-full bg-[var(--ljka-gold)]" />

//                 <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ljka-gold-dark)]">
//                   Our Mission
//                 </span>

//               </div>


//               {/* Heading */}
//               <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-[44px]">
//                 Standing Together When
//                 <span className="text-[var(--ljka-gold-dark)]">
//                   {" "}Support Matters Most
//                 </span>
//               </h2>


//               {/* Description */}
//               <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//                 LJKA's mission is to build a trusted community where members
//                 stand together through mutual support, collective responsibility
//                 and humanity. We believe that no family should have to face a
//                 difficult time alone.
//               </p>

//               <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//                 Through a structured community network, transparent processes and
//                 a shared sense of responsibility, LJKA aims to create meaningful
//                 support for members and their families when it is needed most.
//               </p>


//               {/* =================================================
//             MISSION POINTS
//         ================================================= */}

//               <div className="mt-7 grid gap-4 sm:grid-cols-2">

//                 <MissionPoint
//                   title="Community First"
//                   text="Building a connected community where members stand by one another."
//                 />

//                 <MissionPoint
//                   title="Mutual Support"
//                   text="Creating a system of collective responsibility and assistance."
//                 />

//                 <MissionPoint
//                   title="Trust & Transparency"
//                   text="Following clear processes with responsibility and accountability."
//                 />

//                 <MissionPoint
//                   title="Humanity"
//                   text="Keeping compassion and service at the heart of every effort."
//                 />

//               </div>


//               {/* =================================================
//             CTA
//         ================================================= */}

//               <div className="mt-8">

//                 <Link
//                   to="/about"
//                   className="group inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white shadow-[var(--ljka-shadow-sm)] transition-all duration-300 hover:bg-[var(--ljka-primary-dark)] hover:shadow-[var(--ljka-shadow-md)]"
//                 >
//                   Learn More About LJKA

//                   <FaArrowRight className="text-[11px] transition-transform duration-300 group-hover:translate-x-1" />
//                 </Link>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           HOW LJKA WORKS
//           ========================================================= */}

//       <section className="border-y border-[var(--ljka-border-light)] bg-white py-20 sm:py-24">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="max-w-2xl">
//             <SectionLabel text="HOW IT WORKS" />

//             <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
//               A simple and responsible process.
//             </h2>

//             <p className="mt-4 text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               From becoming a member to participating in the LJKA community,
//               the focus remains on clarity, responsibility and trust.
//             </p>
//           </div>


//           <div className="mt-12 grid gap-5 md:grid-cols-3">

//             <ProcessCard
//               number="01"
//               icon={<FaUsers />}
//               title="Become a Member"
//               text="Register and complete the required membership information."
//             />

//             <ProcessCard
//               number="02"
//               icon={<FaUserCheck />}
//               title="Complete Verification"
//               text="Required information is reviewed through the appropriate process."
//             />

//             <ProcessCard
//               number="03"
//               icon={<FaHeart />}
//               title="Be Part of the Community"
//               text="Participate responsibly in the LJKA community and its initiatives."
//             />

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           TRUST & RESPONSIBILITY
//           ========================================================= */}

//       <section className="bg-white py-20 sm:py-24">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">

//             <div>

//               <SectionLabel text="TRUST & RESPONSIBILITY" />

//               <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
//                 Built with a responsible approach.
//               </h2>

//               <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//                 Important membership and support-related processes are designed
//                 around review, verification and community accountability.
//               </p>

//               <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-bg)] px-4 py-3">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//                   <FaLock />
//                 </div>

//                 <div>
//                   <p className="text-xs font-bold text-[var(--ljka-text)]">
//                     Responsible process
//                   </p>

//                   <p className="mt-0.5 text-[10px] text-[var(--ljka-muted)]">
//                     Verification before important support decisions
//                   </p>
//                 </div>

//               </div>

//             </div>


//             <div className="grid gap-4 sm:grid-cols-2">

//               <TrustCard
//                 icon={<FaUserCheck />}
//                 title="Member Verification"
//                 text="Membership information can be reviewed through the required process."
//               />

//               <TrustCard
//                 icon={<FaFileAlt />}
//                 title="Document Review"
//                 text="Required documents can be reviewed for relevant cases."
//               />

//               <TrustCard
//                 icon={<FaShieldAlt />}
//                 title="Nominee Verification"
//                 text="Relevant nominee and banking details can be checked before release."
//               />

//               <TrustCard
//                 icon={<FaCheckCircle />}
//                 title="Clear Process"
//                 text="The focus remains on responsible handling and accountability."
//               />

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           FINAL CTA
//           ========================================================= */}

//       <section className="bg-[var(--ljka-bg)] py-20 sm:py-24 lg:py-28">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="relative overflow-hidden rounded-[30px] border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] px-6 py-14 text-center sm:px-10 sm:py-16">

//             <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

//             <div className="relative mx-auto max-w-2xl">

//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lg text-[var(--ljka-primary)] shadow-[var(--ljka-shadow-sm)]">
//                 <FaHeart />
//               </div>

//               <h2 className="mt-6 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl">
//                 Become part of the
//                 <span className="block text-[var(--ljka-primary)]">
//                   LJKA community.
//                 </span>
//               </h2>

//               <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//                 Join a growing community focused on responsibility, collective
//                 support and a better future together.
//               </p>

//               <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

//                 <button
//                   type="button"
//                   onClick={() => navigate("/register")}
//                   className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ljka-primary-dark)]"
//                 >
//                   Become a Member
//                   <FaArrowRight />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => navigate("/about")}
//                   className="inline-flex items-center justify-center rounded-lg border border-[var(--ljka-border)] bg-white px-5 py-3 text-sm font-bold text-[var(--ljka-text)] transition hover:border-[var(--ljka-primary)] hover:text-[var(--ljka-primary)]"
//                 >
//                   Learn More
//                 </button>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// };


// /* =============================================================
//    REUSABLE COMPONENTS
//    ============================================================= */

// const SectionLabel = ({ text }) => (
//   <div className="flex items-center gap-2">
//     <span className="h-1.5 w-1.5 rounded-full bg-[var(--ljka-gold)]" />
//     <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ljka-primary)]">
//       {text}
//     </span>
//   </div>
// );


// const QuickAction = ({ icon, title, text, onClick }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     className="group flex items-center gap-4 px-5 py-6 text-left transition hover:bg-[var(--ljka-primary-bg)] sm:px-7"
//   >
//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
//       {icon}
//     </div>

//     <div className="min-w-0">
//       <p className="text-sm font-bold text-[var(--ljka-text)]">
//         {title}
//       </p>

//       <p className="mt-1 text-xs text-[var(--ljka-muted)]">
//         {text}
//       </p>
//     </div>

//     <FaArrowRight className="ml-auto shrink-0 text-xs text-[var(--ljka-gold)] transition-transform group-hover:translate-x-1" />
//   </button>
// );


// const InfoRow = ({ icon, title, text }) => (
//   <div className="flex gap-4 rounded-2xl border border-[var(--ljka-border-light)] p-4 transition hover:border-[var(--ljka-border)] hover:shadow-[var(--ljka-shadow-sm)]">

//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//       {icon}
//     </div>

//     <div>
//       <h3 className="text-sm font-bold text-[var(--ljka-text)]">
//         {title}
//       </h3>

//       <p className="mt-1.5 text-xs leading-6 text-[var(--ljka-muted)]">
//         {text}
//       </p>
//     </div>

//   </div>
// );


// const ProcessCard = ({ number, icon, title, text }) => (
//   <div className="group rounded-[22px] border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--ljka-shadow-md)]">

//     <div className="flex items-center justify-between">

//       <span className="text-xs font-bold text-[var(--ljka-gold-dark)]">
//         {number}
//       </span>

//       <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
//         {icon}
//       </div>

//     </div>

//     <h3 className="mt-6 text-lg font-bold text-[var(--ljka-text)]">
//       {title}
//     </h3>

//     <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//       {text}
//     </p>

//   </div>
// );


// const TrustCard = ({ icon, title, text }) => (
//   <div className="group rounded-[22px] border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--ljka-shadow-sm)]">

//     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--ljka-primary)] shadow-sm">
//       {icon}
//     </div>

//     <h3 className="mt-5 text-sm font-bold text-[var(--ljka-text)]">
//       {title}
//     </h3>

//     <p className="mt-2 text-xs leading-6 text-[var(--ljka-muted)]">
//       {text}
//     </p>

//   </div>
// );


// export default Home;
