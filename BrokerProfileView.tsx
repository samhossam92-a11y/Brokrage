import { useLanguage } from "@/lib/context";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ShieldCheck, MapPin, Handshake, MessageSquare, Award, User } from "lucide-react";

interface BrokerProfileProps {
  data: {
    fullName: string;
    profilePhoto: string;
    yearsExperience: string;
    companyStatus: string;
    companyName?: string;
    brokerType: string;
    residentialScope?: string;
    investmentTypes?: string[];
    investmentMode?: string;
    advisorPosition?: string;
    workingAreas: string[];
    dealType: string;
    communicationStyle: string;
    ethicalCommitment: boolean;
  };
}

export default function BrokerProfile({ data }: BrokerProfileProps) {
  const { language } = useLanguage();

  const getTypeText = (type: string) => {
    if (language === "ar") {
      if (type === "residential") return "سكني";
      if (type === "investment") return "استثمار";
      if (type === "advisor") return "مستشار عقاري";
      return type;
    }
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const getDealTypeText = (type: string) => {
    if (language === "ar") {
      if (type === "cash") return "كاش";
      if (type === "installments") return "تقسيط";
      if (type === "both") return "كاش وتقسيط";
      return type;
    }
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const getStyleText = (style: string) => {
    if (language === "ar") {
      if (style === "calm") return "هادي وبحب أفهم احتياج العميل";
      if (style === "fast") return "سريع ومباشر";
      if (style === "analytical") return "تحليلي ودقيق";
      return style;
    }
    return style;
  };

  return (
    <div className="space-y-8 py-4" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Header Info */}
      <Card className="overflow-hidden border-none bg-primary/5 rounded-[2rem] shadow-none">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border-4 border-background overflow-hidden">
                {data.profilePhoto ? (
                  <img src={data.profilePhoto} className="w-full h-full object-cover" alt={data.fullName} />
                ) : (
                  <User size={64} className="text-muted-foreground" />
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-1.5 rounded-full border-4 border-background">
                <ShieldCheck size={20} />
              </div>
            </div>
            
            <div className="text-center md:text-start space-y-3">
              <div className="flex flex-col md:flex-row items-center gap-3">
                <h1 className="text-3xl font-bold">{data.fullName}</h1>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-sm px-3 py-1 rounded-full font-bold">
                  {getTypeText(data.brokerType)}
                </Badge>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                <Award size={18} />
                <span className="font-medium">
                  {language === "ar" ? `${data.yearsExperience} سنوات خبرة` : `${data.yearsExperience} Years of Experience`}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-[2rem] border-border/50 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-primary">
              <MapPin size={20} />
              <h2 className="font-bold">{language === "ar" ? "نطاق العمل" : "Working Areas"}</h2>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2 pt-4">
            {data.workingAreas.map(area => (
              <Badge key={area} variant="outline" className="rounded-xl px-3 py-1.5 bg-muted/30 border-border/50">
                {area}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-border/50 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-primary">
              <Handshake size={20} />
              <h2 className="font-bold">{language === "ar" ? "طريقة التعامل" : "Deal Type"}</h2>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-lg font-medium">{getDealTypeText(data.dealType)}</p>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-border/50 bg-card shadow-sm md:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-primary">
              <MessageSquare size={20} />
              <h2 className="font-bold">{language === "ar" ? "أسلوب التواصل" : "Communication Style"}</h2>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-lg font-medium">{getStyleText(data.communicationStyle)}</p>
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
            <p className="font-bold text-sm md:text-base">{language === "ar" ? "بروكر موثوق" : "Verified Broker"}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10">
          <div className="p-2 rounded-full bg-primary/10 text-primary">
            <Award size={24} />
          </div>
          <div>
            <p className="font-bold text-sm md:text-base">{language === "ar" ? "تعهد بالأمانة والشفافية" : "Committed to Honesty"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
