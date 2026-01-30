import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";
import ngrndLogo from "@/assets/ngrnd-logo.jpeg";
import antixLogo from "@/assets/antix-logo.jpg";
import literoLogo from "@/assets/litero-logo.jpg";
import lovonLogo from "@/assets/lovon-logo.jpg";
import sensefierLogo from "@/assets/sensefier-logo.jpg";
import everxLogo from "@/assets/everx-logo.png";
import pruvendoLogo from "@/assets/pruvendo-logo.jpg";
import ackinackiLogo from "@/assets/ackinacki-logo.jpg";
import goshLogo from "@/assets/gosh-logo.jpg";
import tondevLogo from "@/assets/tondev-logo.jpg";
import digitLogo from "@/assets/digit-logo.jpg";
import hashcatsLogo from "@/assets/hashcats-logo.jpg";
import terahashLogo from "@/assets/terahash-logo.jpg";
import flashyLogo from "@/assets/flashy-logo.jpg";
import vntrLogo from "@/assets/vntr-logo.jpg";
import entropyLogo from "@/assets/entropy-logo.jpg";
import bullkinsLogo from "@/assets/bullkins-logo.png";
import mooliLogo from "@/assets/mooli-logo.png";

const Portfolio = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(categoryParam || "all");
  const { language } = useLanguage();
  const t = getTranslation(language);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const categories = [
    { id: "all", label: t.portfolio?.allCompanies || "All Companies" },
    { id: "ai", label: t.portfolio?.ai || "AI" },
    { id: "web3", label: t.portfolio?.web3 || "Web3" },
    { id: "gaming", label: t.portfolio?.gaming || "Gaming" },
    { id: "platforms", label: t.portfolio?.platforms || "Platforms" },
  ];

  // All portfolio companies with categories
  const allCompanies = [
    {
      id: 18,
      name: "nGRND",
      description: t.portfolio?.ngrndDesc || "nGRND Inc together with their VARA regulated Issuer Tokinvest of nGRND Gold Token monetise verified known in-ground, in-situ mineral gold into Real World Assets (RWAs) that integrate the value and additional monetisation of ESG and climate smart programmes.",
      logo: ngrndLogo,
      website: "https://ngrnd.com",
      categories: ["web3"],
    },
    {
      id: 1,
      name: "Antix",
      description: t.portfolio?.antixDesc || "Antix creates hyper-realistic digital humans that bridge the gap between the real and virtual worlds.",
      logo: antixLogo,
      website: "https://antix.in",
      categories: ["ai"],
    },
    {
      id: 2,
      name: "Flashy Finance",
      description: t.portfolio?.flashyDesc || "Flashy unlocks the power of Web3 by embedding a seamless decentralised financial layer across gaming, music, social and other apps.",
      logo: flashyLogo,
      website: "https://www.flashy.finance",
      categories: ["platforms"],
    },
    {
      id: 3,
      name: "VNTR",
      description: t.portfolio?.vntrDesc || "VNTR is a leading global community of accomplished investment peers who collaborate, share deal flows and co-invest alongside top global investors and funds.",
      logo: vntrLogo,
      website: "https://www.vntr.vc",
      categories: ["platforms"],
    },
    {
      id: 4,
      name: "Litero",
      description: t.portfolio?.literoDesc || "AI copilot for college and university students that helps students at all stages of preparing written work.",
      logo: literoLogo,
      website: "https://litero.ai",
      categories: ["ai"],
    },
    {
      id: 5,
      name: "Lovon",
      description: t.portfolio?.lovonDesc || "A service for developing and strengthening romantic relationships, where interactive exercises and content are supplemented by an AI-based therapist.",
      logo: lovonLogo,
      website: "https://lovon.app",
      categories: ["ai"],
    },
    {
      id: 6,
      name: "Bullkins",
      description: t.portfolio?.bullkinsDesc || "Your AI companions - an innovative AI-powered platform that creates engaging digital companions.",
      logo: bullkinsLogo,
      website: "https://bullkins.com",
      categories: ["ai", "web3", "gaming"],
    },
    {
      id: 7,
      name: "Pruvendo",
      description: t.portfolio?.pruvendoDesc || "Pruvendo provides AI-powered cybersecurity solutions for the Web3 space that are based on a deductive formal verification technology stack.",
      logo: pruvendoLogo,
      website: "https://pruvendo.com",
      categories: ["ai", "web3"],
    },
    {
      id: 8,
      name: "Sensefier",
      description: t.portfolio?.sensefierDesc || "Sensefier is an AI-powered trading and investment research platform that aggregates expert insights into clear, tradable stock ideas with concise justifications and strategy-aligned recommendations.",
      logo: sensefierLogo,
      website: "https://sensefier.com",
      categories: ["ai"],
    },
    {
      id: 9,
      name: "EverX",
      description: t.portfolio?.everxDesc || "EverX is a blockchain infrastructure provider and applications developer that has delivered multiple Web3 solutions.",
      logo: everxLogo,
      website: "https://everx.dev",
      categories: ["web3"],
    },
    {
      id: 10,
      name: "Entropy",
      description: t.portfolio?.entropyDesc || "Entropy is an on-chain identity and trust ecosystem that unifies decentralized identifiers, zero-knowledge attestations, and reputation for humans and AI agents to enable privacy-preserving, one-time KYC and interoperable authorization across Web3 and regulated businesses.",
      logo: entropyLogo,
      website: "https://entropy.international/",
      categories: ["web3"],
    },
    {
      id: 11,
      name: "Acki Nacki",
      description: t.portfolio?.ackinackiDesc || "Acki Nacki is a highly scalable, fully decentralized blockchain that achieves near-instant finality and massive throughput via a novel proof-of-stake protocol.",
      logo: ackinackiLogo,
      website: "https://www.ackinacki.com",
      categories: ["web3"],
    },
    {
      id: 12,
      name: "GOSH",
      description: t.portfolio?.goshDesc || "GOSH is a decentralized blockchain platform focused on supply chain security and open source software development.",
      logo: goshLogo,
      website: "https://gosh.sh",
      categories: ["web3"],
    },
    {
      id: 13,
      name: "TeraHash",
      description: t.portfolio?.terahashDesc || "TeraHash is a dual-token DeFi protocol and a game that transforms Bitcoin mining into an on-chain, yield-bearing asset class.",
      logo: terahashLogo,
      website: "https://terahash.xyz",
      categories: ["web3", "gaming"],
    },
    {
      id: 14,
      name: "Dig It",
      description: t.portfolio?.digitDesc || "Dig It - a viral Web3 mobile tap game where players dig for Nuggets tokens that can be redeemed for real, tokenized gold backed by physical reserves. *sponsored by AuCan Gold Inc.",
      logo: digitLogo,
      website: "https://t.me/DigItGoldGame",
      categories: ["gaming"],
    },
    {
      id: 15,
      name: "Hash Cats",
      description: t.portfolio?.hashcatsDesc || "Hash Cats is a vibrant TMA game, created by an innovative gaming studio developing blockchain-powered gaming experiences with a few more games in the pipeline.",
      logo: hashcatsLogo,
      website: "https://hashcats.net",
      categories: ["gaming"],
    },
    {
      id: 16,
      name: "TON.dev",
      description: t.portfolio?.tondevDesc || "TON.dev accelerates and simplifies development on the TON blockchain ecosystem by providing turnkey project development, Solidity migration, smart contract auditing, SDKs, and continuous support to developers and partners.",
      logo: tondevLogo,
      website: "https://ton.dev",
      categories: ["web3"],
    },
    {
      id: 17,
      name: "Mooli",
      description: t.portfolio?.mooliDesc || "Mooli helps you discover new opportunities for managing crypto assets. Customize and track all your crypto in one handy place with easy and secure portfolio management.",
      logo: mooliLogo,
      website: "https://mooli.app/#start",
      categories: ["web3"],
    },
  ];

  const getFilteredCompanies = () => {
    if (activeCategory === "all") {
      return allCompanies;
    }
    return allCompanies.filter(company => 
      company.categories.includes(activeCategory)
    );
  };

  const filteredCompanies = getFilteredCompanies();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6 animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              {t.portfolio?.title || "Our Portfolio"}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.portfolio?.description || "We partner with exceptional founders building category-defining companies across AI, Web3, Gaming, and other emerging technologies."}
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 border-b border-border sticky top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-gradient-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          {filteredCompanies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCompanies.map((company, index) => (
                <div
                  key={company.id}
                  className="group bg-card rounded-xl border-0 p-6 hover:shadow-lg transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    {company.logo ? (
                      <img 
                        src={company.logo} 
                        alt={company.name} 
                        className={company.name === "GOSH" ? "h-24 w-36 object-contain" : "h-16 w-24 object-contain"} 
                      />
                    ) : (
                      <div className="w-24 h-24 bg-gradient-subtle rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-muted-foreground">
                          {company.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <a
                      href={company.website}
                      className="p-2 text-muted-foreground hover:text-accent transition-colors"
                      aria-label="Visit website"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{company.name}</h3>
                  <p className="text-muted-foreground text-sm">{company.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                {t.portfolio?.noCompanies || "Portfolio companies will be added soon. Check back for updates!"}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gradient-hero">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              {t.portfolio?.performanceTitle || "Portfolio Performance"}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">2018</div>
              <div className="text-primary-foreground/70 text-sm">{t.portfolio?.firstInvestment || "First Investment"}</div>
            </div>
            <div className="text-center">
            <div className="text-3xl font-bold text-primary-foreground mb-2">18</div>
              <div className="text-primary-foreground/70 text-sm">{t.portfolio?.portfolioCompanies || "Portfolio Companies"}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">5</div>
              <div className="text-primary-foreground/70 text-sm">{t.portfolio?.exits || "Exits"}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">2</div>
              <div className="text-primary-foreground/70 text-sm">{t.portfolio?.agentFirstCompanies || "Agent-first Portfolio Companies"}</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;