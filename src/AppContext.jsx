import React, { useState, createContext } from "react";

export const translations = {
  en: {
    welcome: "Welcome",
    healthID: "Your Health ID",
    scanQR: "Scan QR to View/Update Records",
    downloadQR: "Download QR",
    healthStats: "Health Metrics",
    prescriptionHistory: "Prescription History",
    date: "Date",
    doctor: "Doctor",
    details: "Details",
    aiAlerts: "AI Alerts & Notifications",
    registerWorker: "Register Worker",
    loginDoctor: "Doctor Login",
    government: "Government Dashboard",
    viewProfile: "View Profile",
    submit: "Submit",
    name: "Full Name",
    dob: "Date of Birth",
    bloodGroup: "Blood Group",
    allergies: "Allergies",
    home: "Home",
    scanUpdate: "Scan/Update Record",
  },
  hi: {
    welcome: "स्वागत है",
    healthID: "आपकी स्वास्थ्य आईडी",
    scanQR: "रिकॉर्ड देखने/अपडेट के लिए QR स्कैन करें",
    downloadQR: "QR डाउनलोड करें",
    healthStats: "स्वास्थ्य मेट्रिक्स",
    prescriptionHistory: "प्रिस्क्रिप्शन इतिहास",
    date: "तारीख",
    doctor: "डॉक्टर",
    details: "विवरण",
    aiAlerts: "एआई अलर्ट्स और सूचनाएं",
    registerWorker: "मजदूर पंजीकरण",
    loginDoctor: "डॉक्टर लॉगिन",
    government: "सरकारी डैशबोर्ड",
    viewProfile: "प्रोफ़ाइल देखें",
    submit: "सबमिट",
    name: "पूरा नाम",
    dob: "जन्म तिथि",
    bloodGroup: "ब्लड ग्रुप",
    allergies: "एलर्जी",
    home: "मुखपृष्ठ",
    scanUpdate: "रिकॉर्ड स्कैन/अपडेट करें",
  },
  ml: {
    welcome: "സ്വാഗതം",
    healthID: "നിങ്ങളുടെ ഹെൽത്ത് ഐഡി",
    scanQR: "റെക്കോഡുകൾ കാണാൻ/അപ്‌ഡേറ്റ് ചെയ്യാൻ QR സ്കാൻ ചെയ്യുക",
    downloadQR: "QR ഡൗൺലോഡ് ചെയ്യുക",
    healthStats: "ആരോഗ്യ മീറ്ററുകൾ",
    prescriptionHistory: "പ്രിസ്ക്രിപ്ഷൻ ചരിത്രം",
    date: "തിയതി",
    doctor: "ഡോക്ടർ",
    details: "വിവരം",
    aiAlerts: "AI അലർട്ടുകളും അറിയിപ്പുകളും",
    registerWorker: "തൊഴിലാളി രജിസ്ട്രേഷൻ",
    loginDoctor: "ഡോക്ടർ ലോഗിൻ",
    government: "സർക്കാർ ഡാഷ്ബോർഡ്",
    viewProfile: "പ്രൊഫൈൽ കാണുക",
    submit: "സമർപ്പിക്കുക",
    name: "പൂർണ്ണ പേര്",
    dob: "ജനനത്തിയതി",
    bloodGroup: "രക്തഗ്രൂപ്പ്",
    allergies: "അലർജികൾ",
    home: "ഹോം",
    scanUpdate: "റെക്കോർഡ് സ്കാൻ/അപ്‌ഡേറ്റ് ചെയ്യുക",
  },
};

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("en");
  const t = translations[language];

  // Profile health metrics (persist in localStorage for demo)
  const profileMetricsKey = "worker_metrics";
  const [profileMetrics, setProfileMetrics] = useState(() => {
    const saved = window.localStorage.getItem(profileMetricsKey);
    return saved
      ? JSON.parse(saved)
      : {
          bp: "120/80 mmHg",
          sugar: "140 mg/dL",
          height: "",
          weight: "",
          lastCheckup: "2025-09-01",
          aiRisk: "Moderate",
        };
  });
  const updateProfileMetrics = (data) => {
    setProfileMetrics(data);
    window.localStorage.setItem(profileMetricsKey, JSON.stringify(data));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        language,
        setLanguage,
        t,
        profileMetrics,
        updateProfileMetrics,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
