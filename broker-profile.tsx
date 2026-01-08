import { useLanguage } from "@/lib/context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ShieldCheck, User, MapPin, Handshake, MessageSquare, Award } from "lucide-react";

export default function BrokerProfile() {
  const { language } = useLanguage();
  
  // Mock data for the profile
  const broker = {
    fullName: language === "ar" ? "أحمد محمد" : "Ahmed Mohamed",
    photo: null,
    type: "advisor", // residential | investment | advisor
    workingAreas: ["التجمع الخامس", "العاصمة الإدارية", "مدينتي"],
    dealType: "both",
    communicationStyle: "calm",
    yearsExperience: "8",
    verified: true,
  };

  const getTypeText = (type: string) => {
    if (language === "ar") {
      if (type === "residential") return "سكني";
      if (type === "investment") return "استثمار";
      return "مستشار عقاري";
    }
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const getDealTypeText = (type: string) => {
    if (language === "ar") {
      if (type === "cash") return "كاش";
      if (type === "installments") return "تقسيط";
      return "كاش وتقسيط";
    }
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const getStyleText = (style: string) => {
    if (language === "ar") {
      if (style === "calm") return "هادي وبحب أفهم احتياج العميل";
      if (style === "fast") return "سريع ومباشر";
      return "تحليلي ودقيق";
    }
    return style;
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl" dir={language === "ar" ? "rtl" : "ltr"}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Header / Basic Info */}
        <Card className="overflow-hidden border-none bg-primary/5 rounded-[2rem]">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border-4 border-background overflow-hidden">
                  {broker.photo ? (
                    <img src={broker.photo} className="w-full h-full object-cover" alt={broker.fullName} />
                  ) : (
                    <User size={64} className="text-muted-foreground" />
                  )}
                </div>
                {broker.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-1.5 rounded-full border-4 border-background">
                    <ShieldCheck size={20} />
                  </div>
                )}
              </div>
              
              <div className="text-center md:text-start space-y-3">
                <div className="flex flex-col md:flex-row items-center gap-3">
                  <h1 className="text-3xl font-bold">{broker.fullName}</h1>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-sm px-3 py-1 rounded-full font-bold">
                    {getTypeText(broker.type)}
                  </Badge>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                  <Award size={18} />
                  <span className="font-medium">
                    {language === "ar" ? `${broker.yearsExperience} سنوات خبرة` : `${broker.yearsExperience} Years of Experience`}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Working Areas */}
          <Card className="rounded-[2rem] border-border/50 bg-card">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <MapPin size={20} />
                <h2 className="font-bold">{language === "ar" ? "نطاق العمل" : "Working Areas"}</h2>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2 pt-4">
              {broker.workingAreas.map(area => (
                <Badge key={area} variant="outline" className="rounded-xl px-3 py-1.5 bg-muted/30 border-border/50">
                  {area}
                </Badge>
              ))}
            </CardContent>
          </Card>

          {/* Deal Type */}
          <Card className="rounded-[2rem] border-border/50 bg-card">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <Handshake size={20} />
                <h2 className="font-bold">{language === "ar" ? "طريقة التعامل" : "Deal Type"}</h2>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-lg font-medium">{getDealTypeText(broker.dealType)}</p>
            </CardContent>
          </Card>

          {/* Style */}
          <Card className="rounded-[2rem] border-border/50 bg-card md:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <MessageSquare size={20} />
                <h2 className="font-bold">{language === "ar" ? "أسلوب التواصل" : "Communication Style"}</h2>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-lg font-medium">{getStyleText(broker.communicationStyle)}</p>
            </CardContent>
          </Card>
        </div>

        {/* Trust Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="font-bold">{language === "ar" ? "بروكر موثق" : "Verified Broker"}</p>
              <p className="text-sm text-muted-foreground">{language === "ar" ? "تم التحقق من هويته وخبرته" : "Identity and experience verified"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <Award size={24} />
            </div>
            <div>
              <p className="font-bold">{language === "ar" ? "التزام أخلاقي" : "Ethical Commitment"}</p>
              <p className="text-sm text-muted-foreground">{language === "ar" ? "متعهد بالأمانة والشفافية" : "Committed to honesty and transparency"}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
