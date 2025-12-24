// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    resources: {
      en: {
        translation: {
          home: "Home",
          scan: "Scan",
          ideas: "Ideas",
          market: "Market",
          eco: "Eco",
          chat: "AI Chat",
          rewards: "Rewards",
          logout: "Logout",
          slogan: "Your Waste Has Worth",
        }
      },
      hi: {
        translation: {
          home: "होम",
          scan: "स्कैन",
          ideas: "आइडियाज",
          market: "बाज़ार",
          eco: "इको",
          chat: "एआई चैट",
          rewards: "रिवॉर्ड्स",
          logout: "लॉगआउट",
          slogan: "आपका कचरा मूल्यवान है",
        }
      },
      mr: {
        translation: {
          home: "मुख्यपृष्ठ",
          scan: "स्कॅन",
          ideas: "कल्पना",
          market: "बाजार",
          eco: "इको",
          chat: "एआय चॅट",
          rewards: "बक्षिसे",
          logout: "लॉगआउट",
          slogan: "आपला कचरा मौल्यवान आहे",
        }
      },
    }
  });

export default i18n;
