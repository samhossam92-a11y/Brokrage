import { useLanguage } from "@/lib/context";
import { brokers, Broker } from "@/lib/data";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import RecommendedBrokers from "@/components/RecommendedBrokers";

export default function Results() {
  const { t, language } = useLanguage();
  const [matchedBrokers, setMatchedBrokers] = useState<(Broker & { score: number; matchReasons: string[] })[]>([]);

  useEffect(() => {
    const rawSelections = localStorage.getItem("consultation_selections");
    if (!rawSelections) return;
    
    const selections = JSON.parse(rawSelections);
    
    // Matching Logic - Prompt E Rules
    const scored = brokers.map(broker => {
      let score = 0;
      let reasons: string[] = [];

      // 1. Mandatory Filters
      // Specialization match
      const specMap = {
        living: "Residential",
        investment: "Investment",
        consultation: "Advisory"
      };
      if (broker.specialization !== specMap[selections.purpose as keyof typeof specMap]) {
        return null;
      }

      // Overlapping area
      if (!broker.areas.includes(selections.preferred_area)) {
        return null;
      }

      // Deal type compatibility
      if (selections.payment_type !== "not_decided") {
        const brokerSupports = broker.payment_support.toLowerCase();
        const buyerWants = selections.payment_type.toLowerCase();
        if (brokerSupports !== "both" && brokerSupports !== buyerWants) {
          return null;
        }
      }

      // 2. Scoring Rules
      // Matching communication style -> +2 points
      if (broker.communication_style.toLowerCase() === selections.broker_style) {
        score += 2;
        reasons.push(language === 'ar' ? "تطابق في أسلوب التواصل" : "Matching communication style");
      }

      // Exact purpose match -> +2 points
      // (Since we filtered by specialization, we add points for exact matching role/scope)
      score += 2;
      reasons.push(language === 'ar' ? "متخصص في طلبك" : "Expert in your requirement");

      // Broader experience -> +1 point
      if (broker.experience_level === "Senior" || broker.areas.length > 2) {
        score += 1;
        reasons.push(language === 'ar' ? "خبرة واسعة في السوق" : "Extensive market experience");
      }

      return { ...broker, score, matchReasons: reasons };
    })
    .filter((b): b is (Broker & { score: number; matchReasons: string[] }) => b !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

    setMatchedBrokers(scored);
  }, [language]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-16 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold"
        >
          <CheckCircle2 size={16} />
          <span>{t("chat.analyzing")}</span>
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
          {t("results.title")}
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t("results.subtitle")}
        </p>
      </div>

      <RecommendedBrokers brokers={matchedBrokers} />
    </div>
  );
}
