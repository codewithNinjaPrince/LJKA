import React from "react";
import { FaBullhorn, FaStar, FaGlobe } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

// ======================================================
// ANNOUNCEMENT CONTENT
// ======================================================

const ANNOUNCEMENT_CONTENT = {
  en: {
    notice: "Notice",
    quote: "सेवा परमो धर्मः",

    membershipStart: "First ",
    membershipMembers: "1,100 members",
    membershipMiddle:
      " can join LJKA with an annual membership fee of just ",
    membershipFee: "₹251",
    membershipAfter:
      " — thereafter, the annual membership fee will be ",
    regularFee: "₹365",
    membershipEnd: ".",

    kanyadanTitle: "Kanyadan Sahyog Sahayta",
    kanyadanText:
      " will begin after the LJKA community reaches ",
    kanyadanMembers: "25,000 members",
    kanyadanEnd: ".",

    marriageText:
      "For a Kanya's marriage, every member will extend ",
    marriageAmount: "₹20 Sahyog",
    marriageEnd: ".",

    joinText: "Join the LJKA community and become a part of ",
    collectiveSupport: "collective support",
    joinEnd: ".",

    switchLanguage: "Switch language",
  },

  hi: {
    notice: "सूचना",
    quote: "सेवा परमो धर्मः",

    membershipStart: "पहले ",
    membershipMembers: "1,100 सदस्य",
    membershipMiddle: " मात्र ",
    membershipFee: "₹251",
    membershipAfter:
      " के वार्षिक सदस्यता शुल्क पर LJKA से जुड़ सकते हैं। इसके बाद वार्षिक सदस्यता शुल्क ",
    regularFee: "₹365",
    membershipEnd: " होगा।",

    kanyadanTitle: "कन्यादान सहयोग सहायता",
    kanyadanText: " LJKA समुदाय में ",
    kanyadanMembers: "25,000 सदस्य",
    kanyadanEnd: " पूरे होने के बाद शुरू की जाएगी।",

    marriageText:
      "किसी भी कन्या के विवाह के अवसर पर प्रत्येक सदस्य ",
    marriageAmount: "₹20 का सहयोग",
    marriageEnd: " करेगा।",

    joinText: "LJKA समुदाय से जुड़ें और ",
    collectiveSupport: "सामूहिक सहयोग",
    joinEnd: " का हिस्सा बनें।",

    switchLanguage: "भाषा बदलें",
  },
};

// ======================================================
// ANNOUNCEMENT BAR
// ======================================================

const AnnouncementBar = () => {
  const { language, setLanguage } = useLanguage();

  const t =
    ANNOUNCEMENT_CONTENT[language] ||
    ANNOUNCEMENT_CONTENT.en;

  const messages = [
    // MESSAGE 1
    <>
      <span className="font-bold text-[var(--ljka-primary)]">
        {t.quote}
      </span>
    </>,

    // MESSAGE 2
    <>
      {t.membershipStart}

      <span className="font-extrabold text-[var(--ljka-primary)]">
        {t.membershipMembers}
      </span>

      {t.membershipMiddle}

      <span className="font-extrabold text-[var(--ljka-gold-dark)]">
        {t.membershipFee}
      </span>

      {t.membershipAfter}

      <span className="font-extrabold text-[var(--ljka-primary)]">
        {t.regularFee}
      </span>

      {t.membershipEnd}
    </>,

    // MESSAGE 3
    <>
      <span className="font-bold text-[var(--ljka-primary)]">
        {t.kanyadanTitle}
      </span>

      {t.kanyadanText}

      <span className="font-bold text-[var(--ljka-gold-dark)]">
        {t.kanyadanMembers}
      </span>

      {t.kanyadanEnd}
    </>,

    // MESSAGE 4
    <>
      {t.marriageText}

      <span className="font-extrabold text-[var(--ljka-primary)]">
        {t.marriageAmount}
      </span>

      {t.marriageEnd}
    </>,

    // MESSAGE 5
    <>
      {t.joinText}

      <span className="font-bold text-[var(--ljka-gold-dark)]">
        {t.collectiveSupport}
      </span>

      {t.joinEnd}
    </>,
  ];

  return (
    <div className="relative w-full overflow-hidden border-b border-[var(--ljka-border)] bg-[var(--ljka-primary-bg)] shadow-sm">
      <style>{`
        @keyframes ljka-announcement-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes ljka-notice-pulse {
          0%, 100% {
            opacity: .65;
            transform: scale(.92);
          }

          50% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes ljka-gold-glow {
          0%, 100% {
            box-shadow: 0 0 0 rgba(200, 162, 74, 0);
          }

          50% {
            box-shadow: 0 0 12px rgba(200, 162, 74, .35);
          }
        }

        .ljka-announcement-track {
          animation: ljka-announcement-marquee 32s linear infinite;
          will-change: transform;
        }

        .ljka-announcement-wrap:hover .ljka-announcement-track {
          animation-play-state: paused;
        }

        .ljka-notice-dot {
          animation: ljka-notice-pulse 1.8s ease-in-out infinite;
        }

        .ljka-notice-badge {
          animation: ljka-gold-glow 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .ljka-announcement-track,
          .ljka-notice-dot,
          .ljka-notice-badge {
            animation: none;
          }
        }
      `}</style>

      <div className="flex h-11 items-center sm:h-12">

        {/* ========================================== */}
        {/* LEFT: NOTICE BADGE */}
        {/* ========================================== */}

        <div className="relative z-20 flex h-full shrink-0 items-center border-r border-[var(--ljka-border)] bg-[var(--ljka-gold-light)] px-2 sm:px-4">

          <div className="ljka-notice-badge flex items-center gap-2 rounded-full border border-[var(--ljka-gold)]/50 bg-white/60 px-2.5 py-1 sm:px-3">

            <span className="relative flex h-2 w-2 items-center justify-center">

              <span className="ljka-notice-dot absolute h-2 w-2 rounded-full bg-[var(--ljka-primary)]" />

              <span className="relative h-1.5 w-1.5 rounded-full bg-[var(--ljka-primary)]" />

            </span>

            <FaBullhorn className="text-xs text-[var(--ljka-primary)]" />

            <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[var(--ljka-primary)] sm:block">
              {t.notice}
            </span>

          </div>
        </div>

        {/* ========================================== */}
        {/* CENTER: SCROLLING ANNOUNCEMENTS */}
        {/* ========================================== */}

        <div className="ljka-announcement-wrap relative min-w-0 flex-1 overflow-hidden bg-[var(--ljka-primary-bg)]">

          {/* LEFT FADE */}

          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-5 bg-gradient-to-r from-[var(--ljka-primary-bg)] to-transparent sm:w-12" />

          {/* RIGHT FADE */}

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-5 bg-gradient-to-l from-[var(--ljka-primary-bg)] to-transparent sm:w-12" />

          <div
            key={language}
            className="ljka-announcement-track flex w-max items-center whitespace-nowrap py-2 text-xs font-medium text-[var(--ljka-primary)] sm:text-sm"
          >

            {[...messages, ...messages].map((message, index) => (

              <React.Fragment key={index}>

                <span className="mx-7 inline-flex items-center gap-2 sm:mx-9">
                  {message}
                </span>

                <span
                  className="inline-flex items-center text-[10px] text-[var(--ljka-gold)]"
                  aria-hidden="true"
                >
                  <FaStar />
                </span>

              </React.Fragment>

            ))}

          </div>
        </div>

        {/* ========================================== */}
        {/* RIGHT: PROMINENT LANGUAGE SWITCHER */}
        {/* ========================================== */}

        <div className="relative z-20 flex h-full shrink-0 items-center gap-2 border-l border-[var(--ljka-gold)]/40 bg-[var(--ljka-gold-light)] px-2 sm:px-3">

          {/* LANGUAGE ICON */}

          <FaGlobe
            className="hidden text-base text-[var(--ljka-primary)] sm:block"
            aria-hidden="true"
          />

          {/* LANGUAGE BUTTON GROUP */}

          <div
            role="group"
            aria-label={t.switchLanguage}
            className="flex items-center gap-0.5 rounded-xl border-2 border-[var(--ljka-gold)] bg-white p-1 shadow-md"
          >

            {/* HINDI BUTTON */}

            <button
              type="button"
              onClick={() => setLanguage("hi")}
              aria-pressed={language === "hi"}
              lang="hi"
              className={`
                cursor-pointer rounded-lg px-2.5 py-1
                text-xs font-bold transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--ljka-gold)]
                sm:px-3 sm:py-1.5 sm:text-sm

                ${
                  language === "hi"
                    ? "bg-[var(--ljka-primary)] text-white shadow-sm"
                    : "bg-white text-[var(--ljka-primary)] hover:bg-[var(--ljka-gold-light)]"
                }
              `}
            >
              हिंदी
            </button>

            {/* ENGLISH BUTTON */}

            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              lang="en"
              className={`
                cursor-pointer rounded-lg px-2.5 py-1
                text-xs font-bold transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--ljka-gold)]
                sm:px-3 sm:py-1.5 sm:text-sm

                ${
                  language === "en"
                    ? "bg-[var(--ljka-primary)] text-white shadow-sm"
                    : "bg-white text-[var(--ljka-primary)] hover:bg-[var(--ljka-gold-light)]"
                }
              `}
            >
              English
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AnnouncementBar;