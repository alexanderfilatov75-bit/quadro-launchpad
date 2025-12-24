import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TrendingUp, Zap, Users, Target, ChevronRight, Brain, Shield, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";

const About = () => {
  const { language } = useLanguage();
  const t = getTranslation(language);

  const valueDrivers = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: t.features.investorReturns.title,
      subtitle: t.features.investorReturns.subtitle,
      description: t.features.investorReturns.description,
      points: t.about?.investmentFocusItems ? [
        language === 'ru' ? "Автоматизированное сценарное моделирование портфеля и стресс-тесты для оптимизации времени выхода и концентрации" : "Automated portfolio scenario modeling and stress tests to optimize exit timing and concentration",
        language === 'ru' ? "Скоринг сделок на основе сигналов, дополняющий партнерскую проверку индикаторами рыночных, продуктовых и риск-факторов основателей" : "Signal-driven deal scoring that augments partner diligence with market, product and founder risk indicators",
        language === 'ru' ? "Агенты непрерывного мониторинга, выявляющие возникающие возможности выхода и точки перегиба оценки" : "Continuous monitoring agents that flag emerging exit opportunities and valuation inflection points"
      ] : [
        "Automated portfolio scenario modeling and stress tests to optimize exit timing and concentration",
        "Signal-driven deal scoring that augments partner diligence with market, product and founder risk indicators",
        "Continuous monitoring agents that flag emerging exit opportunities and valuation inflection points"
      ],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: t.features.fundProductivity.title,
      subtitle: t.features.fundProductivity.subtitle,
      description: t.features.fundProductivity.description,
      points: language === 'ru' ? [
        "Автоматизированное управление пайплайном, координация календаря и подготовка документов для сокращения времени до инвестирования",
        "Агенты прогнозирования расходов и runway, оптимизирующие использование management fee и распределение резервов для follow-on",
        "Автоматизация процессов, снижающая административные накладные расходы и ускоряющая циклы принятия решений"
      ] : [
        "Automated pipeline management, calendar coordination, and disclosure/document prep to shorten time-to-invest",
        "Expense and runway forecasting agents that optimize management fee usage and follow-on reserve allocation",
        "Process automation that reduces administrative overhead and accelerates decision cycles"
      ],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t.features.portfolioSupport.title,
      subtitle: t.features.portfolioSupport.subtitle,
      description: t.features.portfolioSupport.description,
      points: language === 'ru' ? [
        "Персонализированные плейбуки роста и агенты A/B-тестирования, ускоряющие улучшение ARR и удержания",
        "Рекрутинговые агенты, которые ищут, отбирают и ранжируют кандидатов в соответствии со стадией и культурой компании",
        "Ассистенты продуктовой аналитики и роадмапа, переводящие пользовательские данные в приоритезированные улучшения"
      ] : [
        "Personalized growth playbooks and A/B testing agents that accelerate ARR and retention improvements",
        "Recruiting agents that source, screen and rank candidates aligned to a company's stage and culture",
        "Product analytics and roadmap assistants that translate user data into prioritized improvements"
      ],
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: t.features.dealFlow.title,
      subtitle: t.features.dealFlow.subtitle,
      description: t.features.dealFlow.description,
      points: language === 'ru' ? [
        "Агенты анализа сети, выявляющие теплые представления, сигналы follow-on и кросс-доменные перемещения основателей",
        "Проприетарный скоринг возможностей, сочетающий качественные сигналы основателей с количественными рыночными данными",
        "Агенты мониторинга разнообразия и предвзятости для обеспечения широкого, качественного сорсинга и справедливой оценки"
      ] : [
        "Network mining agents that surface warm intros, follow-on signals and cross-domain founder movements",
        "Proprietary opportunity scoring that combines qualitative founder signals with quantitative market data",
        "Diversity and bias-monitoring agents to ensure broad, high-quality sourcing and equitable evaluation"
      ],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6 animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              {t.about?.heroTitle || "The AI‑First Investment & Management Approach"}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.about?.heroDescription || "We are building a truly AI‑first fund, steadily deploying specialized AI agents to bring unprecedented scale, speed, and precision to venture investing—and to deliver a transformed, higher‑value experience for our portfolio companies."}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto animate-fade-up">
            <h3 className="text-2xl font-bold text-foreground mb-6">{t.about?.missionTitle || "Our mission"}</h3>
            <p className="text-muted-foreground mb-6">
              {t.about?.missionText || "Quadro.vc is shaping the future of venture capital by embedding AI throughout the investment lifecycle. AI agents work around the clock alongside human partners to discover, evaluate, and support exceptional founders and transformative startups."}
            </p>
            
            <h3 className="text-2xl font-bold text-foreground mb-6 mt-12">{t.about?.investmentFocusTitle || "Investment focus"}</h3>
            <p className="text-muted-foreground mb-6">
              {t.about?.investmentFocusText || "While our historical portfolio was developed using traditional methods, new investments from Quadro.vc — and Quadro.vc II once the approach is validated — will prioritize stage‑agnostic startups where ML and LLMs are core to defensibility, including:"}
            </p>
            <ul className="space-y-2 text-muted-foreground mb-6">
              {(t.about?.investmentFocusItems || [
                "AI agents and autonomous systems",
                "AI infrastructure and developer tooling",
                "Vertical AI applications",
                "Trust, safety, and data operations"
              ]).map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>

            <h3 className="text-2xl font-bold text-foreground mb-6 mt-12">{t.about?.implementationTitle || "Implementation"}</h3>
            
            <h4 className="text-xl font-semibold text-foreground mb-4">{t.about?.humanAiPartnershipTitle || "Human + AI partnership"}</h4>
            <p className="text-muted-foreground mb-6">
              {t.about?.humanAiPartnershipText1 || "Humans set strategy and make final decisions; AI agents amplify reach, speed, and insight. This collaboration yields better sourcing, faster diligence, and more effective portfolio support."}
            </p>
            <p className="text-muted-foreground mb-6">
              {t.about?.humanAiPartnershipText2 || "Our AI agents are deployed sequentially under human orchestration and rigorous quality standards. This measured rollout preserves diligence and decision quality while steadily expanding our AI capabilities."}
            </p>
          </div>
        </div>
      </section>

      {/* Four Strategic Value Drivers */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            {t.about?.whatMakesDifferent || "What Makes Quadro VC Different"}
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            {t.about?.whatMakesDifferentSubtitle || "Four strategic value‑creation drivers that power superior returns for investors and transformative growth for portfolio companies"}
          </p>
          
          <div className="space-y-20">
            {valueDrivers.map((driver, index) => (
              <div
                key={index}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Header with gradient accent */}
                <div className="flex items-start space-x-4 mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${driver.gradient} rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg`}>
                    {driver.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{driver.title}</h3>
                    <p className={`text-sm font-medium bg-gradient-to-r ${driver.gradient} bg-clip-text text-transparent uppercase tracking-wider`}>
                      {driver.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  {driver.description}
                </p>

                {/* Key Capabilities */}
                <div className="grid md:grid-cols-1 gap-4">
                  {driver.points.map((point, pointIndex) => (
                    <div 
                      key={pointIndex} 
                      className="bg-card rounded-xl p-5 border border-border hover:border-accent transition-all duration-300 group"
                    >
                      <div className="flex items-start space-x-3">
                        <ChevronRight className={`w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground group-hover:text-accent transition-colors`} />
                        <span className="text-foreground leading-relaxed">{point}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Process */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            {t.about?.howProcessWorksTitle || "How Our AI-First Process Works"}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            {t.about?.howProcessWorksSubtitle || "14 specialized AI agents work together under human orchestration, each deployed sequentially as they meet our quality standards"}
          </p>
          
          <div className="space-y-8">
            {/* Discovery & Sourcing Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-3 text-accent" />
                {t.about?.discoveryTitle || "Discovery & Sourcing"}
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">{language === 'ru' ? "Скаут Потока Сделок:" : "Dealflow Scout:"}</strong> {t.about?.discoveryDealflowScout || "Continuously scans markets to identify promising startups and surface leads with summaries and signals"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Сообщества и Сети:" : "Community & Network Agent:"}</strong> {t.about?.discoveryCommunityAgent || "Coordinates LP updates, syndicate connections, and founder matching for warm introductions"}</p>
              </div>
            </div>

            {/* Due Diligence & Evaluation Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Brain className="w-6 h-6 mr-3 text-accent" />
                {t.about?.dueDiligenceTitle || "Due Diligence & Evaluation"}
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Аналитик / Оценщик:" : "Analyst / Valuation Agent:"}</strong> {t.about?.dueDiligenceAnalyst || "Performs financial modeling, market sizing, unit economics analysis, and validates cap tables"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Технической Проверки:" : "Tech Due-Diligence Agent:"}</strong> {t.about?.dueDiligenceTech || "Reviews codebases, architecture, model quality, data lineage, and technical risks"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Продукт и Рынок:" : "Product & Market Fit Agent:"}</strong> {t.about?.dueDiligenceProduct || "Evaluates product metrics, TAM, competitive positioning, and runs hypothesis tests"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Комплаенса и Безопасности:" : "Compliance & Security Agent:"}</strong> {t.about?.dueDiligenceCompliance || "Monitors regulatory requirements, conducts KYC/AML checks, and assesses cybersecurity posture"}</p>
              </div>
            </div>

            {/* Investment Execution Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-accent" />
                {t.about?.investmentExecutionTitle || "Investment Execution"}
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Юридический и Структурирование:" : "Legal & Structuring Agent:"}</strong> {t.about?.investmentExecutionLegal || "Drafts term sheets, checks regulatory risks, and recommends deal structures and IP posture"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Переговоров:" : "Negotiation Agent:"}</strong> {t.about?.investmentExecutionNegotiation || "Proposes term revisions, models dilution scenarios, and simulates counterparty responses"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Главного GP:" : "Chief GP Agent:"}</strong> {t.about?.investmentExecutionChiefGP || "Makes final strategic decisions on portfolio construction and approves all deals"}</p>
              </div>
            </div>

            {/* Portfolio Support Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Globe className="w-6 h-6 mr-3 text-accent" />
                {t.about?.portfolioSupportTitle || "Portfolio Support & Value Creation"}
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Операций Портфеля:" : "Portfolio Ops Agent:"}</strong> {t.about?.portfolioSupportOps || "Executes post-investment playbooks, tracks KPIs, prepares board materials, and provides runway recommendations"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Роста / GTM:" : "Growth / GTM Agent:"}</strong> {t.about?.portfolioSupportGrowth || "Advises on go-to-market strategies, growth experiments, funnel optimization, and monetization"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Data Science и Мониторинга:" : "Data Science & Monitoring Agent:"}</strong> {t.about?.portfolioSupportDataScience || "Builds signal dashboards and performs anomaly detection for portfolio performance and risk"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Успеха Основателей / EIR:" : "Founder Success / EIR Agent:"}</strong> {t.about?.portfolioSupportFounderSuccess || "Provides hands-on operational guidance, OKR coaching, introductions, and hiring support"}</p>
                <p><strong className="text-foreground">{language === 'ru' ? "Агент Фандрейзинга и Отношений с LP:" : "Fundraising & LP Relations Agent:"}</strong> {t.about?.portfolioSupportFundraising || "Prepares fund marketing materials, simulates LP Q&A, and automates reporting"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Human Leadership CTA */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            {t.about?.humanLeadershipTitle || "Human Leadership, AI Execution"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            {t.about?.humanLeadershipDescription || "Led by Alexander Filatov as Main GP, our fund combines human judgment with AI capabilities to deliver superior returns and transformative support for portfolio companies."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/team"
              className="inline-block px-8 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-lg hover:shadow-glow transition-all duration-300"
            >
              {t.about?.meetTeamButton || "Meet Our Team & AI Agents"}
            </Link>
            <Link 
              to="/portfolio"
              className="inline-block px-8 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-all duration-300"
            >
              {t.about?.viewPortfolioButton || "View Portfolio"}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;