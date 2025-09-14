import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'hi' | 'te';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.about': 'About',
    'nav.logout': 'Logout',
    // Homepage
    'home.title': 'Infusion',
    'home.subtitle': 'Comprehensive Agriculture Platform',
    'home.description':
      'Empowering farmers with AI-powered crop prediction, disease detection, and direct market access.',
    'home.farmer_cta': 'I am a Farmer',
    'home.customer_cta': 'I am a Customer',
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.full_name': 'Full Name',
    'auth.phone': 'Phone Number',
    // Farmer specific
    'farmer.farm_name': 'Farm Name',
    'farmer.location': 'Location',
    'farmer.farm_size': 'Farm Size (acres)',
    'farmer.bank_account': 'Bank Account Number',
    'farmer.bank_name': 'Bank Name',
    'farmer.ifsc_code': 'IFSC Code',
    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.crop_prediction': 'Crop Prediction',
    'dashboard.inventory': 'Inventory Management',
    'dashboard.voice': 'Voice Assistant',
    'dashboard.govt_schemes': 'Government Schemes',
    'dashboard.market_price': 'Market Price',
    'dashboard.cart': 'Cart',
    'dashboard.bluetooth_iot': 'IoT Sensors',
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.submit': 'Submit',
    'common.search': 'Search',
      // About Section
      'about.title': 'About Infusion',
      'about.description': 'Infusion is revolutionizing agriculture with smart technology, direct connections, and market intelligence.',
      'about.smart_farming': 'Smart Farming',
      'about.smart_farming_desc': 'Utilizing AI and IoT for efficient, sustainable, and productive farming.',
      'about.direct_connect': 'Direct Connect',
      'about.direct_connect_desc': 'Bridging farmers and customers for better prices and transparency.',
      'about.market_intelligence': 'Market Intelligence',
      'about.market_intelligence_desc': 'Providing real-time data and insights to empower decision-making.',
      // Features Section
      'features.title': 'Key Features',
      'features.subtitle': 'Explore the powerful features that make Infusion unique.',
      'features.disease_detection': 'Disease Detection',
      'features.disease_detection_desc': 'Detect crop diseases early using AI-powered image analysis.',
      'features.crop_prediction': 'Crop Prediction',
      'features.crop_prediction_desc': 'Predict the best crops to grow based on data and trends.',
      'features.direct_market': 'Direct Market',
      'features.direct_market_desc': 'Sell and buy produce directly, maximizing value for all.',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.about': 'के बारे में',
    'nav.logout': 'लॉगआउट',
    // Homepage
    'home.title': 'इन्फ्यूजन',
    'home.subtitle': 'संपूर्ण कृषि मंच',
    'home.description':
      'AI-संचालित फसल भविष्यवाणी, रोग का पता लगाने और प्रत्यक्ष बाजार पहुंच के साथ किसानों को सशक्त बनाना।',
    'home.farmer_cta': 'मैं एक किसान हूं',
    'home.customer_cta': 'मैं एक ग्राहक हूं',
    // Auth
    'auth.login': 'लॉगिन',
    'auth.register': 'पंजीकरण',
    'auth.email': 'ईमेल',
    'auth.password': 'पासवर्ड',
    'auth.full_name': 'पूरा नाम',
    'auth.phone': 'फोन नंबर',
    // Farmer specific
    'farmer.farm_name': 'खेत का नाम',
    'farmer.location': 'स्थान',
    'farmer.farm_size': 'खेत का आकार (एकड़)',
    'farmer.bank_account': 'बैंक खाता संख्या',
    'farmer.bank_name': 'बैंक का नाम',
    'farmer.ifsc_code': 'IFSC कोड',
    // Dashboard
    'dashboard.welcome': 'वापसी पर स्वागत है',
    'dashboard.crop_prediction': 'फसल भविष्यवाणी',
    'dashboard.inventory': 'इन्वेंटरी प्रबंधन',
    'dashboard.voice': 'आवाज सहायक',
    'dashboard.govt_schemes': 'सरकारी योजनाएं',
    'dashboard.market_price': 'बाजार मूल्य',
    'dashboard.cart': 'कार्ट',
    'dashboard.bluetooth_iot': 'IoT सेंसर',
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.save': 'सेव करें',
    'common.cancel': 'रद्द करें',
    'common.submit': 'जमा करें',
    'common.search': 'खोजें',
      // About Section
      'about.title': 'इन्फ्यूजन के बारे में',
      'about.description': 'इन्फ्यूजन स्मार्ट तकनीक, प्रत्यक्ष कनेक्शन और बाजार इंटेलिजेंस के साथ कृषि में क्रांति ला रहा है।',
      'about.smart_farming': 'स्मार्ट खेती',
      'about.smart_farming_desc': 'कुशल, टिकाऊ और उत्पादक खेती के लिए AI और IoT का उपयोग।',
      'about.direct_connect': 'प्रत्यक्ष कनेक्ट',
      'about.direct_connect_desc': 'किसानों और ग्राहकों को बेहतर कीमतों और पारदर्शिता के लिए जोड़ना।',
      'about.market_intelligence': 'बाजार इंटेलिजेंस',
      'about.market_intelligence_desc': 'निर्णय लेने के लिए रीयल-टाइम डेटा और इनसाइट्स प्रदान करना।',
      // Features Section
      'features.title': 'मुख्य विशेषताएं',
      'features.subtitle': 'वे शक्तिशाली विशेषताएं देखें जो इन्फ्यूजन को खास बनाती हैं।',
      'features.disease_detection': 'रोग का पता लगाना',
      'features.disease_detection_desc': 'AI-आधारित इमेज विश्लेषण से फसल रोगों का जल्दी पता लगाएं।',
      'features.crop_prediction': 'फसल पूर्वानुमान',
      'features.crop_prediction_desc': 'डेटा और रुझानों के आधार पर सर्वोत्तम फसल की भविष्यवाणी करें।',
      'features.direct_market': 'प्रत्यक्ष बाजार',
      'features.direct_market_desc': 'सीधे उत्पाद बेचें और खरीदें, सभी के लिए अधिक मूल्य।',
  },
  te: {
    // Navigation
    'nav.home': 'హోమ్',
    'nav.dashboard': 'డాష్‌బోర్డ్',
    'nav.about': 'గురించి',
    'nav.logout': 'లాగౌట్',
    // Homepage
    'home.title': 'ఇన్‌ఫ్యూషన్',
    'home.subtitle': 'సంపూర్ణ వ్యవసాయ వేదిక',
    'home.description':
      'AI ఆధారిత పంట అంచనా, వ్యాధి గుర్తింపు, మరియు నేరుగా మార్కెట్ యాక్సెస్‌తో రైతులను శక్తివంతం చేయడం.',
    'home.farmer_cta': 'నేను రైతుని',
    'home.customer_cta': 'నేను కస్టమర్‌ని',
    // Auth
    'auth.login': 'లాగిన్',
    'auth.register': 'నమోదు',
    'auth.email': 'ఇమెయిల్',
    'auth.password': 'పాస్వర్డ్',
    'auth.full_name': 'పూర్తి పేరు',
    'auth.phone': 'ఫోన్ నంబర్',
    // Farmer specific
    'farmer.farm_name': 'ఫార్మ్ పేరు',
    'farmer.location': 'ప్రాంతం',
    'farmer.farm_size': 'ఫార్మ్ పరిమాణం (ఎకరాలు)',
    'farmer.bank_account': 'బ్యాంక్ ఖాతా నంబర్',
    'farmer.bank_name': 'బ్యాంక్ పేరు',
    'farmer.ifsc_code': 'IFSC కోడ్',
    // Dashboard
    'dashboard.welcome': 'మళ్లీ స్వాగతం',
    'dashboard.crop_prediction': 'పంట అంచనా',
    'dashboard.inventory': 'ఇన్వెంటరీ నిర్వహణ',
    'dashboard.voice': 'వాయిస్ అసిస్టెంట్',
    'dashboard.govt_schemes': 'ప్రభుత్వ పథకాలు',
    'dashboard.market_price': 'మార్కెట్ ధర',
    'dashboard.cart': 'కార్ట్',
    'dashboard.bluetooth_iot': 'IoT సెన్సార్లు',
    // Common
    'common.loading': 'లోడ్ అవుతోంది...',
    'common.save': 'సేవ్ చేయి',
    'common.cancel': 'రద్దు చేయి',
    'common.submit': 'సబ్మిట్ చేయి',
    'common.search': 'వెతకండి',
      // About Section
      'about.title': 'ఇన్‌ఫ్యూషన్ గురించి',
      'about.description': 'ఇన్‌ఫ్యూషన్ స్మార్ట్ టెక్నాలజీ, నేరుగా కనెక్షన్లు, మార్కెట్ ఇంటెలిజెన్స్‌తో వ్యవసాయాన్ని మారుస్తోంది.',
      'about.smart_farming': 'స్మార్ట్ వ్యవసాయం',
      'about.smart_farming_desc': 'ప్రభావవంతమైన, స్థిరమైన, ఉత్పాదక వ్యవసాయానికి AI మరియు IoT వినియోగం.',
      'about.direct_connect': 'నేరుగా కనెక్ట్',
      'about.direct_connect_desc': 'రైతులు మరియు కస్టమర్లను మెరుగైన ధరలు, పారదర్శకత కోసం కలిపే వేదిక.',
      'about.market_intelligence': 'మార్కెట్ ఇంటెలిజెన్స్',
      'about.market_intelligence_desc': 'నిర్ణయాలను తీసుకునేందుకు రియల్-టైమ్ డేటా, విశ్లేషణలు అందించడం.',
      // Features Section
      'features.title': 'ప్రధాన లక్షణాలు',
      'features.subtitle': 'ఇన్‌ఫ్యూషన్‌ను ప్రత్యేకంగా 만드는 శక్తివంతమైన లక్షణాలను అన్వేషించండి.',
      'features.disease_detection': 'వ్యాధి గుర్తింపు',
      'features.disease_detection_desc': 'AI ఆధారిత చిత్ర విశ్లేషణతో పంట వ్యాధులను ముందుగానే గుర్తించండి.',
      'features.crop_prediction': 'పంట అంచనా',
      'features.crop_prediction_desc': 'డేటా, ట్రెండ్ల ఆధారంగా ఉత్తమ పంటలను అంచనా వేయండి.',
      'features.direct_market': 'నేరుగా మార్కెట్',
      'features.direct_market_desc': 'ఉత్పత్తులను నేరుగా అమ్మండి, కొనండి, అందరికీ ఎక్కువ విలువ.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language | null;
    return saved && ['en', 'hi', 'te'].includes(saved) ? saved : 'en';
  });

  const t = (key: string): string => {
    const langTranslations = translations[language];
    if (!langTranslations) return key; // fallback if language missing
    return langTranslations[key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
