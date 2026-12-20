
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUp,
  FaUsers,
  FaHeart,
  FaHandHoldingHeart,
  FaArrowLeft,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

// ======================================================
// HERO CAROUSEL CONTENT
// Change English and Hindi wording from here.
// ======================================================

const HERO_CONTENT = {
  en: {
    login: "Login",
    register: "Register",
    backToTop: "Back to top",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    goToSlide: "Go to slide",

    slides: [
      {
        badge: "Welcome to LJKA",
        title: "Together, We Create a Stronger Community",
        description:
          "Lakhdatar Jeevan Kalyan Association brings people together through trust, humanity, support and collective responsibility.",
        primaryText: "Become a Member",
        secondaryText: "About LJKA",
      },
      {
        badge: "Collective Support",
        title: "Helping Each Other When It Matters Most",
        description:
          "Every member becomes part of a community built on compassion, cooperation and meaningful support.",
        primaryText: "Explore Sahyog",
        secondaryText: "View Members",
      },
      {
        badge: "Trust • Humanity • Unity",
        title: "A Community Built With Care and Commitment",
        description:
          "LJKA believes that when people stand together, every contribution can create a meaningful difference.",
        primaryText: "Our Niyamawali",
        secondaryText: "Contact Us",
      },
      {
        badge: "Join the Journey",
        title: "Be a Part of Something Meaningful",
        description:
          "Join LJKA and become a part of a growing community working together for welfare, support and humanity.",
        primaryText: "Join LJKA Today",
        secondaryText: "Know More",
      },
    ],
  },

  hi: {
    login: "लॉगिन",
    register: "पंजीकरण",
    backToTop: "ऊपर जाएँ",
    previousSlide: "पिछली स्लाइड",
    nextSlide: "अगली स्लाइड",
    goToSlide: "स्लाइड पर जाएँ",

    slides: [
      {
        badge: "LJKA में आपका स्वागत है",
        title: "मिलकर बनाएँ एक सशक्त समुदाय",
        description:
          "लखदातार जीवन कल्याण एसोसिएशन विश्वास, मानवता, सहयोग और सामूहिक जिम्मेदारी के माध्यम से लोगों को एक साथ जोड़ता है।",
        primaryText: "सदस्य बनें",
        secondaryText: "LJKA के बारे में",
      },
      {
        badge: "सामूहिक सहयोग",
        title: "जरूरत के समय एक-दूसरे का साथ दें",
        description:
          "प्रत्येक सदस्य करुणा, आपसी सहयोग और सार्थक सहायता पर आधारित एक समुदाय का हिस्सा बनता है।",
        primaryText: "सहयोग देखें",
        secondaryText: "सदस्य देखें",
      },
      {
        badge: "विश्वास • मानवता • एकता",
        title: "देखभाल और समर्पण से बना एक समुदाय",
        description:
          "LJKA का मानना है कि जब लोग एकजुट होकर खड़े होते हैं, तो प्रत्येक योगदान एक सार्थक बदलाव ला सकता है।",
        primaryText: "हमारी नियमावली",
        secondaryText: "संपर्क करें",
      },
      {
        badge: "इस यात्रा से जुड़ें",
        title: "एक सार्थक पहल का हिस्सा बनें",
        description:
          "LJKA से जुड़ें और एक ऐसे बढ़ते समुदाय का हिस्सा बनें, जो कल्याण, सहयोग और मानवता के लिए मिलकर कार्य कर रहा है।",
        primaryText: "आज ही LJKA से जुड़ें",
        secondaryText: "अधिक जानें",
      },
    ],
  },
};

// ======================================================
// SLIDE CONFIGURATION
// Images, icons and routes remain common in both languages.
// ======================================================

const SLIDE_CONFIG = [
  {
    image: "/img/hero1.png",
    primaryLink: "/register",
    secondaryLink: "/about",
    icon: FaUsers,
  },
  {
    image: "/img/hero2.png",
    primaryLink: "/sahyog-list",
    secondaryLink: "/user-list",
    icon: FaHandHoldingHeart,
  },
  {
    image: "/img/hero3.jpg",
    primaryLink: "/niyamawali",
    secondaryLink: "/contact",
    icon: FaHeart,
  },
  {
    image: "/img/hero4.png",
    primaryLink: "/register",
    secondaryLink: "/about",
    icon: FaUsers,
  },
];

const CAROUSEL_INTERVAL = 6500;

// ======================================================
// HERO CAROUSEL COMPONENT
// ======================================================

const HeroCarousel = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const [current, setCurrent] = useState(0);

  const t = HERO_CONTENT[language] || HERO_CONTENT.hi;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDE_CONFIG.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + SLIDE_CONFIG.length) % SLIDE_CONFIG.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDE_CONFIG.length);
    }, CAROUSEL_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[var(--ljka-card)]">

      {/* HERO */}
      <div className="relative h-[calc(100vh-120px)] min-h-[520px] max-h-[780px] w-full sm:min-h-[580px]">

        {/* MEMBER ACCESS */}
        <div className="fixed right-3 top-36 z-[100] flex flex-col items-end sm:right-5 sm:top-40 lg:hidden">

          <div className="relative order-1 rounded-2xl border border-[var(--ljka-primary)] p-[2px] shadow-xl">

            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <rect
                className="ljka-edge-trace"
                x="2.5"
                y="2.5"
                width="95"
                height="95"
                rx="11"
                fill="none"
                stroke="#C8A24A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                pathLength="100"
                strokeDasharray="10 90"
              />
            </svg>

            <div className="relative flex items-center gap-1.5 rounded-[14px] bg-white/95 p-1.5 backdrop-blur-md">

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-primary-bg)] sm:px-4 sm:text-sm"
              >
                <FaSignInAlt className="text-[var(--ljka-gold-dark)]" />
                {t.login}
              </button>

              <button
                type="button"
                onClick={() => navigate("/register")}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--ljka-primary-dark)] sm:px-4 sm:text-sm"
              >
                <FaUserPlus />
                {t.register}
              </button>

            </div>
          </div>

          {/* BACK TO TOP */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t.backToTop}
            className="fixed bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)] bg-white/95 px-3 py-2 text-xs font-bold text-[var(--ljka-primary)] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[var(--ljka-gold-light)] sm:bottom-5 sm:right-5"
          >
            <span className="animate-[ljka-arrow-rise_1.25s_ease-in-out_infinite] text-sm">
              <FaArrowUp />
            </span>

            {t.backToTop}
          </button>

        </div>

        {/* CAROUSEL SLIDES */}
        {SLIDE_CONFIG.map((config, index) => {
          const isActive = current === index;
          const slide = t.slides[index];
          const SlideIcon = config.icon;

          return (
            <div
              key={config.image}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                isActive
                  ? "z-10 translate-x-0 opacity-100"
                  : "pointer-events-none z-0 translate-x-8 opacity-0"
              }`}
            >

              {/* IMAGE */}
              <img
                src={config.image}
                alt={slide.title}
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-linear ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />

              {/* SOFT NEUTRAL TEXT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

              {/* SOFT BOTTOM OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              {/* LIGHT CONTENT AREA */}
              <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/10 via-transparent to-transparent" />

              {/* CONTENT */}
              <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-5 sm:px-8 xl:px-12">

                <div className="max-w-2xl pt-5">

                  {/* BADGE */}
                  <div
                    className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-2 backdrop-blur-md transition-all duration-700 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                  >
                    <span className="text-[var(--ljka-gold)]">
                      <SlideIcon />
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:text-[11px]">
                      {slide.badge}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h1
                    className={`max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-white transition-all delay-100 duration-700 sm:text-5xl lg:text-6xl ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    }`}
                  >
                    {slide.title}
                  </h1>

                  {/* GOLD ACCENT LINE */}
                  <div
                    className={`mt-5 h-1 rounded-full bg-[var(--ljka-gold)] transition-all delay-200 duration-700 ${
                      isActive ? "w-20 opacity-100" : "w-0 opacity-0"
                    }`}
                  />

                  {/* DESCRIPTION */}
                  <p
                    className={`mt-5 max-w-xl text-sm leading-7 text-white/85 transition-all delay-300 duration-700 sm:text-base sm:leading-8 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-7 opacity-0"
                    }`}
                  >
                    {slide.description}
                  </p>

                  {/* ACTION BUTTONS */}
                  <div
                    className={`mt-7 flex flex-col gap-3 transition-all delay-[450ms] duration-700 sm:flex-row ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-7 opacity-0"
                    }`}
                  >
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => navigate(config.primaryLink)}
                      className="group flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[var(--ljka-primary)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--ljka-gold-light)]"
                    >
                      {slide.primaryText}

                      <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => navigate(config.secondaryLink)}
                      className="flex items-center justify-center rounded-lg border border-white/50 bg-black/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[var(--ljka-gold)] hover:bg-white/15"
                    >
                      {slide.secondaryText}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          );
        })}

        {/* LEFT ARROW */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label={t.previousSlide}
          className="absolute left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition hover:border-[var(--ljka-gold)] hover:bg-white/20 sm:flex"
        >
          <FaArrowLeft />
        </button>

        {/* RIGHT ARROW */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label={t.nextSlide}
          className="absolute right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition hover:border-[var(--ljka-gold)] hover:bg-white/20 sm:flex"
        >
          <FaArrowRight />
        </button>

        {/* BOTTOM CONTROLS */}
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
          {SLIDE_CONFIG.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`${t.goToSlide} ${index + 1}`}
              aria-current={current === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                current === index
                  ? "w-8 bg-[var(--ljka-gold)]"
                  : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* SLIDE COUNTER */}
        <div className="absolute bottom-6 right-5 z-30 hidden items-center gap-2 text-xs font-semibold text-white/75 sm:flex">
          <span className="text-[var(--ljka-gold)]">
            0{current + 1}
          </span>

          <span className="h-px w-6 bg-white/30" />

          <span>0{SLIDE_CONFIG.length}</span>
        </div>

      </div>
    </section>
  );
};

export default HeroCarousel;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaArrowRight,
//   FaArrowUp,
//   FaUsers,
//   FaHeart,
//   FaHandHoldingHeart,
//   FaArrowLeft,
//   FaSignInAlt,
//   FaUserPlus,
// } from "react-icons/fa";

// const HeroCarousel = () => {
//   const navigate = useNavigate();

//   const slides = [
//     {
//       image: "/img/hero1.png",
//       badge: "Welcome to LJKA",
//       title: "Together, We Create a Stronger Community",
//       description:
//         "Lakhdatar Jeevan Kalyan Association brings people together through trust, humanity, support and collective responsibility.",
//       primaryText: "Become a Member",
//       primaryLink: "/register",
//       secondaryText: "About LJKA",
//       secondaryLink: "/about",
//       icon: <FaUsers />,
//     },
//     {
//       image: "/img/hero2.png",
//       badge: "Collective Support",
//       title: "Helping Each Other When It Matters Most",
//       description:
//         "Every member becomes part of a community built on compassion, cooperation and meaningful support.",
//       primaryText: "Explore Sahyog",
//       primaryLink: "/sahyog-list",
//       secondaryText: "View Members",
//       secondaryLink: "/user-list",
//       icon: <FaHandHoldingHeart />,
//     },
//     {
//       image: "/img/hero3.jpg",
//       badge: "Trust • Humanity • Unity",
//       title: "A Community Built With Care and Commitment",
//       description:
//         "LJKA believes that when people stand together, every contribution can create a meaningful difference.",
//       primaryText: "Our Niyamawali",
//       primaryLink: "/niyamawali",
//       secondaryText: "Contact Us",
//       secondaryLink: "/contact",
//       icon: <FaHeart />,
//     },
//     {
//       image: "/img/hero4.png",
//       badge: "Join the Journey",
//       title: "Be a Part of Something Meaningful",
//       description:
//         "Join LJKA and become a part of a growing community working together for welfare, support and humanity.",
//       primaryText: "Join LJKA Today",
//       primaryLink: "/register",
//       secondaryText: "Know More",
//       secondaryLink: "/about",
//       icon: <FaUsers />,
//     },
//   ];

//   const [current, setCurrent] = useState(0);

//   const nextSlide = () => {
//     setCurrent((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
//   };

//   useEffect(() => {
//     const timer = setInterval(nextSlide, 6500);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <section className="relative w-full overflow-hidden bg-[var(--ljka-card)]">

//       {/* HERO */}
//       <div className="relative h-[calc(100vh-120px)] min-h-[520px] max-h-[780px] w-full sm:min-h-[580px]">

//         {/* MEMBER ACCESS */}
//         <div className="fixed right-3 top-36 z-[100] flex flex-col items-end sm:right-5 sm:top-40 lg:hidden">
//           <div className="relative order-1 rounded-2xl border border-[var(--ljka-primary)] p-[2px] shadow-xl">
//             <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
//               <rect className="ljka-edge-trace" x="2.5" y="2.5" width="95" height="95" rx="11" fill="none" stroke="#C8A24A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" pathLength="100" strokeDasharray="10 90" />
//             </svg>
//             <div className="relative flex items-center gap-1.5 rounded-[14px] bg-white/95 p-1.5 backdrop-blur-md">
//               <button
//                 type="button"
//                 onClick={() => navigate("/login")}
//                 className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-primary-bg)] sm:px-4 sm:text-sm"
//               >
//                 <FaSignInAlt className="text-[var(--ljka-gold-dark)]" />
//                 Login
//               </button>
//               <button
//                 type="button"
//                 onClick={() => navigate("/register")}
//                 className="inline-flex items-center gap-2 rounded-lg bg-[var(--ljka-primary)] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--ljka-primary-dark)] sm:px-4 sm:text-sm"
//               >
//                 <FaUserPlus />
//                 Register
//               </button>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             aria-label="Back to top"
//             className="fixed bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-[var(--ljka-gold)] bg-white/95 px-3 py-2 text-xs font-bold text-[var(--ljka-primary)] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[var(--ljka-gold-light)] sm:bottom-5 sm:right-5"
//           >
//             <span className="animate-[ljka-arrow-rise_1.25s_ease-in-out_infinite] text-sm"><FaArrowUp /></span>
//             Back to top
//           </button>
//         </div>

//         {slides.map((slide, index) => {
//           const isActive = current === index;

//           return (
//             <div
//               key={slide.image}
//               className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
//                 isActive
//                   ? "z-10 translate-x-0 opacity-100"
//                   : "pointer-events-none z-0 translate-x-8 opacity-0"
//               }`}
//             >

//               {/* IMAGE */}
//               <img
//                 src={slide.image}
//                 alt={slide.title}
//                 className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-linear ${
//                   isActive ? "scale-105" : "scale-100"
//                 }`}
//               />

//               {/* SOFT NEUTRAL TEXT OVERLAY */}
//               <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

//               {/* SOFT BOTTOM OVERLAY */}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

//               {/* LIGHT CONTENT AREA */}
//               <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/10 via-transparent to-transparent" />

//               {/* CONTENT */}
//               <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-5 sm:px-8 xl:px-12">

//                 <div className="max-w-2xl pt-5">

//                   {/* BADGE */}
//                   <div
//                     className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-2 backdrop-blur-md transition-all duration-700 ${
//                       isActive
//                         ? "translate-y-0 opacity-100"
//                         : "translate-y-6 opacity-0"
//                     }`}
//                   >
//                     <span className="text-[var(--ljka-gold)]">
//                       {slide.icon}
//                     </span>

//                     <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:text-[11px]">
//                       {slide.badge}
//                     </span>
//                   </div>

//                   {/* TITLE */}
//                   <h1
//                     className={`max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-white transition-all delay-100 duration-700 sm:text-5xl lg:text-6xl ${
//                       isActive
//                         ? "translate-y-0 opacity-100"
//                         : "translate-y-8 opacity-0"
//                     }`}
//                   >
//                     {slide.title}
//                   </h1>

//                   {/* GOLD ACCENT LINE */}
//                   <div
//                     className={`mt-5 h-1 rounded-full bg-[var(--ljka-gold)] transition-all delay-200 duration-700 ${
//                       isActive ? "w-20 opacity-100" : "w-0 opacity-0"
//                     }`}
//                   />

//                   {/* DESCRIPTION */}
//                   <p
//                     className={`mt-5 max-w-xl text-sm leading-7 text-white/85 transition-all delay-300 duration-700 sm:text-base sm:leading-8 ${
//                       isActive
//                         ? "translate-y-0 opacity-100"
//                         : "translate-y-7 opacity-0"
//                     }`}
//                   >
//                     {slide.description}
//                   </p>

//                   {/* ACTION BUTTONS */}
//                   <div
//                     className={`mt-7 flex flex-col gap-3 transition-all delay-[450ms] duration-700 sm:flex-row ${
//                       isActive
//                         ? "translate-y-0 opacity-100"
//                         : "translate-y-7 opacity-0"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => navigate(slide.primaryLink)}
//                       className="group flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[var(--ljka-primary)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--ljka-gold-light)]"
//                     >
//                       {slide.primaryText}

//                       <FaArrowRight className="transition-transform group-hover:translate-x-1" />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => navigate(slide.secondaryLink)}
//                       className="flex items-center justify-center rounded-lg border border-white/50 bg-black/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[var(--ljka-gold)] hover:bg-white/15"
//                     >
//                       {slide.secondaryText}
//                     </button>
//                   </div>

//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         {/* LEFT ARROW */}
//         <button
//           type="button"
//           onClick={prevSlide}
//           aria-label="Previous slide"
//           className="absolute left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition hover:border-[var(--ljka-gold)] hover:bg-white/20 sm:flex"
//         >
//           <FaArrowLeft />
//         </button>

//         {/* RIGHT ARROW */}
//         <button
//           type="button"
//           onClick={nextSlide}
//           aria-label="Next slide"
//           className="absolute right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition hover:border-[var(--ljka-gold)] hover:bg-white/20 sm:flex"
//         >
//           <FaArrowRight />
//         </button>

//         {/* BOTTOM CONTROLS */}
//         <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               type="button"
//               onClick={() => setCurrent(index)}
//               aria-label={`Go to slide ${index + 1}`}
//               className={`h-2.5 rounded-full transition-all duration-300 ${
//                 current === index
//                   ? "w-8 bg-[var(--ljka-gold)]"
//                   : "w-2.5 bg-white/60 hover:bg-white"
//               }`}
//             />
//           ))}
//         </div>

//         {/* SLIDE COUNTER */}
//         <div className="absolute bottom-6 right-5 z-30 hidden items-center gap-2 text-xs font-semibold text-white/75 sm:flex">
//           <span className="text-[var(--ljka-gold)]">
//             0{current + 1}
//           </span>

//           <span className="h-px w-6 bg-white/30" />

//           <span>0{slides.length}</span>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HeroCarousel;
