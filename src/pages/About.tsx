import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TrendingUp, Zap, Users, Target, ChevronRight, Brain, Shield, Globe } from "lucide-react";

const About = () => {
  const valueDrivers = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Investor Returns",
      subtitle: "Value Creation",
      description: "We combine human judgement with AI-powered investment intelligence to target higher-return opportunities and manage risk more precisely. AI agents synthesize market signals, model scenario outcomes, and surface high-conviction deals so partners focus on decision-making and execution.",
      points: [
        "Automated portfolio scenario modeling and stress tests to optimize exit timing and concentration",
        "Signal-driven deal scoring that augments partner diligence with market, product and founder risk indicators",
        "Continuous monitoring agents that flag emerging exit opportunities and valuation inflection points"
      ],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fund Productivity",
      subtitle: "Capital Efficiency",
      description: "AI agents streamline fund operations so capital is deployed faster and overhead stays low, maximizing the share of LP capital invested in companies. Humans set strategy; agents execute repetitive tasks, optimize schedules, and surface efficiency gains.",
      points: [
        "Automated pipeline management, calendar coordination, and disclosure/document prep to shorten time-to-invest",
        "Expense and runway forecasting agents that optimize management fee usage and follow-on reserve allocation",
        "Process automation that reduces administrative overhead and accelerates decision cycles"
      ],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Portfolio Support",
      subtitle: "Value Creation for Companies",
      description: "AI-enabled operational playbooks and on-demand agents give founders hands-on support across GTM, product and recruiting—scaling the fund's ability to drive outcomes. Operators work with AI assistants to execute experiments faster and make better data-driven decisions.",
      points: [
        "Personalized growth playbooks and A/B testing agents that accelerate ARR and retention improvements",
        "Recruiting agents that source, screen and rank candidates aligned to a company's stage and culture",
        "Product analytics and roadmap assistants that translate user data into prioritized improvements"
      ],
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Deal Flow & Sourcing",
      subtitle: "Quality Pipeline",
      description: "AI agents expand proprietary sourcing by continuously scanning networks, signals and niche communities to surface high-potential, under-the-radar founders. Partners stay focused on relationship-building while AI expands reach and improves match quality.",
      points: [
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
              The AI‑First Investment & Management Approach
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are building a truly AI‑first fund, steadily deploying specialized AI agents to bring unprecedented scale, speed, and precision to venture investing—and to deliver a transformed, higher‑value experience for our portfolio companies.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto animate-fade-up">
            <h3 className="text-2xl font-bold text-foreground mb-6">Our mission</h3>
            <p className="text-muted-foreground mb-6">
              Quadro.vc is shaping the future of venture capital by embedding AI throughout the investment lifecycle. AI agents work around the clock alongside human partners to discover, evaluate, and support exceptional founders and transformative startups.
            </p>
            
            <h3 className="text-2xl font-bold text-foreground mb-6 mt-12">Investment focus</h3>
            <p className="text-muted-foreground mb-6">
              While our historical portfolio was developed using traditional methods, new investments from Quadro.vc — and Quadro.vc II once the approach is validated — will prioritize stage‑agnostic startups where ML and LLMs are core to defensibility, including:
            </p>
            <ul className="space-y-2 text-muted-foreground mb-6">
              <li>• AI agents and autonomous systems</li>
              <li>• AI infrastructure and developer tooling</li>
              <li>• Vertical AI applications</li>
              <li>• Trust, safety, and data operations</li>
            </ul>

            <h3 className="text-2xl font-bold text-foreground mb-6 mt-12">Implementation</h3>
            
            <h4 className="text-xl font-semibold text-foreground mb-4">Human + AI partnership</h4>
            <p className="text-muted-foreground mb-6">
              Humans set strategy and make final decisions; AI agents amplify reach, speed, and insight. This collaboration yields better sourcing, faster diligence, and more effective portfolio support.
            </p>
            <p className="text-muted-foreground mb-6">
              Our AI agents are deployed sequentially under human orchestration and rigorous quality standards. This measured rollout preserves diligence and decision quality while steadily expanding our AI capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Four Strategic Value Drivers */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            What Makes Quadro VC Different
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Four strategic value‑creation drivers that power superior returns for investors and transformative growth for portfolio companies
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
            How Our AI-First Process Works
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            14 specialized AI agents work together under human orchestration, each deployed sequentially as they meet our quality standards
          </p>
          
          <div className="space-y-8">
            {/* Discovery & Sourcing Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-3 text-accent" />
                Discovery & Sourcing
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">Dealflow Scout:</strong> Continuously scans markets to identify promising startups and surface leads with summaries and signals</p>
                <p><strong className="text-foreground">Community & Network Agent:</strong> Coordinates LP updates, syndicate connections, and founder matching for warm introductions</p>
              </div>
            </div>

            {/* Due Diligence & Evaluation Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Brain className="w-6 h-6 mr-3 text-accent" />
                Due Diligence & Evaluation
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">Analyst / Valuation Agent:</strong> Performs financial modeling, market sizing, unit economics analysis, and validates cap tables</p>
                <p><strong className="text-foreground">Tech Due-Diligence Agent:</strong> Reviews codebases, architecture, model quality, data lineage, and technical risks</p>
                <p><strong className="text-foreground">Product & Market Fit Agent:</strong> Evaluates product metrics, TAM, competitive positioning, and runs hypothesis tests</p>
                <p><strong className="text-foreground">Compliance & Security Agent:</strong> Monitors regulatory requirements, conducts KYC/AML checks, and assesses cybersecurity posture</p>
              </div>
            </div>

            {/* Investment Execution Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-accent" />
                Investment Execution
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">Legal & Structuring Agent:</strong> Drafts term sheets, checks regulatory risks, and recommends deal structures and IP posture</p>
                <p><strong className="text-foreground">Negotiation Agent:</strong> Proposes term revisions, models dilution scenarios, and simulates counterparty responses</p>
                <p><strong className="text-foreground">Chief GP Agent:</strong> Makes final strategic decisions on portfolio construction and approves all deals</p>
              </div>
            </div>

            {/* Portfolio Support Phase */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Globe className="w-6 h-6 mr-3 text-accent" />
                Portfolio Support & Value Creation
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">Portfolio Ops Agent:</strong> Executes post-investment playbooks, tracks KPIs, prepares board materials, and provides runway recommendations</p>
                <p><strong className="text-foreground">Growth / GTM Agent:</strong> Advises on go-to-market strategies, growth experiments, funnel optimization, and monetization</p>
                <p><strong className="text-foreground">Data Science & Monitoring Agent:</strong> Builds signal dashboards and performs anomaly detection for portfolio performance and risk</p>
                <p><strong className="text-foreground">Founder Success / EIR Agent:</strong> Provides hands-on operational guidance, OKR coaching, introductions, and hiring support</p>
                <p><strong className="text-foreground">Fundraising & LP Relations Agent:</strong> Prepares fund marketing materials, simulates LP Q&A, and automates reporting</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Human Leadership CTA */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Human Leadership, AI Execution
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            Led by Alexander Filatov as Main GP, our fund combines human judgment with AI capabilities to deliver superior returns and transformative support for portfolio companies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/team"
              className="inline-block px-8 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-lg hover:shadow-glow transition-all duration-300"
            >
              Meet Our Team & AI Agents
            </Link>
            <Link 
              to="/portfolio"
              className="inline-block px-8 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-all duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;