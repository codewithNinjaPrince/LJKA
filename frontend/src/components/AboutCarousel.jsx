import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

// =========================================================
// ABOUT CAROUSEL CONTENT - ENGLISH & HINDI
// =========================================================

const ABOUT_CAROUSEL_CONTENT = {
  en: {
    bannerAlt: (number) => `LJKA Banner ${number}`,
    viewBanner: (number) => `View banner ${number}`,
  },

  hi: {
    bannerAlt: (number) => `LJKA बैनर ${number}`,
    viewBanner: (number) => `बैनर ${number} देखें`,
  },
};

// =========================================================
// CAROUSEL IMAGES
// =========================================================

const CAROUSEL_IMAGES = [
  "/img/hero1.jpeg",
  "/img/hero2.jpeg",
  "/img/hero3.jpeg",
  "/img/hero4.jpeg",
];

// =========================================================
// CAROUSEL SETTINGS
// =========================================================

const CAROUSEL_INTERVAL = 5000;

// =========================================================
// ABOUT CAROUSEL COMPONENT
// =========================================================

const AboutCarousel = () => {
  const { language } = useLanguage();

  const content =
    ABOUT_CAROUSEL_CONTENT[language] || ABOUT_CAROUSEL_CONTENT.hi;

  const [current, setCurrent] = useState(0);

  // =======================================================
  // AUTOMATIC SLIDE CHANGE
  // =======================================================

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, CAROUSEL_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  // =======================================================
  // CAROUSEL UI
  // =======================================================

  return (
    <section className="relative w-full overflow-hidden">

      {/* CAROUSEL IMAGES */}

      <div className="relative h-[50vw] w-full">
        {CAROUSEL_IMAGES.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={content.bannerAlt(index + 1)}
            aria-hidden={current !== index}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              current === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* NAVIGATION DOTS */}

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {CAROUSEL_IMAGES.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={content.viewBanner(index + 1)}
            aria-current={current === index ? "true" : undefined}
            className={`h-2 w-2 rounded-full transition ${
              current === index
                ? "bg-[#002b63]"
                : "bg-white/70"
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default AboutCarousel;


// import React, { useEffect, useState } from 'react'
// import { useLanguage } from '../context/LanguageContext'

// const AboutCarousel = () => {
//   const { language } = useLanguage()

//   const images = [
//     '/img/hero1.jpeg',
//     '/img/hero2.jpeg',
//     '/img/hero3.jpeg',
//     '/img/hero4.jpeg'
//   ]

//   const [current, setCurrent] = useState(0)

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent(prev => (prev + 1) % images.length)
//     }, 5000)

//     return () => clearInterval(timer)
//   }, [images.length])

//   return (
//     <section className="relative w-full overflow-hidden">
//       <div className="relative h-[50vw] w-full">
//         {images.map((image, index) => (
//           <img
//             key={image}
//             src={image}
//             alt={
//               language === 'hi'
//                 ? `एलजेकेए बैनर ${index + 1}`
//                 : `LJKA Banner ${index + 1}`
//             }
//             className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
//               current === index
//                 ? 'opacity-100'
//                 : 'opacity-0'
//             }`}
//           />
//         ))}
//       </div>

//       {/* Dots */}
//       <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
//         {images.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             aria-label={
//               language === 'hi'
//                 ? `बैनर ${index + 1} देखें`
//                 : `View banner ${index + 1}`
//             }
//             className={`h-2 w-2 rounded-full transition ${
//               current === index
//                 ? 'bg-[#002b63]'
//                 : 'bg-white/70'
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }

// export default AboutCarousel