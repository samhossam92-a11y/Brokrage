import { useLanguage } from "@/lib/context";
import { Broker } from "@/lib/data";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Award, CheckCircle2 } from "lucide-react";

interface RecommendedBrokersProps {
  brokers: (Broker & { score: number; matchReasons: string[] })[];
}

export default function RecommendedBrokers({ brokers }: RecommendedBrokersProps) {
  const { t, language } = useLanguage();

  if (brokers.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          {language === "ar" ? "للأسف مفيش وسطاء مطابقين حالياً" : "Sorry, no matching brokers found"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-10">
      {brokers.map((broker, index) => (
        <motion.div
          key={broker.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.15 }}
          className="bg-white rounded-[2rem] p-8 shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-500 group relative overflow-hidden"
        >
          {/* Recommended Label */}
          <div className="absolute top-0 right-0 px-6 py-2 bg-primary text-primary-foreground font-bold rounded-bl-[2rem] text-sm z-10">
            {language === 'ar' ? "مناسب ليك" : "Recommended for you"}
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Profile Side */}
            <div className="relative shrink-0 mx-auto md:mx-0">
              <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-background">
                <img 
                  src={broker.image} 
                  alt={language === 'en' ? broker.name.en : broker.name.ar}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white px-3 py-1.5 rounded-2xl shadow-lg border border-border flex items-center gap-1.5">
                <Star className="w-4 h-4 text-accent fill-accent" />
                <span className="font-bold text-sm">{broker.rating}</span>
              </div>
            </div>

            {/* Info Side */}
            <div className="flex-1 space-y-6 text-center md:text-start w-full">
              <div className="space-y-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h2 className="text-3xl font-bold text-foreground">
                    {language === 'en' ? broker.name.en : broker.name.ar}
                  </h2>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <Badge variant="secondary" className="px-4 py-1 text-sm font-medium rounded-full bg-secondary/50 text-secondary-foreground border-none">
                      {language === 'en' ? broker.role.en : broker.role.ar}
                    </Badge>
                    <Badge variant="outline" className="px-4 py-1 text-sm font-medium rounded-full border-primary/20 text-primary">
                      {broker.communication_style}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-muted/30">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-start">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("results.specialty")}</p>
                    <p className="text-sm font-semibold">{language === 'en' ? broker.areas.join(", ") : broker.areas.map(a => t(`chat.opt_${a}`)).join("، ")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-muted/30">
                  <Award className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-start">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("results.experience")}</p>
                    <p className="text-sm font-semibold">{broker.experience_level === "Senior" ? (language === 'en' ? "10+ Years" : "أكثر من ١٠ سنوات") : (language === 'en' ? "5+ Years" : "أكثر من ٥ سنوات")}</p>
                  </div>
                </div>
              </div>

              {/* Why this match */}
              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                <p className="text-sm font-bold text-primary flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  {language === 'ar' ? "ليه البروكر ده مناسب ليك:" : "Why this match:"}
                </p>
                <ul className="grid gap-2">
                  {broker.matchReasons.map((reason, i) => (
                    <li key={i} className="text-sm text-foreground/80 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
