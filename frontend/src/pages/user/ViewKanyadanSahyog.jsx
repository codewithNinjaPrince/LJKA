import React from "react";
import { useLanguage } from "../../context/LanguageContext";

// ======================================================
// BILINGUAL CONTENT
// ======================================================

const content = {
  en: {
    title: "Kanyadan Sahyog",
    comingSoon: "Coming Soon",

    description:
      "The Kanyadan Sahyog details and support section is currently under development. It will be available soon through your LJKA member portal.",

    thankYou: "Thank you for your patience and support.",
  },

  hi: {
    title: "कन्यादान सहयोग",
    comingSoon: "जल्द आ रहा है",

    description:
      "कन्यादान सहयोग की जानकारी एवं सहायता अनुभाग वर्तमान में निर्माणाधीन है। यह सुविधा जल्द ही आपके LJKA सदस्य पोर्टल पर उपलब्ध होगी।",

    thankYou: "आपके धैर्य एवं सहयोग के लिए धन्यवाद।",
  },
};

const ViewKanyadanSahyog = () => {
  const { language } = useLanguage();

  const t = content[language] || content.hi;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl text-center">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12">

          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#78081C]/10 flex items-center justify-center">
            <span className="text-4xl">🤝</span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#78081C] mb-4">
            {t.title}
          </h1>

          {/* Coming Soon Badge */}
          <div className="inline-block px-5 py-2 rounded-full bg-[#78081C] text-white text-sm font-semibold mb-5">
            {t.comingSoon}
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            {t.description}
          </p>

          {/* Thank You */}
          <p className="mt-5 text-gray-500 text-sm">
            {t.thankYou}
          </p>

        </div>
      </div>
    </div>
  );
};

export default ViewKanyadanSahyog;


// import React from "react";

// const ViewKanyadanSahyog = () => {
//   return (
//     <div className="min-h-[70vh] flex items-center justify-center px-4">
//       <div className="w-full max-w-2xl text-center">
//         <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12">
//           <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#78081C]/10 flex items-center justify-center">
//             <span className="text-4xl">🤝</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl font-bold text-[#78081C] mb-4">
//             Kanyadan Sahyog
//           </h1>

//           <div className="inline-block px-5 py-2 rounded-full bg-[#78081C] text-white text-sm font-semibold mb-5">
//             Coming Soon
//           </div>

//           <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
//             The Kanyadan Sahyog details and support section is currently under
//             development. It will be available soon through your LJKA member
//             portal.
//           </p>

//           <p className="mt-5 text-gray-500 text-sm">
//             Thank you for your patience and support.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewKanyadanSahyog;