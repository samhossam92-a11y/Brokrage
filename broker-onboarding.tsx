import { useLanguage } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function BrokerOnboardingPlaceholder() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md space-y-8"
      >
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {t("broker.onboarding_title")}
          </h1>
          <p className="text-xl text-muted-foreground whitespace-pre-line leading-relaxed">
            {t("broker.onboarding_subtitle")}
          </p>
        </div>
        
        <Button 
          size="lg" 
          className="h-16 px-10 rounded-2xl text-xl font-bold shadow-xl"
        >
          {t("broker.onboarding_btn")}
        </Button>
      </motion.div>
    </div>
  );
}
