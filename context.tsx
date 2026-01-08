import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    // Nav
    "nav.logo": "Aman",
    "nav.start": "Find My Broker",
    "nav.broker_join": "Are you a broker? Join the platform",
    
    // Broker Landing
    "broker.hero_title": "Let your reputation work instead of ads",
    "broker.hero_subtitle": "Your name appears to the right buyer, not just anyone",
    "broker.cta": "Create your broker profile",
    "broker.cta_sub": "Registration is free in the current stage, and no fees will be collected without prior notice",
    "broker.trust_1": "No Ads",
    "broker.trust_2": "No Fake Leads",
    "broker.trust_3": "Recommendation based on experience and behavior",
    "broker.how_title": "How it works",
    "broker.how_step1": "Buyer answers a few questions",
    "broker.how_step2": "System recommends a suitable broker",
    "broker.how_step3": "Your name appears to the right client",
    "broker.filter_title": "This platform is not suitable for every broker",
    "broker.filter_text": "If you work with pressure or unrealistic promises, this platform is not for you. We are looking for brokers who work with trust and calm.",

    // Broker Onboarding Placeholder
    "broker.onboarding_title": "Create Broker Profile",
    "broker.onboarding_subtitle": "We are preparing your profile setup steps. Join us in the next step.",
    "broker.onboarding_btn": "Start Creating Profile",
    "broker.onboarding_steps_placeholder": "Registration steps will appear here",
    "broker.intro_title": "Before you start...",
    "broker.intro_point1": "The platform recommends brokers, doesn't advertise them",
    "broker.intro_point2": "Your name appears to suitable clients",
    "broker.intro_point3": "The platform is not suitable for those who work with pressure",
    "broker.intro_agree": "I understood the nature of the platform and agree to continue",
    "broker.intro_continue": "Continue creating profile",

    // Broker Onboarding Steps
    "broker.step_title_1": "Create Broker Profile – Basic Information",
    "broker.step_title_2": "Nature of Work",
    "broker.step_counter": "Step",
    "broker.step_of": "of",
    "broker.full_name": "Full Name",
    "broker.profile_photo": "Profile Photo",
    "broker.years_experience": "Years of Experience",
    "broker.company_status": "Do you work with a real estate development company?",
    "broker.opt_yes": "Yes",
    "broker.opt_no_freelance": "No, I'm a freelance broker",
    "broker.company_name": "Real Estate Development Company Name",
    "broker.nature_of_work": "What is your nature of work?",
    "broker.opt_residential": "Residential",
    "broker.opt_investment": "Investment",
    "broker.opt_advisor": "Real Estate Advisor",
    "broker.residential_type": "What do you work with in residential?",
    "broker.opt_rentals": "Rentals",
    "broker.opt_sales": "Sales (Ownership)",
    "broker.opt_both": "Both",
    "broker.investment_type": "Type of Investment (Max 2)",
    "broker.opt_offices": "Administrative Offices",
    "broker.opt_retail": "Retail Shops",
    "broker.opt_pharmacies": "Pharmacies",
    "broker.investment_mode": "How do you invest?",
    "broker.advisor_company_required": "Company status is required for Advisor role",
    "broker.advisor_position": "Administrative Position",
    "broker.opt_sales_manager": "Sales Manager",
    "broker.opt_marketing_manager": "Marketing Manager",
    "broker.opt_customer_relations": "Customer Relations Manager",
    "broker.opt_business_dev": "Business Development",
    "broker.opt_senior_consultant": "Senior Consultant",
    "broker.advisor_experience_error": "Less than 5 years of experience – Advisor role is not available",
    "broker.advisor_error_message": "Cannot register as an advisor. Please choose residential or investment instead.",
    "broker.error_advisor_requirements": "Advisor role requires: Company employee + 5+ years experience",
    "broker.btn_next": "Next",
    "broker.btn_save": "Save and Continue",
    "broker.validation_required": "All fields are required",

    // Hero
    "hero.title": "Choose the right broker before choosing the property",
    "hero.subtitle": "We help you choose a suitable broker based on your needs and real experiences... not ads",
    "hero.cta": "Let us recommend a broker",
    "hero.trust_line": "🔒 No registration – 🤖 Smart recommendation – ⭐ Based on real experiences",

    // Chat
    "chat.welcome": "Let us help you choose the best broker for you in less than two minutes.",
    "chat.welcome_sub": "We'll ask a few simple questions and give you a thoughtful recommendation.",
    "chat.start_btn": "Start Selection",
    
    // Q1: Purpose
    "chat.q_purpose": "What is the purpose of the property?",
    "chat.opt_living": "🏠 Living",
    "chat.opt_investment": "📈 Investment",
    "chat.opt_consultation": "🧠 Consultation",
    
    // Q2: Residential Type
    "chat.q_residential_mode": "What are you looking for?",
    "chat.opt_buy": "🏡 Buy",
    "chat.opt_rent": "🏠 Rent",

    // Q3: Budget Buy
    "chat.q_budget_buy": "Approximately what is your budget?",
    "chat.opt_buy_lt2m": "Less than 2M",
    "chat.opt_buy_2m_4m": "2M to 4M",
    "chat.opt_buy_4m_7m": "4M to 7m",
    "chat.opt_buy_gt7m": "More than 7M",

    // Q3: Budget Rent
    "chat.q_budget_rent": "What is your monthly rent budget?",
    "chat.opt_rent_lt5k": "Less than 5,000",
    "chat.opt_rent_5k_8k": "5,000 to 8,000",
    "chat.opt_rent_8k_12k": "8,000 to 12,000",
    "chat.opt_rent_gt12k": "More than 12,000",

    // Q2: Investment Type
    "chat.q_investment_type": "What type of investment are you considering?",
    "chat.opt_offices": "🏢 Offices",
    "chat.opt_retail": "🏬 Retail",
    "chat.opt_pharmacies": "💊 Pharmacies",

    // Q3: Investment Mode (Pharmacy/Commercial)
    "chat.q_pharmacy_mode": "For what purpose will you invest in a pharmacy?",
    "chat.q_commercial_mode": "How will you invest?",

    // Q4: Area
    "chat.q_area": "Which area are you interested in?",
    "chat.opt_new_cairo": "New Cairo",
    "chat.opt_sheikh_zayed": "Sheikh Zayed",
    "chat.opt_new_capital": "New Capital",
    "chat.opt_nasr_city": "Nasr City",
    "chat.opt_heliopolis": "Heliopolis",
    "chat.opt_shorouk": "El Shorouk",
    "chat.opt_madinaty": "Madinaty",
    "chat.opt_other_area": "Write another area",

    // Q5: Payment
    "chat.q_payment_type": "Will you buy Cash or Installments?",
    "chat.opt_cash": "Cash",
    "chat.opt_installments": "Installments",
    "chat.opt_not_decided": "Not decided yet",

    // Q6: Broker Style
    "chat.q_broker_style": "How would you like the broker to deal with you?",
    "chat.opt_calm": "Calm and understands me",
    "chat.opt_fast": "Fast and gets it done",
    "chat.opt_analytical": "Analytical and talks numbers",
    "chat.opt_no_pref": "No preference",

    // Placeholders
    "chat.next_steps": "We will continue with a few more simple questions...",
    "chat.ok_continue": "Great, let's continue...",
    "chat.consultation_start": "We will start a personalized consultation journey for you...",
    "chat.analyzing": "Perfect 👍 we are preparing the best recommendations for you",

    "chat.typing": "Aman is typing...",
  },
  ar: {
    // Nav
    "nav.logo": "أمان",
    "nav.start": "خلّينا نرشّح لك بروكر",
    "nav.broker_join": "هل أنت بروكر؟ انضم للمنصة",

    // Broker Landing
    "broker.hero_title": "خلّي سمعتك تشتغل بدل الإعلانات",
    "broker.hero_subtitle": "اسمك يظهر للمشتري المناسب\nمش لأي حد وخلاص",
    "broker.cta": "أنشئ بروفايلك كبروكر",
    "broker.cta_sub": "التسجيل مجاني في المرحلة الحالية\nولن يتم تحصيل أي رسوم بدون إشعار مسبق",
    "broker.trust_1": "بدون إعلانات",
    "broker.trust_2": "بدون Leads وهمية",
    "broker.trust_3": "الترشيح مبني على الخبرة والسلوك",
    "broker.how_title": "إزاي المنصة بتشتغل؟",
    "broker.how_step1": "المشتري يجاوب شوية أسئلة",
    "broker.how_step2": "النظام يرشّح بروكر مناسب",
    "broker.how_step3": "اسمك يظهر للعميل الصح",
    "broker.filter_title": "المنصة دي مش مناسبة لكل بروكر",
    "broker.filter_text": "لو بتشتغل بالضغط أو وعود غير واقعية\nالمنصة دي مش ليك\n\nإحنا بندوّر على بروكرز بيشتغلوا بثقة وهدوء",

    // Broker Onboarding Placeholder
    "broker.onboarding_title": "إنشاء بروفايل بروكر",
    "broker.onboarding_subtitle": "إحنا بنجهّز خطوات إنشاء بروفايلك\nوهنمشي معاك خطوة بخطوة",
    "broker.onboarding_btn": "ابدأ إنشاء البروفايل",
    "broker.onboarding_steps_placeholder": "خطوات التسجيل هتظهر هنا",
    "broker.intro_title": "قبل ما تبدأ…",
    "broker.intro_point1": "المنصة بترشّح بروكرز، مش بتعلن عنهم",
    "broker.intro_point2": "اسمك بيظهر لعملاء مناسبين ليك",
    "broker.intro_point3": "المنصة مش مناسبة للي بيشتغل بالضغط",
    "broker.intro_agree": "فهمت طبيعة المنصة وموافق أكمل",
    "broker.intro_continue": "كمّل إنشاء البروفايل",

    // Broker Onboarding Steps
    "broker.step_title_1": "إنشاء بروفايل بروكر – البيانات الأساسية",
    "broker.step_title_2": "طبيعة شغلك العقاري",
    "broker.step_counter": "الخطوة",
    "broker.step_of": "من",
    "broker.full_name": "الاسم الكامل",
    "broker.profile_photo": "صورة شخصية",
    "broker.years_experience": "عدد سنين الخبرة",
    "broker.company_status": "هل تعمل مع شركة تطوير عقاري؟",
    "broker.opt_yes": "نعم",
    "broker.opt_no_freelance": "لا، بروكر فري لانس",
    "broker.company_name": "اسم شركة التطوير العقاري",
    "broker.nature_of_work": "طبيعة شغلك العقاري إيه؟",
    "broker.opt_residential": "سكني",
    "broker.opt_investment": "استثمار",
    "broker.opt_advisor": "مستشار عقاري",
    "broker.residential_type": "بتشتغل في السكني على إيه؟",
    "broker.opt_rentals": "إيجارات",
    "broker.opt_sales": "تمليك",
    "broker.opt_both": "الاتنين",
    "broker.investment_type": "نوع الاستثمار (الحد الأقصى 2)",
    "broker.opt_offices": "مكاتب إدارية",
    "broker.opt_retail": "محلات تجارية",
    "broker.opt_pharmacies": "صيدليات",
    "broker.investment_mode": "طريقة الاستثمار؟",
    "broker.advisor_company_required": "حالة العمل مع شركة مطلوبة لدور المستشار",
    "broker.advisor_position": "المنصب الإداري",
    "broker.opt_sales_manager": "مدير مبيعات",
    "broker.opt_marketing_manager": "مدير تسويق",
    "broker.opt_customer_relations": "مدير علاقات عملاء",
    "broker.opt_business_dev": "Business Development",
    "broker.opt_senior_consultant": "Senior Consultant",
    "broker.advisor_experience_error": "أقل من 5 سنوات خبرة – دور المستشار غير متاح",
    "broker.advisor_error_message": "لا يمكن التسجيل كمستشار عقاري. يمكنك اختيار سكني أو استثمار بدلًا من ذلك.",
    "broker.error_advisor_requirements": "دور المستشار يتطلب: موظف بشركة + 5+ سنوات خبرة",
    "broker.btn_next": "التالي",
    "broker.btn_save": "احفظ وكمل",
    "broker.validation_required": "جميع الحقول مطلوبة",

    // Hero
    "hero.title": "اختار البروكر الصح قبل ما تختار العقار",
    "hero.subtitle": "بنساعدك تختار بروكر مناسب ليك بناءً على احتياجك وتجارب حقيقية… مش إعلانات",
    "hero.cta": "خلّينا نرشّح لك بروكر",
    "hero.trust_line": "🔒 بدون تسجيل – 🤖 ترشيح ذكي – ⭐ مبني على تجارب حقيقية",

    // Chat
    "chat.welcome": "خلّينا نساعدك تختار البروكر الأنسب ليك في أقل من دقيقتين.",
    "chat.welcome_sub": "هنسألك شوية أسئلة بسيطة ونرشّح لك اختيار مدروس.",
    "chat.start_btn": "ابدأ الاختيار",
    
    // Q1: Purpose
    "chat.q_purpose": "بتستخدم العقار لغرض إيه؟",
    "chat.opt_living": "🏠 سكن",
    "chat.opt_investment": "📈 استثمار",
    "chat.opt_consultation": "🧠 استشارة",

    // Q2: Residential Type
    "chat.q_residential_mode": "بتدور على إيه؟",
    "chat.opt_buy": "🏡 شراء",
    "chat.opt_rent": "🏠 إيجار",

    // Q3: Budget Buy
    "chat.q_budget_buy": "ميزانيتك تقريبًا في حدود كام؟",
    "chat.opt_buy_lt2m": "أقل من 2 مليون",
    "chat.opt_buy_2m_4m": "من 2 لـ 4 مليون",
    "chat.opt_buy_4m_7m": "من 4 لـ 7 مليون",
    "chat.opt_buy_gt7m": "أكتر من 7 مليون",

    // Q3: Budget Rent
    "chat.q_budget_rent": "ميزانيتك الشهرية للإيجار في حدود كام؟",
    "chat.opt_rent_lt5k": "أقل من 5,000",
    "chat.opt_rent_5k_8k": "من 5,000 لـ 8,000",
    "chat.opt_rent_8k_12k": "من 8,000 لـ 12,000",
    "chat.opt_rent_gt12k": "أكتر من 12,000",

    // Q2: Investment Type
    "chat.q_investment_type": "بتفكّر في استثمار أنهي نوع؟",
    "chat.opt_offices": "🏢 مكاتب إدارية",
    "chat.opt_retail": "🏬 محلات تجارية",
    "chat.opt_pharmacies": "💊 صيدليات",

    // Q3: Investment Mode (Pharmacy/Commercial)
    "chat.q_pharmacy_mode": "هتستستثمر في صيدلية بغرض إيه؟",
    "chat.q_commercial_mode": "هتستثمر عن طريق إيه؟",

    // Q4: Area
    "chat.q_area": "حابب تكون في أنهي منطقة؟",
    "chat.opt_new_cairo": "التجمع",
    "chat.opt_sheikh_zayed": "زايد",
    "chat.opt_new_capital": "العاصمة الإدارية",
    "chat.opt_nasr_city": "مدينة نصر",
    "chat.opt_heliopolis": "مصر الجديدة",
    "chat.opt_shorouk": "الشروق",
    "chat.opt_madinaty": "مدينتي",
    "chat.opt_other_area": "اكتب منطقة تانية",

    // Q5: Payment
    "chat.q_payment_type": "هتشتري كاش ولا تقسيط؟",
    "chat.opt_cash": "كاش",
    "chat.opt_installments": "تقسيط",
    "chat.opt_not_decided": "لسه مش مقرر",

    // Q6: Broker Style
    "chat.q_broker_style": "تحب البروكر يتعامل إزاي؟",
    "chat.opt_calm": "هادي ويفهمني",
    "chat.opt_fast": "سريع وبيخلص",
    "chat.opt_analytical": "تحليلي وبيتكلم أرقام",
    "chat.opt_no_pref": "مش فارق",

    // Placeholders
    "chat.next_steps": "هنكمّل شوية أسئلة بسيطة كمان",
    "chat.ok_continue": "تمام، خلّينا نكمّل",
    "chat.consultation_start": "هنبدأ رحلة استشارة مخصصة ليك",
    "chat.analyzing": "تمام 👍 بنجهّز لك أفضل ترشيحات تناسبك",

    "chat.typing": "أمان يكتب...",
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
