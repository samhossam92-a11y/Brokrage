import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/lib/context";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bot, User } from "lucide-react";
import { useLocation } from "wouter";

interface Message {
  id: string;
  type: "bot" | "user";
  text?: string;
  textKey?: string;
}

type Step = 
  | "welcome" 
  | "purpose" 
  | "residential_mode" 
  | "investment_type" 
  | "commercial_mode"
  | "pharmacy_mode"
  | "budget_buy" 
  | "budget_rent"
  | "area_selection"
  | "payment_type"
  | "broker_style"
  | "finished";

export default function Consultation() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>("welcome");
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    addBotMessage("chat.welcome", 500);
    setTimeout(() => {
      addBotMessage("chat.welcome_sub", 1000);
    }, 1000);
  }, []);

  const addBotMessage = (textKey: string, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Math.random().toString(), type: "bot", textKey }]);
    }, delay);
  };

  const handleStart = () => {
    setMessages(prev => [...prev, { id: Math.random().toString(), type: "user", textKey: "chat.start_btn" }]);
    setStep("purpose");
    addBotMessage("chat.q_purpose");
  };

  const handleSelection = (key: string, value: string, labelKey: string, nextStep: Step, nextBotQ?: string) => {
    const newSelections = { ...selections, [key]: value };
    setSelections(newSelections);
    setMessages(prev => [...prev, { id: Math.random().toString(), type: "user", textKey: labelKey }]);
    
    let targetNextStep = nextStep;
    let targetNextBotQ = nextBotQ;

    if (nextStep === "payment_type") {
      const isBuying = newSelections.residential_mode === "buy" || 
                       newSelections.commercial_mode === "buy" || 
                       newSelections.pharmacy_mode === "buy";
      if (!isBuying) {
        targetNextStep = "broker_style";
        targetNextBotQ = "chat.q_broker_style";
      }
    }

    if (targetNextStep === "finished") {
      setStep("finished");
      if (targetNextBotQ) addBotMessage(targetNextBotQ);
      
      // Pass selections to results page via state if possible, or just store in session
      // For MVP mockup, we'll use localStorage to pass the context
      localStorage.setItem("consultation_selections", JSON.stringify(newSelections));
      
      if (targetNextBotQ === "chat.analyzing") {
        setTimeout(() => {
          setLocation("/results");
        }, 3000);
      }
    } else {
      setStep(targetNextStep);
      if (targetNextBotQ) {
        addBotMessage(targetNextBotQ);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 pt-8 pb-32">
      <div className="flex-1 space-y-6 overflow-y-auto">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex items-end gap-3 max-w-[85%] ${msg.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.type === "bot" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}>
                  {msg.type === "bot" ? <Bot size={16} /> : <User size={16} />}
                </div>
                <div className={`p-4 rounded-2xl shadow-sm ${
                  msg.type === "bot" 
                    ? "bg-white border border-border text-foreground rounded-bl-none rtl:rounded-bl-2xl rtl:rounded-br-none" 
                    : "bg-primary text-primary-foreground rounded-br-none rtl:rounded-br-2xl rtl:rounded-bl-none"
                }`}>
                  <p className="leading-relaxed text-[#000000]">
                    {msg.textKey ? t(msg.textKey) : msg.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <div className="flex justify-start">
             <div className="flex items-end gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="p-4 rounded-2xl rounded-bl-none rtl:rounded-bl-2xl rtl:rounded-br-none bg-white border border-border">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-lg border-t border-border p-6 z-20">
        <div className="max-w-2xl mx-auto flex justify-center">
          {!isTyping && (
            <AnimatePresence mode="wait">
              {step === "welcome" && (
                <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Button size="lg" onClick={handleStart} className="h-14 px-12 rounded-full text-lg font-bold shadow-lg">
                    {t("chat.start_btn")}
                  </Button>
                </motion.div>
              )}

              {step === "purpose" && (
                <motion.div key="purpose" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("purpose", "living", "chat.opt_living", "residential_mode", "chat.q_residential_mode")}>
                    {t("chat.opt_living")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("purpose", "investment", "chat.opt_investment", "investment_type", "chat.q_investment_type")}>
                    {t("chat.opt_investment")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => {
                    handleSelection("purpose", "consultation", "chat.opt_consultation", "finished", "chat.consultation_start");
                  }}>
                    {t("chat.opt_consultation")}
                  </Button>
                </motion.div>
              )}

              {step === "residential_mode" && (
                <motion.div key="res-mode" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("residential_mode", "buy", "chat.opt_buy", "budget_buy", "chat.q_budget_buy")}>
                    {t("chat.opt_buy")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("residential_mode", "rent", "chat.opt_rent", "budget_rent", "chat.q_budget_rent")}>
                    {t("chat.opt_rent")}
                  </Button>
                </motion.div>
              )}

              {step === "investment_type" && (
                <motion.div key="inv-type" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("investment_type", "offices", "chat.opt_offices", "commercial_mode", "chat.q_commercial_mode")}>
                    {t("chat.opt_offices")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("investment_type", "retail", "chat.opt_retail", "commercial_mode", "chat.q_commercial_mode")}>
                    {t("chat.opt_retail")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("investment_type", "pharmacies", "chat.opt_pharmacies", "pharmacy_mode", "chat.q_pharmacy_mode")}>
                    {t("chat.opt_pharmacies")}
                  </Button>
                </motion.div>
              )}

              {(step === "commercial_mode" || step === "pharmacy_mode") && (
                <motion.div key="comm-mode" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => {
                    const modeKey = step === "pharmacy_mode" ? "pharmacy_mode" : "commercial_mode";
                    handleSelection(modeKey, "buy", "chat.opt_buy", "budget_buy", "chat.q_budget_buy");
                  }}>
                    {t("chat.opt_buy")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => {
                    const modeKey = step === "pharmacy_mode" ? "pharmacy_mode" : "commercial_mode";
                    handleSelection(modeKey, "rent", "chat.opt_rent", "budget_rent", "chat.q_budget_rent");
                  }}>
                    {t("chat.opt_rent")}
                  </Button>
                </motion.div>
              )}

              {step === "budget_buy" && (
                <motion.div key="budget-buy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "lt2m", "chat.opt_buy_lt2m", "area_selection", "chat.q_area")}>
                    {t("chat.opt_buy_lt2m")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "2m_4m", "chat.opt_buy_2m_4m", "area_selection", "chat.q_area")}>
                    {t("chat.opt_buy_2m_4m")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "4m_7m", "chat.opt_buy_4m_7m", "area_selection", "chat.q_area")}>
                    {t("chat.opt_buy_4m_7m")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "gt7m", "chat.opt_buy_gt7m", "area_selection", "chat.q_area")}>
                    {t("chat.opt_buy_gt7m")}
                  </Button>
                </motion.div>
              )}

              {step === "budget_rent" && (
                <motion.div key="budget-rent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "lt5k", "chat.opt_rent_lt5k", "area_selection", "chat.q_area")}>
                    {t("chat.opt_rent_lt5k")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "5k_8k", "chat.opt_rent_5k_8k", "area_selection", "chat.q_area")}>
                    {t("chat.opt_rent_5k_8k")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "8k_12k", "chat.opt_rent_8k_12k", "area_selection", "chat.q_area")}>
                    {t("chat.opt_rent_8k_12k")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-sm font-medium" onClick={() => handleSelection("budget", "gt12k", "chat.opt_rent_gt12k", "area_selection", "chat.q_area")}>
                    {t("chat.opt_rent_gt12k")}
                  </Button>
                </motion.div>
              )}

              {step === "area_selection" && (
                <motion.div key="area" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-2 w-full">
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "new_cairo", "chat.opt_new_cairo", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_new_cairo")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "sheikh_zayed", "chat.opt_sheikh_zayed", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_sheikh_zayed")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "new_capital", "chat.opt_new_capital", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_new_capital")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "nasr_city", "chat.opt_nasr_city", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_nasr_city")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "heliopolis", "chat.opt_heliopolis", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_heliopolis")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "shorouk", "chat.opt_shorouk", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_shorouk")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "madinaty", "chat.opt_madinaty", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_madinaty")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("preferred_area", "other", "chat.opt_other_area", "payment_type", "chat.q_payment_type")}>
                    {t("chat.opt_other_area")}
                  </Button>
                </motion.div>
              )}

              {step === "payment_type" && (
                <motion.div key="payment" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("payment_type", "cash", "chat.opt_cash", "broker_style", "chat.q_broker_style")}>
                    {t("chat.opt_cash")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("payment_type", "installments", "chat.opt_installments", "broker_style", "chat.q_broker_style")}>
                    {t("chat.opt_installments")}
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl text-lg font-medium" onClick={() => handleSelection("payment_type", "not_decided", "chat.opt_not_decided", "broker_style", "chat.q_broker_style")}>
                    {t("chat.opt_not_decided")}
                  </Button>
                </motion.div>
              )}

              {step === "broker_style" && (
                <motion.div key="style" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-2 w-full">
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("broker_style", "calm", "chat.opt_calm", "finished", "chat.analyzing")}>
                    {t("chat.opt_calm")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("broker_style", "fast", "chat.opt_fast", "finished", "chat.analyzing")}>
                    {t("chat.opt_fast")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("broker_style", "analytical", "chat.opt_analytical", "finished", "chat.analyzing")}>
                    {t("chat.opt_analytical")}
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl text-sm font-medium" onClick={() => handleSelection("broker_style", "no_pref", "chat.opt_no_pref", "finished", "chat.analyzing")}>
                    {t("chat.opt_no_pref")}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
