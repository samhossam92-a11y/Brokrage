import { useLanguage } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, UserPlus, Search, UserCheck, ShieldAlert, AlertCircle, Handshake, Ban } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

import BrokerProfileView from "@/components/BrokerProfileView";

interface BrokerFormData {
  fullName: string;
  profilePhoto: string;
  yearsExperience: string;
  companyStatus: "yes" | "no" | "";
  companyName: string;
  brokerType: "residential" | "investment" | "advisor" | "";
  residentialScope: "rentals" | "sales" | "both" | "";
  investmentTypes: string[];
  investmentMode: "buy" | "rent" | "both" | "";
  advisorPosition: string;
  workingAreas: string[];
  dealType: "cash" | "installments" | "both" | "";
  communicationStyle: "calm" | "fast" | "analytical" | "";
  ethicalCommitment: boolean;
}

export default function BrokerLanding() {
  const { t, language } = useLanguage();
  const [showIntroModal, setShowIntroModal] = useState(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showSuccessSection, setShowSuccessSection] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [advisorError, setAdvisorError] = useState("");
  const [finalData, setFinalData] = useState<BrokerFormData | null>(null);
  const [formData, setFormData] = useState<BrokerFormData>({
    fullName: "",
    profilePhoto: "",
    yearsExperience: "",
    companyStatus: "",
    companyName: "",
    brokerType: "",
    residentialScope: "",
    investmentTypes: [],
    investmentMode: "",
    advisorPosition: "",
    workingAreas: [],
    dealType: "",
    communicationStyle: "",
    ethicalCommitment: false,
  });

  const handleOpenIntro = () => {
    setShowIntroModal(true);
    setShowPreview(false);
    setShowSuccessSection(false);
    setAgreed(false);
  };

  const handleContinueToOnboarding = () => {
    setShowIntroModal(false);
    setShowOnboardingModal(true);
    setCurrentStep(1);
    setAdvisorError("");
  };

  const isStep1Valid = () => {
    return (
      formData.fullName.trim() !== "" &&
      formData.yearsExperience.trim() !== "" &&
      formData.companyStatus !== "" &&
      (formData.companyStatus === "no" || formData.companyName.trim() !== "")
    );
  };

  const handleBrokerTypeChange = (type: string) => {
    setAdvisorError("");
    
    if (type === "advisor") {
      const exp = parseInt(formData.yearsExperience);
      if (formData.companyStatus !== "yes") {
        setAdvisorError(language === "ar" ? "لا يمكن التسجيل كمستشار عقاري. يجب أن تعمل حاليًا مع شركة تطوير عقاري." : "Cannot register as a consultant. You must currently work with a developer.");
        return;
      }
      if (isNaN(exp) || exp < 5) {
        setAdvisorError(language === "ar" ? "لا يمكن التسجيل كمستشار عقاري. يجب أن تكون الخبرة 5 سنوات أو أكثر." : "Cannot register as a consultant. Experience must be 5 years or more.");
        return;
      }
    }
    
    setFormData(prev => ({
      ...prev,
      brokerType: type as any,
      residentialScope: "",
      investmentTypes: [],
      investmentMode: "",
      advisorPosition: "",
    }));
  };

  const toggleInvestmentType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      investmentTypes: prev.investmentTypes.includes(type)
        ? prev.investmentTypes.filter(t => t !== type)
        : prev.investmentTypes.length < 2
          ? [...prev.investmentTypes, type]
          : prev.investmentTypes,
    }));
  };

  const toggleWorkingArea = (area: string) => {
    setFormData(prev => ({
      ...prev,
      workingAreas: prev.workingAreas.includes(area)
        ? prev.workingAreas.filter(a => a !== area)
        : [...prev.workingAreas, area],
    }));
  };

  const isStep2Valid = () => {
    if (!formData.brokerType) return false;
    
    if (formData.brokerType === "residential") {
      return formData.residentialScope !== "";
    }
    
    if (formData.brokerType === "investment") {
      return formData.investmentTypes.length > 0 && formData.investmentMode !== "";
    }
    
    if (formData.brokerType === "advisor") {
      return (
        formData.companyStatus === "yes" &&
        parseInt(formData.yearsExperience) >= 5 &&
        formData.advisorPosition !== ""
      );
    }
    
    return false;
  };

  const isStep3Valid = () => {
    return formData.workingAreas.length > 0 && formData.dealType !== "";
  };

  const isStep4Valid = () => {
    return formData.communicationStyle !== "" && formData.ethicalCommitment;
  };

  const handleNext = () => {
    if (currentStep === 1 && isStep1Valid()) setCurrentStep(2);
    else if (currentStep === 2 && isStep2Valid()) setCurrentStep(3);
    else if (currentStep === 3 && isStep3Valid()) setCurrentStep(4);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSave = () => {
    if (isStep4Valid()) {
      setFinalData({ ...formData });
      setShowOnboardingModal(false);
      setShowSuccessSection(true);
    }
  };

  const handleShowPreview = () => {
    setShowSuccessSection(false);
    setShowPreview(true);
  };

  const handleReset = () => {
    setShowOnboardingModal(false);
    setShowPreview(false);
    setShowSuccessSection(false);
    setCurrentStep(1);
    setFormData({
      fullName: "",
      profilePhoto: "",
      yearsExperience: "",
      companyStatus: "",
      companyName: "",
      brokerType: "",
      residentialScope: "",
      investmentTypes: [],
      investmentMode: "",
      advisorPosition: "",
      workingAreas: [],
      dealType: "",
      communicationStyle: "",
      ethicalCommitment: false,
    });
  };

  return (
    <div className="flex flex-col min-h-screen" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Conditionally render content based on state */}
      {!showSuccessSection && !showPreview ? (
        <>
          {/* Hero Section */}
          <section className="pt-20 pb-16 px-4 bg-gradient-to-b from-primary/5 to-transparent">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight"
              >
                {t("broker.hero_title")}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl text-muted-foreground whitespace-pre-line"
              >
                {t("broker.hero_subtitle")}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center gap-4 pt-8"
              >
                <Button 
                  size="lg" 
                  onClick={handleOpenIntro}
                  className="h-16 px-10 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all"
                >
                  {t("broker.cta")}
                </Button>
                <p className="text-sm text-muted-foreground whitespace-pre-line max-w-xs mx-auto">
                  {t("broker.cta_sub")}
                </p>
              </motion.div>
            </div>
          </section>

          {/* Trust Section */}
          <section className="py-12 px-4 border-y border-border/50 bg-white/50">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-border/50 shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-primary shrink-0" />
                  <p className="text-lg font-bold text-foreground">
                    {t(`broker.trust_${i}`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* How it Works */}
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-3xl font-bold text-center">{t("broker.how_title")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Search className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-bold text-lg">{t("broker.how_step1")}</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <UserCheck className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-bold text-lg">{t("broker.how_step2")}</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <UserPlus className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-bold text-lg">{t("broker.how_step3")}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Filter Message */}
          <section className="py-20 px-4 bg-primary/5 border-t border-border/50">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary">
                <ShieldAlert size={32} />
              </div>
              <h2 className="text-3xl font-bold">{t("broker.filter_title")}</h2>
              <p className="text-xl text-muted-foreground whitespace-pre-line leading-relaxed">
                {t("broker.filter_text")}
              </p>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col items-center gap-4 pt-8"
              >
                <Button 
                  size="lg" 
                  onClick={handleOpenIntro}
                  className="h-16 px-10 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all"
                >
                  {t("broker.cta")}
                </Button>
                <p className="text-sm text-muted-foreground whitespace-pre-line max-w-xs mx-auto">
                  {t("broker.cta_sub")}
                </p>
              </motion.div>
            </div>
          </section>
        </>
      ) : null}

      {/* Success Confirmation Section */}
      <AnimatePresence>
        {showSuccessSection && (
          <section className="fixed inset-0 z-50 flex items-center justify-center bg-background">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl w-full text-center space-y-8 p-12 rounded-[3rem] border border-border bg-card shadow-2xl shadow-primary/5"
            >
              <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-foreground">
                  {language === "ar" ? "تم إنشاء بروفايلك بنجاح" : "Profile Created Successfully"}
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {language === "ar" ? "سيتم مراجعته وتفعيله خلال وقت قصير" : "It will be reviewed and activated shortly"}
                </p>
              </div>
              <div className="flex flex-col gap-4 pt-6">
                <Button 
                  size="lg" 
                  className="h-16 rounded-2xl text-xl font-bold shadow-xl shadow-primary/20"
                  onClick={handleShowPreview}
                >
                  {language === "ar" ? "معاينة البروفايل الخاص بك" : "Preview Your Profile"}
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={handleReset}
                  className="h-12 rounded-xl font-medium"
                >
                  {language === "ar" ? "العودة للرئيسية" : "Back to Home"}
                </Button>
              </div>
            </motion.div>
          </section>
        )}
      </AnimatePresence>

      {/* Profile Preview Section */}
      <AnimatePresence>
        {showPreview && finalData && (
          <section className="fixed inset-0 z-50 overflow-y-auto bg-background py-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">{language === "ar" ? "معاينة البروفايل" : "Profile Preview"}</h2>
                <p className="text-muted-foreground">{language === "ar" ? "هكذا سيظهر بروفايلك للعملاء" : "How your profile will appear to buyers"}</p>
              </div>
              
              <BrokerProfileView data={finalData} />

              <div className="flex justify-center gap-4 pt-8">
                <Button variant="outline" size="lg" onClick={() => { setShowPreview(false); setShowOnboardingModal(true); setCurrentStep(4); }} className="h-14 px-8 rounded-2xl font-bold">
                  {language === "ar" ? "تعديل البيانات" : "Edit Details"}
                </Button>
                <Button 
                  size="lg"
                  onClick={handleReset}
                  className="h-14 px-12 rounded-2xl font-bold shadow-lg"
                >
                  {language === "ar" ? "إغلاق المعاينة" : "Close Preview"}
                </Button>
              </div>
            </motion.div>
          </section>
        )}
      </AnimatePresence>

      {/* Intro Modal */}
      <Dialog open={showIntroModal} onOpenChange={setShowIntroModal}>
        <DialogContent className="sm:max-w-md rounded-[2rem] p-8">
          <DialogHeader className="space-y-4 text-center">
            <DialogTitle className="text-3xl font-bold text-foreground">
              {t("broker.intro_title")}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-6 text-start">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Search size={24} />
              </div>
              <p className="text-lg font-medium leading-tight">{t("broker.intro_point1")}</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Handshake size={24} />
              </div>
              <p className="text-lg font-medium leading-tight">{t("broker.intro_point2")}</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Ban size={24} />
              </div>
              <p className="text-lg font-medium leading-tight">{t("broker.intro_point3")}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
            <Checkbox id="agree" checked={agreed} onCheckedChange={(checked) => setAgreed(!!checked)} />
            <Label htmlFor="agree" className="text-sm font-medium leading-none cursor-pointer select-none">
              {t("broker.intro_agree")}
            </Label>
          </div>

          <div className="flex justify-center pt-6">
            <Button 
              size="lg" 
              disabled={!agreed}
              className="h-16 px-10 rounded-2xl text-xl font-bold shadow-xl w-full"
              onClick={handleContinueToOnboarding}
            >
              {t("broker.intro_continue")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Onboarding Modal */}
      <Dialog open={showOnboardingModal} onOpenChange={setShowOnboardingModal}>
        <DialogContent className="sm:max-w-lg rounded-[2rem] p-8 max-h-[90vh] overflow-y-auto">
          <div className="mb-6 flex items-center justify-between text-sm font-bold text-muted-foreground bg-muted/30 p-3 rounded-xl">
            <span>{language === "ar" ? `الخطوة ${currentStep} / 4` : `Step ${currentStep} / 4`}</span>
            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                className="space-y-6"
              >
                <div className="text-center"><h2 className="text-2xl font-bold">{language === "ar" ? "إنشاء بروفايل بروكر – البيانات الأساسية" : "Create Broker Profile – Basic Info"}</h2></div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "الاسم الكامل" : "Full Name"}</Label>
                    <Input value={formData.fullName} onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))} className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "صورة شخصية" : "Profile Photo"}</Label>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border overflow-hidden">
                        {formData.profilePhoto ? <img src={formData.profilePhoto} className="w-full h-full object-cover" /> : <UserPlus className="text-muted-foreground" />}
                      </div>
                      <Button variant="outline" size="sm" className="rounded-xl">{language === "ar" ? "تحميل صورة" : "Upload Photo"}</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "عدد سنين الخبرة" : "Years of Experience"}</Label>
                    <Input type="number" value={formData.yearsExperience} onChange={(e) => setFormData(prev => ({ ...prev, yearsExperience: e.target.value }))} className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-3">
                    <Label>{language === "ar" ? "هل تعمل مع شركة تطوير عقاري؟" : "Do you work with a developer?"}</Label>
                    <RadioGroup value={formData.companyStatus} onValueChange={(val) => setFormData(prev => ({ ...prev, companyStatus: val as any, companyName: val === "no" ? "" : prev.companyName }))} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="yes" id="yes" /><Label htmlFor="yes" className="cursor-pointer flex-1">{language === "ar" ? "نعم" : "Yes"}</Label></div>
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="no" id="no" /><Label htmlFor="no" className="cursor-pointer flex-1">{language === "ar" ? "لا، بروكر فري لانس" : "No, Freelance Broker"}</Label></div>
                    </RadioGroup>
                  </div>
                  {formData.companyStatus === "yes" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-2">
                      <Label>{language === "ar" ? "اسم شركة التطوير العقاري" : "Developer Company Name"}</Label>
                      <Input value={formData.companyName} onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))} className="rounded-xl h-12" />
                    </motion.div>
                  )}
                </div>
                <Button disabled={!isStep1Valid()} onClick={handleNext} className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg">{language === "ar" ? "التالي" : "Next"}</Button>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                className="space-y-6"
              >
                <div className="text-center"><h2 className="text-2xl font-bold">{language === "ar" ? "طبيعة شغلك العقاري" : "Nature of Your Work"}</h2></div>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>{language === "ar" ? "طبيعة شغلك العقاري إيه؟" : "What is the nature of your work?"}</Label>
                    <RadioGroup value={formData.brokerType} onValueChange={handleBrokerTypeChange} className="grid grid-cols-1 gap-2">
                      {[{ id: "residential", label: language === "ar" ? "سكني" : "Residential" }, { id: "investment", label: language === "ar" ? "استثمار" : "Investment" }, { id: "advisor", label: language === "ar" ? "مستشار عقاري" : "Real Estate Advisor" }].map(option => (
                        <div key={option.id} className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value={option.id} id={option.id} /><Label htmlFor={option.id} className="cursor-pointer flex-1 font-bold">{option.label}</Label></div>
                      ))}
                    </RadioGroup>
                  </div>
                  {advisorError && (
                    <div className="p-4 rounded-xl bg-destructive/10 text-destructive flex items-start gap-3 border border-destructive/20"><AlertCircle className="shrink-0 mt-1" size={20} /><p className="text-sm font-medium leading-relaxed">{advisorError}</p></div>
                  )}
                  {formData.brokerType === "residential" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                      <Label className="text-primary font-bold">{language === "ar" ? "بتشتغل في السكني على إيه؟" : "Focus Areas"}</Label>
                      <RadioGroup value={formData.residentialScope} onValueChange={(val) => setFormData(prev => ({ ...prev, residentialScope: val as any }))} className="flex flex-col gap-2">
                        {[{ id: "rentals", label: language === "ar" ? "إيجارات" : "Rentals" }, { id: "sales", label: language === "ar" ? "تمليك" : "Sales" }, { id: "both", label: language === "ar" ? "الاتنين" : "Both" }].map(opt => (
                          <div key={opt.id} className="flex items-center gap-2"><RadioGroupItem value={opt.id} id={opt.id} /><Label htmlFor={opt.id} className="cursor-pointer">{opt.label}</Label></div>
                        ))}
                      </RadioGroup>
                    </motion.div>
                  )}
                  {formData.brokerType === "investment" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                      <div className="space-y-3">
                        <Label className="text-primary font-bold">{language === "ar" ? "نوع الاستثمار (حد أقصى 2)" : "Investment Types"}</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {[{ id: "admin", label: language === "ar" ? "مكاتب إدارية" : "Offices" }, { id: "commercial", label: language === "ar" ? "محلات تجارية" : "Retail" }, { id: "pharmacy", label: language === "ar" ? "صيدليات" : "Pharmacies" }].map(opt => (
                            <div key={opt.id} className="flex items-center gap-2"><Checkbox id={opt.id} checked={formData.investmentTypes.includes(opt.id)} onCheckedChange={() => toggleInvestmentType(opt.id)} /><Label htmlFor={opt.id} className="text-sm cursor-pointer">{opt.label}</Label></div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3 pt-4 border-t border-primary/10">
                        <Label className="text-primary font-bold">{language === "ar" ? "طريقة التعامل" : "Mode"}</Label>
                        <RadioGroup value={formData.investmentMode} onValueChange={(val) => setFormData(prev => ({ ...prev, investmentMode: val as any }))} className="flex flex-col gap-2">
                          <div className="flex items-center gap-2"><RadioGroupItem value="buy" id="buy" /><Label htmlFor="buy">{language === "ar" ? "شراء" : "Buy"}</Label></div>
                          <div className="flex items-center gap-2"><RadioGroupItem value="rent" id="rent" /><Label htmlFor="rent">{language === "ar" ? "إيجار" : "Rent"}</Label></div>
                          <div className="flex items-center gap-2"><RadioGroupItem value="both" id="both" /><Label htmlFor="both">{language === "ar" ? "الاتنين" : "Both"}</Label></div>
                        </RadioGroup>
                      </div>
                    </motion.div>
                  )}
                  {formData.brokerType === "advisor" && !advisorError && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                      <div className="space-y-2">
                        <Label className="text-primary font-bold">{language === "ar" ? "المنصب الإداري" : "Position"}</Label>
                        <select className="w-full h-10 rounded-xl bg-background border border-border px-3 text-sm" value={formData.advisorPosition} onChange={(e) => setFormData(prev => ({ ...prev, advisorPosition: e.target.value }))}>
                          <option value="">{language === "ar" ? "اختر المنصب" : "Select"}</option>
                          <option value="sales_manager">{language === "ar" ? "مدير مبيعات" : "Sales Manager"}</option>
                          <option value="marketing_manager">{language === "ar" ? "مدير تسويق" : "Marketing Manager"}</option>
                          <option value="crm_manager">{language === "ar" ? "مدير علاقات عملاء" : "CRM Manager"}</option>
                          <option value="biz_dev">Business Development</option>
                          <option value="senior_consultant">Senior Consultant</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </div>
                <div className="flex gap-4 pt-4"><Button variant="outline" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-bold">{language === "ar" ? "رجوع" : "Back"}</Button><Button disabled={!isStep2Valid()} onClick={handleNext} className="flex-[2] h-14 rounded-2xl font-bold shadow-lg">{language === "ar" ? "التالي" : "Next"}</Button></div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                className="space-y-6"
              >
                <div className="text-center"><h2 className="text-2xl font-bold">{language === "ar" ? "نطاق شغلك" : "Areas & Deal Type"}</h2></div>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-lg font-bold">{language === "ar" ? "بتشتغل في أنهي مناطق؟" : "Which areas do you work in?"}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["مدينة نصر", "مصر الجديدة", "الشروق", "مدينتي", "التجمع الخامس", "العاصمة الإدارية"].map(area => (
                        <div key={area} className="flex items-center gap-2 p-2 rounded-xl border border-border bg-card">
                          <Checkbox id={area} checked={formData.workingAreas.includes(area)} onCheckedChange={() => toggleWorkingArea(area)} />
                          <Label htmlFor={area} className="cursor-pointer text-sm">{area}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-lg font-bold">{language === "ar" ? "طريقة التعامل الأساسية؟" : "Primary Deal Type?"}</Label>
                    <RadioGroup value={formData.dealType} onValueChange={(val) => setFormData(prev => ({ ...prev, dealType: val as any }))} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="cash" id="cash" /><Label htmlFor="cash" className="cursor-pointer flex-1">{language === "ar" ? "كاش" : "Cash"}</Label></div>
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="installments" id="installments" /><Label htmlFor="installments" className="cursor-pointer flex-1">{language === "ar" ? "تقسيط" : "Installments"}</Label></div>
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="both" id="both" /><Label htmlFor="both" className="cursor-pointer flex-1">{language === "ar" ? "الاتنين" : "Both"}</Label></div>
                    </RadioGroup>
                  </div>
                </div>
                <div className="flex gap-4 pt-4"><Button variant="outline" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-bold">{language === "ar" ? "رجوع" : "Back"}</Button><Button disabled={!isStep3Valid()} onClick={handleNext} className="flex-[2] h-14 rounded-2xl font-bold shadow-lg">{language === "ar" ? "التالي" : "Next"}</Button></div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                className="space-y-6"
              >
                <div className="text-center"><h2 className="text-2xl font-bold">{language === "ar" ? "أسلوبك في التعامل" : "Style & Commitment"}</h2></div>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-lg font-bold">{language === "ar" ? "أسلوبك مع العملاء؟" : "Communication Style?"}</Label>
                    <RadioGroup value={formData.communicationStyle} onValueChange={(val) => setFormData(prev => ({ ...prev, communicationStyle: val as any }))} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="calm" id="calm" /><Label htmlFor="calm" className="cursor-pointer flex-1">{language === "ar" ? "هادي وبحب أفهم احتياج العميل" : "Calm and understanding"}</Label></div>
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="fast" id="fast" /><Label htmlFor="fast" className="cursor-pointer flex-1">{language === "ar" ? "سريع ومباشر" : "Fast and direct"}</Label></div>
                      <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-card"><RadioGroupItem value="analytical" id="analytical" /><Label htmlFor="analytical" className="cursor-pointer flex-1">{language === "ar" ? "تحليلي ودقيق" : "Analytical and precise"}</Label></div>
                    </RadioGroup>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/20">
                    <Checkbox id="ethical" checked={formData.ethicalCommitment} onCheckedChange={(checked) => setFormData(prev => ({ ...prev, ethicalCommitment: !!checked }))} className="mt-1" />
                    <Label htmlFor="ethical" className="text-sm font-medium leading-relaxed cursor-pointer select-none">
                      {language === "ar" ? "أتعهد بالتعامل بأمانة وشفافية وعدم الضغط على العميل لاتخاذ قرار" : "I pledge to deal with honesty, transparency and not pressure the client to make a decision."}
                    </Label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4"><Button variant="outline" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-bold">{language === "ar" ? "رجوع" : "Back"}</Button><Button disabled={!isStep4Valid()} onClick={handleSave} className="flex-[2] h-14 rounded-2xl font-bold shadow-lg">{language === "ar" ? "إنهاء إنشاء البروفايل" : "Finish Creating Profile"}</Button></div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}
