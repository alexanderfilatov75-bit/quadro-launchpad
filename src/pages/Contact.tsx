import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";

const Contact = () => {
  const [showCredentials, setShowCredentials] = useState(false);
  const { language } = useLanguage();
  const t = getTranslation(language);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Main Content Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-8 animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              {t.contact.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t.contact.description}
            </p>

            <Button
              onClick={() => setShowCredentials(!showCredentials)}
              size="lg"
              className="bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 px-8 py-6 text-lg"
            >
              {t.contact.showCredentials}
              <ChevronDown className={`ml-2 w-5 h-5 transition-transform ${showCredentials ? 'rotate-180' : ''}`} />
            </Button>

            {showCredentials && (
              <div className="mt-8 p-6 bg-card rounded-xl border border-border animate-fade-up">
                <p className="text-lg text-foreground">
                  {t.contact.telegramPrompt} <span className="font-semibold text-accent">@jeffmoore2040</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;