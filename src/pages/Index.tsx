import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Users, Lightbulb, Target, Bot, Zap, Shield, Globe } from "lucide-react";
import quadroLogo from "@/assets/quadro-logo-new.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";

const Index = () => {
  const { language } = useLanguage();
  const t = getTranslation(language);

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: t.features.investorReturns.title,
      subtitle: t.features.investorReturns.subtitle,
      description: t.features.investorReturns.description,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: t.features.fundProductivity.title,
      subtitle: t.features.fundProductivity.subtitle,
      description: t.features.fundProductivity.description,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t.features.portfolioSupport.title,
      subtitle: t.features.portfolioSupport.subtitle,
      description: t.features.portfolioSupport.description,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: t.features.dealFlow.title,
      subtitle: t.features.dealFlow.subtitle,
      description: t.features.dealFlow.description,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const stats = [
    { value: "2018", label: t.stats.firstInvestment },
    { value: "15", label: t.stats.portfolioCompanies },
    { value: "5", label: t.stats.exits },
    { value: "24/7", label: t.stats.activeOperations },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6 animate-fade-up">
            <img src={quadroLogo} alt="Quadro.vc" className="h-40 w-auto mx-auto mb-8" />
            <h1 className="text-5xl md:text-7xl font-bold text-foreground">
              {t.hero.title}
              <span className="bg-gradient-accent bg-clip-text text-transparent"> {t.hero.titleAccent}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.hero.description}
            </p>
            <p className="text-sm text-muted-foreground max-w-3xl mx-auto mt-3">
              {t.hero.disclaimer}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-lg hover:shadow-glow transition-all duration-300"
              >
                {t.hero.viewPortfolio} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-8 py-3 border-2 border-border text-foreground font-medium rounded-lg hover:bg-accent/10 transition-all duration-300"
              >
                {t.hero.learnMore} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:shadow-elegant transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 text-white mb-6 group-hover:shadow-glow transition-all duration-300`}>
                  {feature.icon}
                </div>
                <div className="space-y-2 mb-4">
                  <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    {feature.subtitle}
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-2 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground animate-fade-up">
            {t.cta.heading}
          </h2>
          <p className="text-xl text-muted-foreground animate-fade-up" style={{ animationDelay: "100ms" }}>
            {t.cta.description}
          </p>
          <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-lg hover:shadow-glow transition-all duration-300"
            >
              {t.cta.button} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
