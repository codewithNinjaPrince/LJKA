
import React from "react";
import { useLanguage } from "../context/LanguageContext";

// ======================================================
// MESSAGE SECTION CONTENT
// Change English and Hindi wording from here.
// ======================================================

const MESSAGE_CONTENT = {
  en: {
    message:
      "Lakhdatar Jeevan Kalyan Association (LJKA) is a social organization dedicated to the welfare, support and upliftment of every section of society. Our objective is to provide assistance to citizens in need, promote education, healthcare, employment and social awareness, and strengthen the spirit of mutual cooperation and service within society. The organization regularly organizes various social and public welfare programs to benefit as many people as possible.",
  },

  hi: {
    message:
      "लखदातार जीवन कल्याण एसोसिएशन (LJKA) समाज के प्रत्येक वर्ग के कल्याण, सहयोग और उत्थान के लिए समर्पित एक सामाजिक संस्था है। हमारा उद्देश्य जरूरतमंद नागरिकों तक सहायता पहुँचाना, शिक्षा, स्वास्थ्य, रोजगार एवं सामाजिक जागरूकता को बढ़ावा देना तथा समाज में आपसी सहयोग और सेवा की भावना को मजबूत करना है। संस्था द्वारा समय-समय पर विभिन्न सामाजिक एवं जनकल्याणकारी कार्यक्रमों का आयोजन किया जाता है, जिससे अधिक से अधिक लोग लाभान्वित हो सकें।",
  },
};

// ======================================================
// MESSAGE SECTION COMPONENT
// ======================================================

const MessageSection = () => {
  const { language } = useLanguage();

  const t = MESSAGE_CONTENT[language] || MESSAGE_CONTENT.hi;

  return (
    <section className="w-full px-3 py-4 sm:px-5 md:px-6 lg:px-8">
      <div className="mx-auto w-full rounded-lg bg-gradient-to-r from-[#9b005b] via-[#d00000] to-[#ff9d00] p-[4px]">
        <div className="rounded-[5px] bg-[#f2ffff] px-4 py-3 sm:px-6 sm:py-4 md:px-8">
          <p className="m-0 text-center text-sm leading-relaxed text-red-600 sm:text-base md:text-lg">
            {t.message}
          </p>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
