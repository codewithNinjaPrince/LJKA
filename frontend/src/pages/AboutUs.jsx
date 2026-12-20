import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

import {
  FaArrowRight,
  FaUsers,
  FaHeart,
  FaHandHoldingHeart,
  FaShieldAlt,
  FaUserCheck,
  FaFileAlt,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";

// ======================================================
// ABOUT US PAGE CONTENT
// English and Hindi translations
// ======================================================

const ABOUT_CONTENT = {
  en: {
    // HERO
    heroLabel: "ABOUT LAKHDATAR JEEVAN KALYAN ASSOCIATION",
    heroTitle: "A community built on",
    heroHighlight: "trust, humanity & support.",

    heroDescription:
      "Lakhdatar Jeevan Kalyan Association is a community-driven organization created with a simple belief — when people come together with responsibility and compassion, they can support one another when it matters most.",

    becomeMember: "Become a Member",
    viewNiyamawali: "View Niyamawali",

    mutualSupport: "Mutual Support",
    mutualSupportSubtitle: "Together for a stronger community",

    heroPoints: [
      "A community of participating members",
      "Structured membership and verification",
      "Responsible and transparent processes",
    ],

    // QUICK STATS
    stats: [
      {
        title: "Community",
        text: "People connected by a common purpose",
      },
      {
        title: "Mutual Support",
        text: "Standing together when support is needed",
      },
      {
        title: "Responsibility",
        text: "Rules, verification and accountable processes",
      },
    ],

    // WHO WE ARE
    whoLabel: "WHO WE ARE",
    whoTitle: "More than a membership.",
    whoHighlight: "A shared responsibility.",

    whoIntro:
      "LJKA brings individuals together through a structured community-based support system.",

    whoParagraphs: [
      "The association is built around mutual cooperation, humanity and collective responsibility. Membership is not simply about becoming part of a list — it means participating in a community where every member has a role to play.",

      "In eligible situations, the community can come together to provide voluntary financial assistance to the family or registered nominee of a member, subject to the organization's rules, verification and eligibility requirements.",

      "Alongside mutual support, LJKA also seeks to contribute to wider social welfare activities and initiatives that benefit society.",
    ],

    // OUR PURPOSE
    purposeLabel: "OUR PURPOSE",
    purposeTitle: "Why LJKA exists",

    purposeDescription:
      "The strength of a community is measured not only by how many people belong to it, but by how responsibly those people stand together.",

    purposes: [
      {
        title: "Humanity",
        text: "To create a community where compassion and concern for one another remain at the heart of participation.",
      },
      {
        title: "Mutual Support",
        text: "To facilitate community-based voluntary assistance for eligible members and their registered beneficiaries.",
      },
      {
        title: "Social Welfare",
        text: "To participate in meaningful welfare initiatives that can contribute toward a better and more supportive society.",
      },
    ],

    // OUR APPROACH
    approachLabel: "OUR APPROACH",
    approachTitle: "Simple for members.",
    approachHighlight: "Responsible for everyone.",

    approachDescription:
      "LJKA follows a defined process so that membership, participation and support cases are handled with clarity.",

    steps: [
      {
        title: "Become a Member",
        text: "Register with the required information and complete the prescribed membership process.",
      },
      {
        title: "Complete Verification",
        text: "Required personal information and documents are reviewed as part of the organization's verification process.",
      },
      {
        title: "Participate",
        text: "Members participate in the community support system according to the applicable rules.",
      },
      {
        title: "Support Eligible Cases",
        text: "When an eligible case arises, members may contribute voluntarily through the official process.",
      },
    ],

    // TRUST AND TRANSPARENCY
    trustTitle: "Trust needs",
    trustHighlight: "transparency.",

    trustDescription:
      "Our processes are designed around clear rules, proper verification and responsible handling of member information and support cases.",

    trustPoints: [
      {
        title: "Clear Rules",
        text: "Membership and support are governed by defined rules and procedures.",
      },
      {
        title: "Verification",
        text: "Support claims require appropriate documentation and verification before final processing.",
      },
      {
        title: "Official Channels",
        text: "Members are encouraged to use only the official payment and communication channels published by LJKA.",
      },
      {
        title: "Member Privacy",
        text: "Personal information is used for legitimate organizational purposes such as membership management, verification and claim processing.",
      },
    ],

    readNiyamawali: "Read the complete Niyamawali",

    // IMPORTANT NOTE
    importantLabel: "IMPORTANT TO UNDERSTAND",

    importantTitle:
      "LJKA is based on mutual community support.",

    importantDescription:
      "The association's death-assistance mechanism is based on mutual voluntary community support. It is not an insurance policy, investment scheme or guaranteed death-benefit plan. Assistance depends on eligibility, verification, member participation, actual contributions received and the applicable organizational rules.",

    understandRules: "Understand the Rules",

    // FINAL CTA
    ctaTitle: "Be a part of a community",
    ctaHighlight: "built on humanity.",

    ctaDescription:
      "Learn about LJKA, understand the rules and become part of a community that believes in standing together.",

    joinLJKA: "Join LJKA",
    viewMembers: "View Members",
  },

  hi: {
    // HERO
    heroLabel: "लखदातार जीवन कल्याण एसोसिएशन के बारे में",
    heroTitle: "एक ऐसा समाज जो बना है",
    heroHighlight: "विश्वास, मानवता और सहयोग से।",

    heroDescription:
      "लखदातार जीवन कल्याण एसोसिएशन एक समाज-आधारित संस्था है, जिसकी स्थापना इस विश्वास के साथ की गई है कि जब लोग जिम्मेदारी और संवेदनशीलता के साथ एकजुट होते हैं, तो वे कठिन समय में एक-दूसरे का सहारा बन सकते हैं।",

    becomeMember: "सदस्य बनें",
    viewNiyamawali: "नियमावली देखें",

    mutualSupport: "पारस्परिक सहयोग",
    mutualSupportSubtitle: "एक मजबूत समाज के लिए एकजुट",

    heroPoints: [
      "सक्रिय सदस्यों का एक संगठित समाज",
      "व्यवस्थित सदस्यता एवं सत्यापन",
      "जिम्मेदार और पारदर्शी प्रक्रियाएँ",
    ],

    // QUICK STATS
    stats: [
      {
        title: "समुदाय",
        text: "एक समान उद्देश्य से जुड़े लोग",
      },
      {
        title: "पारस्परिक सहयोग",
        text: "आवश्यकता के समय एक-दूसरे का साथ",
      },
      {
        title: "जिम्मेदारी",
        text: "नियम, सत्यापन और जवाबदेह प्रक्रियाएँ",
      },
    ],

    // WHO WE ARE
    whoLabel: "हमारा परिचय",
    whoTitle: "सिर्फ एक सदस्यता नहीं।",
    whoHighlight: "एक साझा जिम्मेदारी।",

    whoIntro:
      "LJKA एक व्यवस्थित समाज-आधारित सहयोग व्यवस्था के माध्यम से लोगों को एक साथ जोड़ता है।",

    whoParagraphs: [
      "यह संस्था आपसी सहयोग, मानवता और सामूहिक जिम्मेदारी के सिद्धांतों पर आधारित है। सदस्यता का अर्थ केवल किसी सूची में नाम जोड़ना नहीं है, बल्कि ऐसे समाज का हिस्सा बनना है, जहाँ प्रत्येक सदस्य की एक महत्वपूर्ण भूमिका है।",

      "पात्र परिस्थितियों में समाज के सदस्य संस्था के नियमों, सत्यापन और पात्रता की शर्तों के अधीन किसी सदस्य के परिवार या पंजीकृत नामांकित व्यक्ति को स्वैच्छिक आर्थिक सहायता प्रदान करने के लिए एकजुट हो सकते हैं।",

      "पारस्परिक सहयोग के साथ-साथ LJKA व्यापक सामाजिक कल्याण की गतिविधियों और समाज के हित में की जाने वाली पहलों में भी योगदान देने का प्रयास करता है।",
    ],

    // OUR PURPOSE
    purposeLabel: "हमारा उद्देश्य",
    purposeTitle: "LJKA की आवश्यकता क्यों है?",

    purposeDescription:
      "किसी समाज की शक्ति केवल इस बात से नहीं मापी जाती कि उसमें कितने लोग जुड़े हैं, बल्कि इस बात से भी मापी जाती है कि वे कितनी जिम्मेदारी से एक-दूसरे का साथ देते हैं।",

    purposes: [
      {
        title: "मानवता",
        text: "एक ऐसे समाज का निर्माण करना, जहाँ संवेदना, करुणा और एक-दूसरे की चिंता प्रत्येक प्रयास का आधार हो।",
      },
      {
        title: "पारस्परिक सहयोग",
        text: "पात्र सदस्यों और उनके पंजीकृत लाभार्थियों के लिए समाज के माध्यम से स्वैच्छिक सहयोग उपलब्ध कराने का प्रयास करना।",
      },
      {
        title: "समाज कल्याण",
        text: "ऐसी जनकल्याणकारी पहलों में भाग लेना, जो एक बेहतर और सहयोगपूर्ण समाज के निर्माण में योगदान दें।",
      },
    ],

    // OUR APPROACH
    approachLabel: "हमारी कार्यप्रणाली",
    approachTitle: "सदस्यों के लिए सरल।",
    approachHighlight: "सभी के लिए जिम्मेदार।",

    approachDescription:
      "LJKA एक निर्धारित प्रक्रिया का पालन करता है, जिससे सदस्यता, सहभागिता और सहायता से जुड़े मामलों का संचालन स्पष्टता के साथ किया जा सके।",

    steps: [
      {
        title: "सदस्य बनें",
        text: "आवश्यक जानकारी के साथ पंजीकरण करें और निर्धारित सदस्यता प्रक्रिया पूरी करें।",
      },
      {
        title: "सत्यापन पूरा करें",
        text: "संस्था की सत्यापन प्रक्रिया के अंतर्गत आवश्यक व्यक्तिगत जानकारी और दस्तावेजों की जाँच की जाती है।",
      },
      {
        title: "सहभागिता करें",
        text: "सदस्य लागू नियमों के अनुसार सामाजिक सहयोग व्यवस्था में भाग लेते हैं।",
      },
      {
        title: "पात्र मामलों में सहयोग",
        text: "किसी पात्र मामले के सामने आने पर सदस्य आधिकारिक प्रक्रिया के माध्यम से स्वेच्छा से सहयोग कर सकते हैं।",
      },
    ],

    // TRUST AND TRANSPARENCY
    trustTitle: "विश्वास के लिए जरूरी है",
    trustHighlight: "पारदर्शिता।",

    trustDescription:
      "हमारी प्रक्रियाएँ स्पष्ट नियमों, उचित सत्यापन तथा सदस्यों की जानकारी और सहायता से जुड़े मामलों के जिम्मेदार प्रबंधन पर आधारित हैं।",

    trustPoints: [
      {
        title: "स्पष्ट नियम",
        text: "सदस्यता और सहयोग का संचालन निर्धारित नियमों एवं प्रक्रियाओं के अनुसार किया जाता है।",
      },
      {
        title: "सत्यापन",
        text: "सहायता के दावों की अंतिम प्रक्रिया से पहले आवश्यक दस्तावेजों और जानकारी का सत्यापन किया जाता है।",
      },
      {
        title: "आधिकारिक माध्यम",
        text: "सदस्यों को केवल LJKA द्वारा प्रकाशित आधिकारिक भुगतान और संचार माध्यमों का उपयोग करने के लिए प्रोत्साहित किया जाता है।",
      },
      {
        title: "सदस्यों की गोपनीयता",
        text: "व्यक्तिगत जानकारी का उपयोग केवल सदस्यता प्रबंधन, सत्यापन और सहायता दावों की प्रक्रिया जैसे वैध संस्थागत उद्देश्यों के लिए किया जाता है।",
      },
    ],

    readNiyamawali: "संपूर्ण नियमावली पढ़ें",

    // IMPORTANT NOTE
    importantLabel: "महत्वपूर्ण जानकारी",

    importantTitle:
      "LJKA पारस्परिक सामाजिक सहयोग पर आधारित है।",

    importantDescription:
      "संस्था की मृत्यु सहायता व्यवस्था समाज के सदस्यों के पारस्परिक एवं स्वैच्छिक सहयोग पर आधारित है। यह कोई बीमा पॉलिसी, निवेश योजना या गारंटीकृत मृत्यु लाभ योजना नहीं है। सहायता पात्रता, सत्यापन, सदस्यों की सहभागिता, वास्तव में प्राप्त सहयोग राशि तथा संस्था के लागू नियमों पर निर्भर करती है।",

    understandRules: "नियमों को समझें",

    // FINAL CTA
    ctaTitle: "एक ऐसे समाज का हिस्सा बनें",
    ctaHighlight: "जो मानवता पर आधारित है।",

    ctaDescription:
      "LJKA के बारे में जानें, नियमावली को समझें और एक ऐसे समाज का हिस्सा बनें जो मिलकर एक-दूसरे का साथ देने में विश्वास रखता है।",

    joinLJKA: "LJKA से जुड़ें",
    viewMembers: "सदस्यों की सूची देखें",
  },
};

// ======================================================
// ABOUT US PAGE
// ======================================================

const AboutUs = () => {
  const { language } = useLanguage();

  const t = ABOUT_CONTENT[language] || ABOUT_CONTENT.hi;

  return (
    <main className="w-full overflow-hidden bg-[var(--ljka-bg)] text-[var(--ljka-text)]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)]">

        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[var(--ljka-primary)]/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1450px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

            {/* LEFT CONTENT */}
            <div className="max-w-3xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-border)] bg-white px-4 py-2 shadow-sm">

                <FaHeart className="text-xs text-[var(--ljka-gold-dark)]" />

                <span className="text-xs font-semibold tracking-wide text-[var(--ljka-primary)] sm:text-sm">
                  {t.heroLabel}
                </span>

              </div>

              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[var(--ljka-primary)] sm:text-5xl lg:text-6xl">
                {t.heroTitle}

                <span className="block text-[var(--ljka-gold-dark)]">
                  {t.heroHighlight}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base lg:text-lg">
                {t.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-[var(--ljka-text-on-primary)] shadow-md transition hover:bg-[var(--ljka-primary-dark)] hover:-translate-y-0.5"
                >
                  {t.becomeMember}
                  <FaArrowRight className="text-xs" />
                </Link>

                <Link
                  to="/niyamawali"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ljka-primary)] shadow-sm transition hover:border-[var(--ljka-border-gold)] hover:-translate-y-0.5"
                >
                  {t.viewNiyamawali}
                </Link>

              </div>

            </div>

            {/* RIGHT VISUAL */}
            <div className="hidden lg:block">

              <div className="relative mx-auto max-w-md">

                <div className="absolute -inset-5 rounded-[2rem] bg-[var(--ljka-gold)]/10 blur-2xl" />

                <div className="relative rounded-[2rem] border border-[var(--ljka-border)] bg-white p-8 shadow-[var(--ljka-shadow-lg)]">

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--ljka-primary-bg)] text-xl text-[var(--ljka-primary)]">
                      <FaHandHoldingHeart />
                    </div>

                    <div>
                      <p className="text-lg font-bold text-[var(--ljka-primary)]">
                        {t.mutualSupport}
                      </p>

                      <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                        {t.mutualSupportSubtitle}
                      </p>
                    </div>

                  </div>

                  <div className="my-8 h-px bg-[var(--ljka-border-light)]" />

                  <div className="space-y-5">

                    <HeroPoint
                      icon={<FaUsers />}
                      text={t.heroPoints[0]}
                    />

                    <HeroPoint
                      icon={<FaUserCheck />}
                      text={t.heroPoints[1]}
                    />

                    <HeroPoint
                      icon={<FaShieldAlt />}
                      text={t.heroPoints[2]}
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          QUICK STATS
      ========================================================= */}

      <section className="relative z-10 -mt-8 px-5 sm:px-8 lg:px-12">

        <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-2xl border border-[var(--ljka-border-light)] bg-white shadow-[var(--ljka-shadow-md)] sm:grid-cols-3">

          <MiniStat
            icon={<FaUsers />}
            title={t.stats[0].title}
            text={t.stats[0].text}
          />

          <MiniStat
            icon={<FaHandHoldingHeart />}
            title={t.stats[1].title}
            text={t.stats[1].text}
          />

          <MiniStat
            icon={<FaShieldAlt />}
            title={t.stats[2].title}
            text={t.stats[2].text}
          />

        </div>

      </section>

      {/* =========================================================
          WHO WE ARE
      ========================================================= */}

      <section className="bg-[var(--ljka-bg)] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto grid max-w-[1450px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">

          <div>

            <SectionLabel text={t.whoLabel} />

            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
              {t.whoTitle}

              <span className="block text-[var(--ljka-primary)]">
                {t.whoHighlight}
              </span>
            </h2>

            <div className="mt-6 h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />

          </div>

          <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-[var(--ljka-card)] p-7 shadow-[var(--ljka-shadow-sm)] sm:p-9">

            <p className="text-base font-semibold leading-7 text-[var(--ljka-primary)] sm:text-lg">
              {t.whoIntro}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">

              {t.whoParagraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          OUR PURPOSE
      ========================================================= */}

      <section className="bg-white py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

          <div className="mx-auto max-w-3xl text-center">

            <SectionLabel
              text={t.purposeLabel}
              centered
            />

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
              {t.purposeTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
              {t.purposeDescription}
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <PurposeCard
              number="01"
              icon={<FaHeart />}
              title={t.purposes[0].title}
              text={t.purposes[0].text}
            />

            <PurposeCard
              number="02"
              icon={<FaHandHoldingHeart />}
              title={t.purposes[1].title}
              text={t.purposes[1].text}
            />

            <PurposeCard
              number="03"
              icon={<FaUsers />}
              title={t.purposes[2].title}
              text={t.purposes[2].text}
            />

          </div>

        </div>

      </section>

      {/* =========================================================
          OUR APPROACH
      ========================================================= */}

      <section className="bg-[var(--ljka-primary-bg)] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">

            <div>

              <SectionLabel text={t.approachLabel} />

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
                {t.approachTitle}

                <span className="block text-[var(--ljka-primary)]">
                  {t.approachHighlight}
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
                {t.approachDescription}
              </p>

            </div>

            <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

              <ProcessStep
                number="01"
                icon={<FaUserCheck />}
                title={t.steps[0].title}
                text={t.steps[0].text}
              />

              <ProcessStep
                number="02"
                icon={<FaFileAlt />}
                title={t.steps[1].title}
                text={t.steps[1].text}
              />

              <ProcessStep
                number="03"
                icon={<FaUsers />}
                title={t.steps[2].title}
                text={t.steps[2].text}
              />

              <ProcessStep
                number="04"
                icon={<FaHandHoldingHeart />}
                title={t.steps[3].title}
                text={t.steps[3].text}
                last
              />

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          TRUST / TRANSPARENCY
      ========================================================= */}

      <section className="bg-white py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">

          <div className="overflow-hidden rounded-3xl border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] shadow-[var(--ljka-shadow-md)]">

            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

              {/* LEFT */}
              <div className="relative overflow-hidden bg-[var(--ljka-primary-bg)] p-8 sm:p-10 lg:p-12">

                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[var(--ljka-gold)]/10 blur-2xl" />

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-[var(--ljka-primary)] shadow-sm">
                  <FaShieldAlt />
                </div>

                <h3 className="relative mt-7 text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl">
                  {t.trustTitle}

                  <span className="block text-[var(--ljka-gold-dark)]">
                    {t.trustHighlight}
                  </span>
                </h3>

                <p className="relative mt-5 text-sm leading-7 text-[var(--ljka-muted)]">
                  {t.trustDescription}
                </p>

              </div>

              {/* RIGHT */}
              <div className="bg-white p-8 sm:p-10 lg:p-12">

                <div className="space-y-6">

                  {t.trustPoints.map((point, index) => (
                    <TrustPoint
                      key={index}
                      title={point.title}
                      text={point.text}
                    />
                  ))}

                </div>

                <Link
                  to="/niyamawali"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--ljka-primary)]"
                >
                  {t.readNiyamawali}

                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          IMPORTANT NOTE
      ========================================================= */}

      <section className="bg-[var(--ljka-bg)] py-16 sm:py-20">

        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">

          <div className="relative rounded-3xl border border-[var(--ljka-border)] bg-white p-7 shadow-[var(--ljka-shadow-sm)] sm:p-10">

            <FaQuoteLeft className="absolute right-7 top-7 text-3xl text-[var(--ljka-gold)]/20 sm:right-10 sm:top-10" />

            <SectionLabel text={t.importantLabel} />

            <h3 className="mt-4 max-w-2xl text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl">
              {t.importantTitle}
            </h3>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
              {t.importantDescription}
            </p>

            <Link
              to="/niyamawali"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-border-gold)]"
            >
              {t.understandRules}
              <FaArrowRight className="text-xs" />
            </Link>

          </div>

        </div>

      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}

      <section className="relative overflow-hidden bg-[var(--ljka-gradient-soft)]">

        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[var(--ljka-primary)]/5 blur-3xl" />

        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1450px] px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">

          <div className="mx-auto h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />

          <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
            {t.ctaTitle}

            <span className="block text-[var(--ljka-gold-dark)]">
              {t.ctaHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
            {t.ctaDescription}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-6 py-3.5 text-sm font-bold text-[var(--ljka-text-on-primary)] shadow-md transition hover:bg-[var(--ljka-primary-dark)] hover:-translate-y-0.5"
            >
              {t.joinLJKA}
              <FaArrowRight className="text-xs" />
            </Link>

            <Link
              to="/user-list"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ljka-primary)] shadow-sm transition hover:border-[var(--ljka-border-gold)] hover:-translate-y-0.5"
            >
              {t.viewMembers}
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

const SectionLabel = ({ text, centered = false }) => (
  <div
    className={`inline-flex items-center gap-2 ${
      centered ? "justify-center" : ""
    }`}
  >
    <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />

    <span className="text-xs font-bold tracking-[0.18em] text-[var(--ljka-primary)]">
      {text}
    </span>
  </div>
);

const HeroPoint = ({ icon, text }) => (
  <div className="flex items-center gap-4">

    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)]">
      {icon}
    </div>

    <p className="text-sm text-[var(--ljka-text)]">
      {text}
    </p>

  </div>
);

const MiniStat = ({ icon, title, text }) => (
  <div className="flex items-center gap-4 p-5 sm:p-6">

    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
      {icon}
    </div>

    <div>
      <h3 className="text-sm font-bold text-[var(--ljka-primary)]">
        {title}
      </h3>

      <p className="mt-1 text-xs leading-5 text-[var(--ljka-muted)]">
        {text}
      </p>
    </div>

  </div>
);

const PurposeCard = ({ number, icon, title, text }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-[var(--ljka-border-light)] bg-[var(--ljka-card)] p-7 shadow-[var(--ljka-shadow-sm)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--ljka-shadow-md)]">

    <span className="absolute right-6 top-5 text-5xl font-black text-[var(--ljka-primary)]/[0.04]">
      {number}
    </span>

    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-lg text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
      {icon}
    </div>

    <h3 className="mt-6 text-xl font-bold text-[var(--ljka-primary)]">
      {title}
    </h3>

    <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
      {text}
    </p>

  </div>
);

const ProcessStep = ({
  number,
  icon,
  title,
  text,
  last = false,
}) => (
  <div
    className={`flex gap-5 ${
      !last
        ? "mb-7 border-b border-[var(--ljka-border-light)] pb-7"
        : ""
    }`}
  >

    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)]">
      {icon}
    </div>

    <div className="flex-1">

      <div className="flex items-center gap-3">

        <span className="text-[10px] font-bold tracking-widest text-[var(--ljka-gold-dark)]">
          {number}
        </span>

        <h3 className="text-base font-bold text-[var(--ljka-primary)] sm:text-lg">
          {title}
        </h3>

      </div>

      <p className="mt-2 text-sm leading-6 text-[var(--ljka-muted)]">
        {text}
      </p>

    </div>

  </div>
);

const TrustPoint = ({ title, text }) => (
  <div className="flex gap-4">

    <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ljka-gold-light)] text-xs text-[var(--ljka-primary)]">
      <FaCheckCircle />
    </div>

    <div>

      <h4 className="text-sm font-bold text-[var(--ljka-primary)]">
        {title}
      </h4>

      <p className="mt-1 text-sm leading-6 text-[var(--ljka-muted)]">
        {text}
      </p>

    </div>

  </div>
);

export default AboutUs;


// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   FaArrowRight,
//   FaUsers,
//   FaHeart,
//   FaHandHoldingHeart,
//   FaShieldAlt,
//   FaUserCheck,
//   FaFileAlt,
//   FaCheckCircle,
//   FaQuoteLeft,
// } from "react-icons/fa";

// const AboutUs = () => {
//   return (
//     <main className="w-full overflow-hidden bg-[var(--ljka-bg)] text-[var(--ljka-text)]">

//       {/* =========================================================
//           HERO
//       ========================================================= */}
//       <section className="relative overflow-hidden bg-[var(--ljka-primary-bg)]">

//         {/* Decorative background */}
//         <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />
//         <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[var(--ljka-primary)]/5 blur-3xl" />

//         <div className="relative mx-auto max-w-[1450px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

//           <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

//             {/* LEFT CONTENT */}
//             <div className="max-w-3xl">

//               <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-border)] bg-white px-4 py-2 shadow-sm">
//                 <FaHeart className="text-xs text-[var(--ljka-gold-dark)]" />

//                 <span className="text-xs font-semibold tracking-wide text-[var(--ljka-primary)] sm:text-sm">
//                   ABOUT LAKHDATAR JEEVAN KALYAN ASSOCIATION
//                 </span>
//               </div>

//               <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[var(--ljka-primary)] sm:text-5xl lg:text-6xl">
//                 A community built on
//                 <span className="block text-[var(--ljka-gold-dark)]">
//                   trust, humanity & support.
//                 </span>
//               </h1>

//               <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base lg:text-lg">
//                 Lakhdatar Jeevan Kalyan Association is a community-driven
//                 organization created with a simple belief — when people come
//                 together with responsibility and compassion, they can support
//                 one another when it matters most.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">

//                 <Link
//                   to="/register"
//                   className="inline-flex items-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-[var(--ljka-text-on-primary)] shadow-md transition hover:bg-[var(--ljka-primary-dark)] hover:-translate-y-0.5"
//                 >
//                   Become a Member
//                   <FaArrowRight className="text-xs" />
//                 </Link>

//                 <Link
//                   to="/niyamawali"
//                   className="inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ljka-primary)] shadow-sm transition hover:border-[var(--ljka-border-gold)] hover:-translate-y-0.5"
//                 >
//                   View Niyamawali
//                 </Link>

//               </div>
//             </div>


//             {/* RIGHT VISUAL */}
//             <div className="hidden lg:block">

//               <div className="relative mx-auto max-w-md">

//                 <div className="absolute -inset-5 rounded-[2rem] bg-[var(--ljka-gold)]/10 blur-2xl" />

//                 <div className="relative rounded-[2rem] border border-[var(--ljka-border)] bg-white p-8 shadow-[var(--ljka-shadow-lg)]">

//                   <div className="flex items-center gap-4">

//                     <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--ljka-primary-bg)] text-xl text-[var(--ljka-primary)]">
//                       <FaHandHoldingHeart />
//                     </div>

//                     <div>
//                       <p className="text-lg font-bold text-[var(--ljka-primary)]">
//                         Mutual Support
//                       </p>

//                       <p className="mt-1 text-sm text-[var(--ljka-muted)]">
//                         Together for a stronger community
//                       </p>
//                     </div>

//                   </div>

//                   <div className="my-8 h-px bg-[var(--ljka-border-light)]" />

//                   <div className="space-y-5">

//                     <HeroPoint
//                       icon={<FaUsers />}
//                       text="A community of participating members"
//                     />

//                     <HeroPoint
//                       icon={<FaUserCheck />}
//                       text="Structured membership and verification"
//                     />

//                     <HeroPoint
//                       icon={<FaShieldAlt />}
//                       text="Responsible and transparent processes"
//                     />

//                   </div>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>


//       {/* =========================================================
//           QUICK STATS
//       ========================================================= */}
//       <section className="relative z-10 -mt-8 px-5 sm:px-8 lg:px-12">

//         <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-2xl border border-[var(--ljka-border-light)] bg-white shadow-[var(--ljka-shadow-md)] sm:grid-cols-3">

//           <MiniStat
//             icon={<FaUsers />}
//             title="Community"
//             text="People connected by a common purpose"
//           />

//           <MiniStat
//             icon={<FaHandHoldingHeart />}
//             title="Mutual Support"
//             text="Standing together when support is needed"
//           />

//           <MiniStat
//             icon={<FaShieldAlt />}
//             title="Responsibility"
//             text="Rules, verification and accountable processes"
//           />

//         </div>

//       </section>


//       {/* =========================================================
//           WHO WE ARE
//       ========================================================= */}
//       <section className="bg-[var(--ljka-bg)] py-20 sm:py-24 lg:py-28">

//         <div className="mx-auto grid max-w-[1450px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">

//           <div>

//             <SectionLabel text="WHO WE ARE" />

//             <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
//               More than a membership.
//               <span className="block text-[var(--ljka-primary)]">
//                 A shared responsibility.
//               </span>
//             </h2>

//             <div className="mt-6 h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />

//           </div>


//           <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-[var(--ljka-card)] p-7 shadow-[var(--ljka-shadow-sm)] sm:p-9">

//             <p className="text-base font-semibold leading-7 text-[var(--ljka-primary)] sm:text-lg">
//               LJKA brings individuals together through a structured
//               community-based support system.
//             </p>

//             <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">

//               <p>
//                 The association is built around mutual cooperation,
//                 humanity and collective responsibility. Membership is not
//                 simply about becoming part of a list — it means participating
//                 in a community where every member has a role to play.
//               </p>

//               <p>
//                 In eligible situations, the community can come together to
//                 provide voluntary financial assistance to the family or
//                 registered nominee of a member, subject to the organization's
//                 rules, verification and eligibility requirements.
//               </p>

//               <p>
//                 Alongside mutual support, LJKA also seeks to contribute to
//                 wider social welfare activities and initiatives that benefit
//                 society.
//               </p>

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           OUR PURPOSE
//       ========================================================= */}
//       <section className="bg-white py-20 sm:py-24 lg:py-28">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="mx-auto max-w-3xl text-center">

//             <SectionLabel text="OUR PURPOSE" centered />

//             <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
//               Why LJKA exists
//             </h2>

//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               The strength of a community is measured not only by how many
//               people belong to it, but by how responsibly those people stand
//               together.
//             </p>

//           </div>


//           <div className="mt-14 grid gap-6 md:grid-cols-3">

//             <PurposeCard
//               number="01"
//               icon={<FaHeart />}
//               title="Humanity"
//               text="To create a community where compassion and concern for one another remain at the heart of participation."
//             />

//             <PurposeCard
//               number="02"
//               icon={<FaHandHoldingHeart />}
//               title="Mutual Support"
//               text="To facilitate community-based voluntary assistance for eligible members and their registered beneficiaries."
//             />

//             <PurposeCard
//               number="03"
//               icon={<FaUsers />}
//               title="Social Welfare"
//               text="To participate in meaningful welfare initiatives that can contribute toward a better and more supportive society."
//             />

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           OUR APPROACH
//       ========================================================= */}
//       <section className="bg-[var(--ljka-primary-bg)] py-20 sm:py-24 lg:py-28">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">

//             <div>

//               <SectionLabel text="OUR APPROACH" />

//               <h2 className="mt-4 text-3xl font-bold leading-tight text-[var(--ljka-text)] sm:text-4xl lg:text-5xl">
//                 Simple for members.
//                 <span className="block text-[var(--ljka-primary)]">
//                   Responsible for everyone.
//                 </span>
//               </h2>

//               <p className="mt-5 max-w-md text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//                 LJKA follows a defined process so that membership,
//                 participation and support cases are handled with clarity.
//               </p>

//             </div>


//             <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

//               <ProcessStep
//                 number="01"
//                 icon={<FaUserCheck />}
//                 title="Become a Member"
//                 text="Register with the required information and complete the prescribed membership process."
//               />

//               <ProcessStep
//                 number="02"
//                 icon={<FaFileAlt />}
//                 title="Complete Verification"
//                 text="Required personal information and documents are reviewed as part of the organization's verification process."
//               />

//               <ProcessStep
//                 number="03"
//                 icon={<FaUsers />}
//                 title="Participate"
//                 text="Members participate in the community support system according to the applicable rules."
//               />

//               <ProcessStep
//                 number="04"
//                 icon={<FaHandHoldingHeart />}
//                 title="Support Eligible Cases"
//                 text="When an eligible case arises, members may contribute voluntarily through the official process."
//                 last
//               />

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           TRUST / TRANSPARENCY
//       ========================================================= */}
//       <section className="bg-white py-20 sm:py-24 lg:py-28">

//         <div className="mx-auto max-w-[1200px] px-5 sm:px-8">

//           <div className="overflow-hidden rounded-3xl border border-[var(--ljka-border-light)] bg-[var(--ljka-bg)] shadow-[var(--ljka-shadow-md)]">

//             <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

//               {/* LEFT */}
//               <div className="relative overflow-hidden bg-[var(--ljka-primary-bg)] p-8 sm:p-10 lg:p-12">

//                 <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[var(--ljka-gold)]/10 blur-2xl" />

//                 <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-[var(--ljka-primary)] shadow-sm">
//                   <FaShieldAlt />
//                 </div>

//                 <h3 className="relative mt-7 text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl">
//                   Trust needs
//                   <span className="block text-[var(--ljka-gold-dark)]">
//                     transparency.
//                   </span>
//                 </h3>

//                 <p className="relative mt-5 text-sm leading-7 text-[var(--ljka-muted)]">
//                   Our processes are designed around clear rules, proper
//                   verification and responsible handling of member information
//                   and support cases.
//                 </p>

//               </div>


//               {/* RIGHT */}
//               <div className="bg-white p-8 sm:p-10 lg:p-12">

//                 <div className="space-y-6">

//                   <TrustPoint
//                     title="Clear Rules"
//                     text="Membership and support are governed by defined rules and procedures."
//                   />

//                   <TrustPoint
//                     title="Verification"
//                     text="Support claims require appropriate documentation and verification before final processing."
//                   />

//                   <TrustPoint
//                     title="Official Channels"
//                     text="Members are encouraged to use only the official payment and communication channels published by LJKA."
//                   />

//                   <TrustPoint
//                     title="Member Privacy"
//                     text="Personal information is used for legitimate organizational purposes such as membership management, verification and claim processing."
//                   />

//                 </div>

//                 <Link
//                   to="/niyamawali"
//                   className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--ljka-primary)]"
//                 >
//                   Read the complete Niyamawali
//                   <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
//                 </Link>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           IMPORTANT NOTE
//       ========================================================= */}
//       <section className="bg-[var(--ljka-bg)] py-16 sm:py-20">

//         <div className="mx-auto max-w-[1100px] px-5 sm:px-8">

//           <div className="relative rounded-3xl border border-[var(--ljka-border)] bg-white p-7 shadow-[var(--ljka-shadow-sm)] sm:p-10">

//             <FaQuoteLeft className="absolute right-7 top-7 text-3xl text-[var(--ljka-gold)]/20 sm:right-10 sm:top-10" />

//             <SectionLabel text="IMPORTANT TO UNDERSTAND" />

//             <h3 className="mt-4 max-w-2xl text-2xl font-bold text-[var(--ljka-primary)] sm:text-3xl">
//               LJKA is based on mutual community support.
//             </h3>

//             <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//               The association's death-assistance mechanism is based on mutual
//               voluntary community support. It is not an insurance policy,
//               investment scheme or guaranteed death-benefit plan. Assistance
//               depends on eligibility, verification, member participation,
//               actual contributions received and the applicable organizational
//               rules.
//             </p>

//             <Link
//               to="/niyamawali"
//               className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--ljka-primary)] transition hover:border-[var(--ljka-border-gold)]"
//             >
//               Understand the Rules
//               <FaArrowRight className="text-xs" />
//             </Link>

//           </div>

//         </div>

//       </section>


//       {/* =========================================================
//           FINAL CTA
//       ========================================================= */}
//       <section className="relative overflow-hidden bg-[var(--ljka-gradient-soft)]">

//         <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[var(--ljka-primary)]/5 blur-3xl" />
//         <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[var(--ljka-gold)]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-[1450px] px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">

//           <div className="mx-auto h-1 w-16 rounded-full bg-[var(--ljka-gold)]" />

//           <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight text-[var(--ljka-primary)] sm:text-4xl lg:text-5xl">
//             Be a part of a community
//             <span className="block text-[var(--ljka-gold-dark)]">
//               built on humanity.
//             </span>
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--ljka-muted)] sm:text-base">
//             Learn about LJKA, understand the rules and become part of a
//             community that believes in standing together.
//           </p>

//           <div className="mt-8 flex flex-wrap justify-center gap-3">

//             <Link
//               to="/register"
//               className="inline-flex items-center gap-2 rounded-xl bg-[var(--ljka-primary)] px-6 py-3.5 text-sm font-bold text-[var(--ljka-text-on-primary)] shadow-md transition hover:bg-[var(--ljka-primary-dark)] hover:-translate-y-0.5"
//             >
//               Join LJKA
//               <FaArrowRight className="text-xs" />
//             </Link>

//             <Link
//               to="/user-list"
//               className="inline-flex items-center gap-2 rounded-xl border border-[var(--ljka-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ljka-primary)] shadow-sm transition hover:border-[var(--ljka-border-gold)] hover:-translate-y-0.5"
//             >
//               View Members
//             </Link>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// };


// /* =============================================================
//    COMPONENTS
// ============================================================= */

// const SectionLabel = ({ text, centered = false }) => (
//   <div
//     className={`inline-flex items-center gap-2 ${
//       centered ? "justify-center" : ""
//     }`}
//   >
//     <span className="h-2 w-2 rounded-full bg-[var(--ljka-gold)]" />

//     <span className="text-xs font-bold tracking-[0.18em] text-[var(--ljka-primary)]">
//       {text}
//     </span>
//   </div>
// );


// const HeroPoint = ({ icon, text }) => (
//   <div className="flex items-center gap-4">

//     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)]">
//       {icon}
//     </div>

//     <p className="text-sm text-[var(--ljka-text)]">
//       {text}
//     </p>

//   </div>
// );


// const MiniStat = ({ icon, title, text }) => (
//   <div className="flex items-center gap-4 p-5 sm:p-6">

//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-[var(--ljka-primary)]">
//       {icon}
//     </div>

//     <div>
//       <h3 className="text-sm font-bold text-[var(--ljka-primary)]">
//         {title}
//       </h3>

//       <p className="mt-1 text-xs leading-5 text-[var(--ljka-muted)]">
//         {text}
//       </p>
//     </div>

//   </div>
// );


// const PurposeCard = ({ number, icon, title, text }) => (
//   <div className="group relative overflow-hidden rounded-2xl border border-[var(--ljka-border-light)] bg-[var(--ljka-card)] p-7 shadow-[var(--ljka-shadow-sm)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--ljka-shadow-md)]">

//     <span className="absolute right-6 top-5 text-5xl font-black text-[var(--ljka-primary)]/[0.04]">
//       {number}
//     </span>

//     <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-lg text-[var(--ljka-primary)] transition group-hover:bg-[var(--ljka-primary)] group-hover:text-white">
//       {icon}
//     </div>

//     <h3 className="mt-6 text-xl font-bold text-[var(--ljka-primary)]">
//       {title}
//     </h3>

//     <p className="mt-3 text-sm leading-7 text-[var(--ljka-muted)]">
//       {text}
//     </p>

//   </div>
// );


// const ProcessStep = ({
//   number,
//   icon,
//   title,
//   text,
//   last = false,
// }) => (
//   <div
//     className={`flex gap-5 ${
//       !last
//         ? "mb-7 border-b border-[var(--ljka-border-light)] pb-7"
//         : ""
//     }`}
//   >

//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ljka-primary-bg)] text-sm text-[var(--ljka-primary)]">
//       {icon}
//     </div>

//     <div className="flex-1">

//       <div className="flex items-center gap-3">

//         <span className="text-[10px] font-bold tracking-widest text-[var(--ljka-gold-dark)]">
//           {number}
//         </span>

//         <h3 className="text-base font-bold text-[var(--ljka-primary)] sm:text-lg">
//           {title}
//         </h3>

//       </div>

//       <p className="mt-2 text-sm leading-6 text-[var(--ljka-muted)]">
//         {text}
//       </p>

//     </div>

//   </div>
// );


// const TrustPoint = ({ title, text }) => (
//   <div className="flex gap-4">

//     <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ljka-gold-light)] text-xs text-[var(--ljka-primary)]">
//       <FaCheckCircle />
//     </div>

//     <div>

//       <h4 className="text-sm font-bold text-[var(--ljka-primary)]">
//         {title}
//       </h4>

//       <p className="mt-1 text-sm leading-6 text-[var(--ljka-muted)]">
//         {text}
//       </p>

//     </div>

//   </div>
// );


// export default AboutUs;