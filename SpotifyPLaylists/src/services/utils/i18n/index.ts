
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enDescription from '../../../shared//i18n/en/description.json';
import ukDescription from '../../../shared//i18n/uk/description.json';

const savedLang = localStorage.getItem("lang") || "en";

i18n.use(initReactI18next).init({
  fallbackLng: "en",
  lng: savedLang,
  resources: {
    en: {
      description: enDescription
    },
    uk: {
      description: ukDescription
    }
  },
  interpolation: {
    escapeValue: false
  }
});

export default i18n;    
