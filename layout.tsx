import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { t, language, setLanguage, dir } = useLanguage();
  const [location] = useLocation();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <div className={`min-h-screen bg-background font-sans ${language === 'ar' ? 'font-cairo' : ''}`} dir={dir}>
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary tracking-tight hover:opacity-80 transition-opacity">
            {t("nav.logo")}
          </Link>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="rounded-full hover:bg-secondary/50 text-foreground/80"
            >
              <Globe className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === "en" ? "العربية" : "English"}
            </Button>
            
            {location === "/" && (
              <Link href="/consultation">
                <Button size="sm" className="rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-all">
                  {t("nav.start")}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 min-h-screen flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-8 mt-auto">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          <Link href="/join-as-broker">
            <span className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline cursor-pointer">
              {t("nav.broker_join")}
            </span>
          </Link>
          <p className="text-muted-foreground text-xs">
            © 2026 {t("nav.logo")}. {language === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}
          </p>
        </div>
      </footer>
    </div>
  );
}
