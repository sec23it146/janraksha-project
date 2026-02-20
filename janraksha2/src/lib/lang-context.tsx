import { createContext, useContext, useState, ReactNode } from "react";

export type LangCode = "en" | "hi" | "ta" | "bn" | "te";

export const translations = {
  en: {
    // nav
    home: "Home", features: "Features", about: "About", contact: "Contact", login: "Login",
    citizen_login: "🏛️ Citizen Login", officer_login: "👮 Officer Login", admin_login: "🔐 Admin Login",
    // hero
    hero_badge: "Government of India Initiative",
    hero_title: "JANRAKSHA",
    hero_sub: "AI-Powered National Grievance Redressal & Monitoring System",
    hero_desc: "Empowering citizens with intelligent complaint resolution, real-time tracking, and AI-driven governance for a transparent India.",
    hero_btn1: "File a Grievance",
    hero_btn2: "Officer Portal",
    // features
    feat_title: "Intelligent Governance Features",
    feat_sub: "Powered by AI to transform how citizen grievances are processed, tracked, and resolved across India.",
    // about/stats
    stats_title: "National Grievance Statistics",
    // contact/portals
    portal_title: "Access Your Portal",
    portal_sub: "Choose your role to proceed",
    citizen_portal: "Citizen Portal",
    citizen_desc: "File grievances, track status, and receive AI-powered scheme recommendations",
    officer_portal: "Officer Portal",
    officer_desc: "Manage department complaints, update status, and view analytics",
    admin_portal: "Admin Portal",
    admin_desc: "Full system access with AI analytics, heatmaps, and officer management",
    login_btn: "Login",
  },
  hi: {
    home: "होम", features: "विशेषताएं", about: "हमारे बारे में", contact: "संपर्क", login: "लॉगिन",
    citizen_login: "🏛️ नागरिक लॉगिन", officer_login: "👮 अधिकारी लॉगिन", admin_login: "🔐 व्यवस्थापक लॉगिन",
    hero_badge: "भारत सरकार की पहल",
    hero_title: "जनरक्षा",
    hero_sub: "AI-संचालित राष्ट्रीय शिकायत निवारण एवं निगरानी प्रणाली",
    hero_desc: "नागरिकों को बुद्धिमान शिकायत समाधान, रीयल-टाइम ट्रैकिंग और पारदर्शी भारत के लिए AI-संचालित शासन के साथ सशक्त बनाना।",
    hero_btn1: "शिकायत दर्ज करें",
    hero_btn2: "अधिकारी पोर्टल",
    feat_title: "बुद्धिमान शासन सुविधाएं",
    feat_sub: "AI द्वारा संचालित, नागरिक शिकायतों के प्रसंस्करण, ट्रैकिंग और समाधान को बदलने के लिए।",
    stats_title: "राष्ट्रीय शिकायत सांख्यिकी",
    portal_title: "अपना पोर्टल चुनें",
    portal_sub: "आगे बढ़ने के लिए अपनी भूमिका चुनें",
    citizen_portal: "नागरिक पोर्टल",
    citizen_desc: "शिकायत दर्ज करें, स्थिति ट्रैक करें और AI-संचालित योजना अनुशंसाएं पाएं",
    officer_portal: "अधिकारी पोर्टल",
    officer_desc: "विभाग की शिकायतें प्रबंधित करें, स्थिति अपडेट करें और विश्लेषण देखें",
    admin_portal: "प्रशासक पोर्टल",
    admin_desc: "AI विश्लेषण, हीटमैप और अधिकारी प्रबंधन के साथ पूर्ण सिस्टम एक्सेस",
    login_btn: "लॉगिन",
  },
  ta: {
    home: "முகப்பு", features: "அம்சங்கள்", about: "பற்றி", contact: "தொடர்பு", login: "உள்நுழைவு",
    citizen_login: "🏛️ குடிமகன் உள்நுழைவு", officer_login: "👮 அதிகாரி உள்நுழைவு", admin_login: "🔐 நிர்வாக உள்நுழைவு",
    hero_badge: "இந்திய அரசின் முன்முயற்சி",
    hero_title: "ஜன்ரக்ஷா",
    hero_sub: "AI-இயக்கப்படும் தேசிய குறை தீர்வு & கண்காணிப்பு அமைப்பு",
    hero_desc: "புத்திசாலித்தனமான புகார் தீர்வு, நிகழ்நேர கண்காணிப்பு மற்றும் வெளிப்படையான இந்தியாவிற்கான AI ஆட்சியால் குடிமக்களை வலுப்படுத்துகிறோம்.",
    hero_btn1: "புகார் தாக்கல்",
    hero_btn2: "அதிகாரி போர்டல்",
    feat_title: "நுண்ணிய ஆட்சி அம்சங்கள்",
    feat_sub: "இந்தியா முழுவதும் குடிமக்கள் புகார்களை செயலாக்க AI ஆல் இயக்கப்படுகிறது.",
    stats_title: "தேசிய புகார் புள்ளிவிவரங்கள்",
    portal_title: "உங்கள் போர்டலை அணுகவும்",
    portal_sub: "தொடர உங்கள் பங்கை தேர்ந்தெடுக்கவும்",
    citizen_portal: "குடிமகன் போர்டல்",
    citizen_desc: "புகார் தாக்கல், நிலை கண்காணிப்பு மற்றும் AI திட்ட பரிந்துரைகள்",
    officer_portal: "அதிகாரி போர்டல்",
    officer_desc: "துறை புகார்களை நிர்வகி, நிலை புதுப்பி மற்றும் பகுப்பாய்வு பார்",
    admin_portal: "நிர்வாக போர்டல்",
    admin_desc: "AI பகுப்பாய்வு, வெப்ப வரைபடங்கள் மற்றும் அதிகாரி மேலாண்மையுடன் முழு அணுகல்",
    login_btn: "உள்நுழைவு",
  },
  bn: {
    home: "হোম", features: "বৈশিষ্ট্য", about: "আমাদের সম্পর্কে", contact: "যোগাযোগ", login: "লগইন",
    citizen_login: "🏛️ নাগরিক লগইন", officer_login: "👮 অফিসার লগইন", admin_login: "🔐 অ্যাডমিন লগইন",
    hero_badge: "ভারত সরকারের উদ্যোগ",
    hero_title: "জনরক্ষা",
    hero_sub: "AI-চালিত জাতীয় অভিযোগ নিষ্পত্তি ও পর্যবেক্ষণ ব্যবস্থা",
    hero_desc: "বুদ্ধিমান অভিযোগ সমাধান, রিয়েল-টাইম ট্র্যাকিং এবং স্বচ্ছ ভারতের জন্য AI-চালিত শাসন দিয়ে নাগরিকদের ক্ষমতায়ন।",
    hero_btn1: "অভিযোগ দাখিল",
    hero_btn2: "অফিসার পোর্টাল",
    feat_title: "বুদ্ধিমান শাসন বৈশিষ্ট্য",
    feat_sub: "ভারত জুড়ে নাগরিক অভিযোগ প্রক্রিয়া করতে AI দ্বারা চালিত।",
    stats_title: "জাতীয় অভিযোগ পরিসংখ্যান",
    portal_title: "আপনার পোর্টাল অ্যাক্সেস করুন",
    portal_sub: "এগিয়ে যেতে আপনার ভূমিকা বেছে নিন",
    citizen_portal: "নাগরিক পোর্টাল",
    citizen_desc: "অভিযোগ দাখিল, অবস্থা ট্র্যাক করুন এবং AI প্রকল্প সুপারিশ পান",
    officer_portal: "অফিসার পোর্টাল",
    officer_desc: "বিভাগীয় অভিযোগ পরিচালনা, অবস্থা আপডেট এবং বিশ্লেষণ দেখুন",
    admin_portal: "অ্যাডমিন পোর্টাল",
    admin_desc: "AI বিশ্লেষণ, হিটম্যাপ এবং অফিসার ব্যবস্থাপনার সাথে সম্পূর্ণ অ্যাক্সেস",
    login_btn: "লগইন",
  },
  te: {
    home: "హోమ్", features: "లక్షణాలు", about: "గురించి", contact: "సంప్రదింపు", login: "లాగిన్",
    citizen_login: "🏛️ పౌర లాగిన్", officer_login: "👮 అధికారి లాగిన్", admin_login: "🔐 అడ్మిన్ లాగిన్",
    hero_badge: "భారత ప్రభుత్వ చొరవ",
    hero_title: "జనరక్ష",
    hero_sub: "AI-ఆధారిత జాతీయ ఫిర్యాదు పరిష్కార & పర్యవేక్షణ వ్యవస్థ",
    hero_desc: "తెలివైన ఫిర్యాదు పరిష్కారం, రియల్-టైమ్ ట్రాకింగ్ మరియు పారదర్శక భారత్ కోసం AI-ఆధారిత పాలనతో పౌరులను సాధికారం చేయడం.",
    hero_btn1: "ఫిర్యాదు దాఖలు",
    hero_btn2: "అధికారి పోర్టల్",
    feat_title: "తెలివైన పాలన లక్షణాలు",
    feat_sub: "భారతదేశం అంతటా పౌర ఫిర్యాదులను ప్రాసెస్ చేయడానికి AI ద్వారా నడపబడుతోంది.",
    stats_title: "జాతీయ ఫిర్యాదు గణాంకాలు",
    portal_title: "మీ పోర్టల్‌ని యాక్సెస్ చేయండి",
    portal_sub: "కొనసాగించడానికి మీ పాత్రను ఎంచుకోండి",
    citizen_portal: "పౌర పోర్టల్",
    citizen_desc: "ఫిర్యాదు దాఖలు, స్థితి ట్రాక్ చేయండి మరియు AI పథకం సిఫార్సులు పొందండి",
    officer_portal: "అధికారి పోర్టల్",
    officer_desc: "విభాగ ఫిర్యాదులను నిర్వహించండి, స్థితి నవీకరించండి మరియు విశ్లేషణలు చూడండి",
    admin_portal: "అడ్మిన్ పోర్టల్",
    admin_desc: "AI విశ్లేషణలు, హీట్‌మ్యాప్‌లు మరియు అధికారి నిర్వహణతో పూర్తి యాక్సెస్",
    login_btn: "లాగిన్",
  },
};

export type TKey = keyof typeof translations.en;

const LangContext = createContext<{
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: (key: TKey) => string;
}>({ lang: "en", setLang: () => {}, t: (k) => k });

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<LangCode>("en");
  const setLang = (l: LangCode) => {
    setLangState(l);
    document.documentElement.lang = l;
  };
  const t = (key: TKey): string => translations[lang][key] || translations.en[key];
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
