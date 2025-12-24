import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Bot, Linkedin, Twitter, Mail, Brain, TrendingUp, Briefcase, Shield, Code, Database, Globe, Zap, Users, LineChart, Network, FileText, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/i18n/translations";
import alexanderFilatov from "@/assets/alexander-filatov.jpg";

const Team = () => {
  const { language } = useLanguage();
  const t = getTranslation(language);

  const aiAgents = [
    {
      id: 1,
      name: t.team?.agentChiefGP || "Chief GP Agent",
      icon: <Brain className="w-8 h-8" />,
      responsibility: t.team?.agentChiefGPResp || "Strategic decision-maker, portfolio construction, final approval of deals, LP communications.",
    },
    {
      id: 2,
      name: t.team?.agentDealflowScout || "Dealflow Scout",
      icon: <TrendingUp className="w-8 h-8" />,
      responsibility: t.team?.agentDealflowScoutResp || "Continuous market scanning, identifies promising startups, surfaces leads with summaries and signals.",
    },
    {
      id: 3,
      name: t.team?.agentAnalyst || "Analyst / Valuation Agent",
      icon: <LineChart className="w-8 h-8" />,
      responsibility: t.team?.agentAnalystResp || "Financial modeling, market sizing, unit economics, sanity checks on cap tables and valuations.",
    },
    {
      id: 4,
      name: t.team?.agentTechDD || "Tech Due-Diligence Agent",
      icon: <Code className="w-8 h-8" />,
      responsibility: t.team?.agentTechDDResp || "Reviews codebases, architecture, model quality, data lineage, reproducibility and technical risks.",
    },
    {
      id: 5,
      name: t.team?.agentProductMarket || "Product & Market Fit Agent",
      icon: <Zap className="w-8 h-8" />,
      responsibility: t.team?.agentProductMarketResp || "Evaluates product metrics, TAM, competitive positioning, and founder traction; runs hypothesis tests.",
    },
    {
      id: 6,
      name: t.team?.agentLegal || "Legal & Structuring Agent",
      icon: <FileText className="w-8 h-8" />,
      responsibility: t.team?.agentLegalResp || "Drafts term sheets, checks regulatory risks, recommends deal structures and IP posture.",
    },
    {
      id: 7,
      name: t.team?.agentNegotiation || "Negotiation Agent",
      icon: <Briefcase className="w-8 h-8" />,
      responsibility: t.team?.agentNegotiationResp || "Proposes and iterates term revisions, models dilution scenarios, and simulates counterparty responses.",
    },
    {
      id: 8,
      name: t.team?.agentPortfolioOps || "Portfolio Ops Agent",
      icon: <Database className="w-8 h-8" />,
      responsibility: t.team?.agentPortfolioOpsResp || "Post-investment playbooks, KPI tracking, board materials, runway and hiring recommendations.",
    },
    {
      id: 9,
      name: t.team?.agentGrowth || "Growth / GTM Agent",
      icon: <Globe className="w-8 h-8" />,
      responsibility: t.team?.agentGrowthResp || "Advises go-to-market, growth experiments, funnel optimization and monetization strategies.",
    },
    {
      id: 10,
      name: t.team?.agentDataScience || "Data Science & Monitoring Agent",
      icon: <LineChart className="w-8 h-8" />,
      responsibility: t.team?.agentDataScienceResp || "Builds signal dashboards, anomaly detection for portfolio performance and risk.",
    },
    {
      id: 11,
      name: t.team?.agentFounderSuccess || "Founder Success / EIR Agent",
      icon: <UserCheck className="w-8 h-8" />,
      responsibility: t.team?.agentFounderSuccessResp || "Hands-on operational guidance, OKR coaching, introductions and hiring support.",
    },
    {
      id: 12,
      name: t.team?.agentCompliance || "Compliance & Security Agent",
      icon: <Shield className="w-8 h-8" />,
      responsibility: t.team?.agentComplianceResp || "Monitors regulatory changes, KYC/AML checks, and cybersecurity posture across investments.",
    },
    {
      id: 13,
      name: t.team?.agentCommunity || "Community & Network Agent",
      icon: <Network className="w-8 h-8" />,
      responsibility: t.team?.agentCommunityResp || "Runs LP updates, syndicate coordination, community events, and founder matching.",
    },
    {
      id: 14,
      name: t.team?.agentFundraising || "Fundraising & LP Relations Agent",
      icon: <Users className="w-8 h-8" />,
      responsibility: t.team?.agentFundraisingResp || "Prepares fund marketing materials, simulates LP Q&A, automates reporting.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <section className="mb-16 text-center">
            <div className="flex items-center justify-center mb-6">
              <Bot className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                {t.team?.heroTitle || "Human Leadership, AI Execution"}
              </span>
            </h1>
          </section>

          {/* Main GP Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              {t.team?.mainGPTitle || "Main GP - Alexander Filatov"}
            </h2>
            <div className="max-w-4xl mx-auto bg-card rounded-2xl p-8 border border-border">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <img 
                  src={alexanderFilatov} 
                  alt="Alexander Filatov" 
                  className="w-64 h-64 rounded-xl object-cover shadow-lg"
                />
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2">{t.team?.gpName || "Alexander Filatov"}</h3>
                  <p className="text-accent font-medium mb-4">{t.team?.gpRole || "General Partner & Founder"}</p>
                  <div className="text-muted-foreground mb-6 space-y-4">
                    <p>
                      {t.team?.gpBio1 || "Since 2015, Alexander Filatov has co‑founded and invested in multiple international startups, primarily in AI and Web3. He is a principal GP and investor at Quadro.vc and serves as Entrepreneur in Residence (EIR) at two portfolio companies: EverX and Flashy Finance."}
                    </p>
                    <p>
                      {t.team?.gpBio2 || "Prior to 2015, Alexander had a successful executive career. He began in 1994 at Procter & Gamble in marketing and from 2000 to 2003 led P&G's food and beverage business for Central and Eastern Europe, the Middle East, and Africa from the regional headquarters in Geneva. After completing an Executive MBA at Business School Lausanne in 2003, he left P&G to pursue new challenges in strategy and business development, ultimately serving as CEO of three manufacturing holdings: RM (a large automotive conglomerate), RM‑Terex (a joint venture between RM and Terex Corporation), and Arkley Capital, which managed industrial assets in the oil and gas equipment sector, including Chelpipe Group and Rimera Corporation."}
                    </p>
                    <p>
                      {t.team?.gpBio3 || "An active participant in venture capital, Alexander is an investor and contributor to the VNTR investor network. From 2016 to 2018 he managed the Industry 4.0 venture fund, which focused on exponential technologies such as blockchain, AI, big data, robotics, VR/AR, and digital medicine. Quadro.vc is the successor to that fund."}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-accent hover:text-accent-foreground transition-colors"
                      asChild
                    >
                      <a href="https://mt.linkedin.com/in/alexander-filatov-bb64781?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-accent hover:text-accent-foreground transition-colors"
                      asChild
                    >
                      <a href="https://x.com/alexfilatoff?s=21&t=xS5VMxod0KLaLocbOrUT5A" target="_blank" rel="noopener noreferrer">
                        <Twitter className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Agents Grid */}
          <h2 className="text-2xl font-bold mb-4">{t.team?.aiAgentsTitle || "Core AI Agent Roles"}</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            {t.team?.aiAgentsDescription || "These agents are currently managed by a human orchestrator and are being deployed in Quadro VC sequentially as each meets the required quality standards."}
          </p>
          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {aiAgents.map((agent) => (
              <div
                key={agent.id}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-glow"
              >
                <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center text-primary-foreground mb-4 group-hover:scale-110 transition-transform">
                  {agent.icon}
                </div>
                
                <h3 className="text-lg font-semibold mb-3">{agent.name}</h3>
                <p className="text-muted-foreground text-sm">
                  {agent.responsibility}
                </p>
              </div>
            ))}
          </section>

          {/* CTA Section */}
          <section className="mt-20 text-center">
            <div className="bg-gradient-subtle rounded-3xl p-12">
              <h2 className="text-3xl font-bold mb-4">{t.team?.joinNetworkTitle || "Join Our Network"}</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {t.team?.joinNetworkDescription || "We're always looking to connect with exceptional founders and co-investors"}
              </p>
              <Button
                size="lg"
                className="bg-gradient-primary hover:shadow-glow"
                asChild
              >
                <Link to="/contact">{t.team?.getInTouchButton || "Get in Touch"}</Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Team;