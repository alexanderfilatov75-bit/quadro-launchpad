import { Link } from "react-router-dom";
import quadroLogo from "@/assets/quadro-logo-new.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";

const Footer = () => {
  const { language } = useLanguage();
  const t = getTranslation(language);
  
  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img src={quadroLogo} alt="Quadro.vc" className="h-12 w-auto" />
            <p className="text-primary-foreground/70 text-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.company}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.nav.team}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.focusAreas}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/portfolio?category=ai" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.ai}
                </Link>
              </li>
              <li>
                <Link to="/portfolio?category=web3" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.web3}
                </Link>
              </li>
              <li>
                <Link to="/portfolio?category=gaming" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.gaming}
                </Link>
              </li>
              <li>
                <Link to="/portfolio?category=platforms" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.platforms}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.connect}</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.linkedin.com/company/quadro-vc/" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.linkedin}
                </a>
              </li>
              <li>
                <a href="https://x.com/quadrovc" className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">
                  {t.footer.twitter}
                </a>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center px-4 py-2 bg-gradient-primary text-primary-foreground font-medium rounded-lg hover:shadow-glow transition-all duration-300 text-sm"
                >
                  {t.footer.connectButton}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <p className="text-center text-primary-foreground/50 text-sm">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;