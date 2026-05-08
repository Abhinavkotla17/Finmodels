import React, { useState } from "react";
import { motion } from "framer-motion";

function Button({ children, className = "", variant, ...props }) {
  return (
    <button
      className={`transition-all duration-300 font-medium ${
        variant === "outline"
          ? "border border-white/20 bg-white/5 text-white"
          : "bg-white text-black"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export default function FinancialModelsApp() {
  const [showLogin, setShowLogin] = useState(false);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);

  const models = [
    {
      title: "Discounted Cash Flow",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=90",
      purpose:
        "Estimate intrinsic company valuation using projected future cash flows.",
      outputs: ["Enterprise Value", "Equity Value", "Share Price"],
      inputs: ["Revenue Growth", "WACC", "Terminal Growth"],
      usedBy: "Investment Banking, Equity Research",
      realValues: {
        company: "Apple Inc.",
        enterpriseValue: "$3.12T",
        wacc: "8.4%",
        terminalGrowth: "2.5%",
        impliedSharePrice: "$214.36",
      },
    },
    {
      title: "Comparable Company",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
      purpose:
        "Benchmark valuation using peer company trading multiples.",
      outputs: ["EV/EBITDA", "P/E Ratio", "Valuation Range"],
      inputs: ["Peer Companies", "Market Multiples", "Financial Statements"],
      usedBy: "Equity Research, Corporate Finance",
      realValues: {
        company: "Microsoft Corp.",
        evEbitda: "18.6x",
        peRatio: "34.2x",
        valuationRange: "$380B - $410B",
        peerMedian: "16.9x",
      },
    },
    {
      title: "M&A Transaction",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=90",
      purpose:
        "Analyze acquisition impact, synergies, and accretion dilution.",
      outputs: ["EPS Accretion", "Synergy Value", "Purchase Price"],
      inputs: ["Debt Mix", "Synergies", "Target Financials"],
      usedBy: "Investment Banking, M&A Teams",
      realValues: {
        acquirer: "Disney",
        target: "Pixar",
        dealValue: "$7.4B",
        expectedSynergies: "$180M",
        epsImpact: "+3.2%",
      },
    },
    {
      title: "Leveraged Buyout",
      image:
        "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=1200&q=90",
      purpose:
        "Evaluate leveraged acquisitions and private equity returns.",
      outputs: ["IRR", "MOIC", "Debt Paydown"],
      inputs: ["Leverage Ratio", "Exit Multiple", "Cash Flow"],
      usedBy: "Private Equity Firms",
      realValues: {
        sponsor: "KKR",
        entryMultiple: "11.2x EBITDA",
        leverage: "65% Debt",
        irr: "24.8%",
        moic: "2.9x",
      },
    },
  ];

  const newsItems = [
    {
      title: "NVIDIA Becomes Largest Company by Market Cap",
      category: "Markets",
      time: "2h ago",
      image:
        "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&w=900&q=80",
      author: "FinModels News",
      article:
        "NVIDIA has officially surpassed major technology giants to become the world's most valuable public company by market capitalization. Analysts attribute the surge to explosive demand for AI infrastructure, accelerated data-center expansion, and continued dominance in GPU computing. Investors remain optimistic about long-term AI spending across enterprise and cloud providers.",
      highlights: [
        "AI chip demand continues accelerating globally",
        "Data-center revenue reached record highs",
        "Analysts expect further enterprise AI growth",
      ],
    },
    {
      title: "Private Equity Activity Rises Across Tech Sector",
      category: "Private Equity",
      time: "4h ago",
      image:
        "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=900&q=80",
      author: "Markets Desk",
      article:
        "Private equity firms are increasing investments into mid-market technology companies as valuations stabilize and financing conditions improve. Several buyout funds are focusing on software infrastructure, cybersecurity, and AI-enabled enterprise tools.",
      highlights: [
        "Buyout firms target profitable SaaS companies",
        "Debt markets show signs of recovery",
        "Technology M&A pipelines continue expanding",
      ],
    },
    {
      title: "Federal Reserve Signals Possible Rate Cuts",
      category: "Macro",
      time: "6h ago",
      image:
        "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80",
      author: "Economic Review",
      article:
        "Federal Reserve officials indicated that inflation continues moderating, increasing the possibility of future interest rate cuts. Markets responded positively as investors anticipated lower borrowing costs and improved corporate financing conditions.",
      highlights: [
        "Treasury yields declined after the announcement",
        "Equity markets rallied on policy optimism",
        "Inflation data showed continued cooling",
      ],
    },
    {
      title: "BlackRock Expands AI Infrastructure Investments",
      category: "Investing",
      time: "8h ago",
      image:
        "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80",
      author: "Global Investing",
      article:
        "BlackRock announced expanded investments into AI infrastructure projects, including cloud computing facilities and next-generation data centers. Institutional investors are increasingly allocating capital toward long-term AI infrastructure opportunities.",
      highlights: [
        "Institutional AI investments continue rising",
        "Cloud infrastructure demand expands globally",
        "Data-center construction activity accelerates",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-b from-transparent via-black/70 to-black z-[1]" />

        <header className="relative z-10 flex items-center justify-between px-8 py-6">
          <h1 className="text-2xl font-bold">FinModels</h1>

          <nav className="flex gap-8 text-white/70 text-sm">
            <button>Models</button>
            <button>Markets</button>
            <button>Investing</button>
            <button>Company</button>
          </nav>

          <Button
            className="rounded-full px-6 py-3"
            onClick={() => setShowLogin(true)}
          >
            Get Started
          </Button>
        </header>

        <div className="relative z-10 px-8 flex-1 flex flex-col justify-center max-w-5xl pb-20">
          <p className="uppercase tracking-[0.3em] text-white/40 text-sm mb-5">
            Advanced Valuation Workflows
          </p>

          <h1 className="text-5xl md:text-6xl font-black leading-none tracking-tight">
            INVEST SMARTER,
            <br />
            GROW FASTER
          </h1>

          <p className="mt-8 text-lg text-white/65 max-w-2xl leading-relaxed">
            Explore practical DCF, LBO, M&amp;A and comparable company models.
          </p>
        </div>
      </section>

      <section className="relative px-6 py-16">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="uppercase tracking-[0.45em] text-white/40 text-sm">
              Financial Models
            </p>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4">
            {models.map((model) => (
              <motion.div
                key={model.title}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedModel(model)}
                className="relative min-w-[300px] h-[360px] rounded-[34px] overflow-hidden cursor-pointer border border-white/10"
              >
                <img
                  src={model.image}
                  alt={model.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80" />

                <div className="absolute top-6 left-6 z-10">
                  <h3 className="text-2xl font-bold max-w-[220px]">
                    {model.title}
                  </h3>
                </div>

                <div className="absolute bottom-6 right-6 z-10">
                  <button className="bg-white text-black rounded-full px-7 py-3 font-semibold">
                    Open
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="uppercase tracking-[0.45em] text-white/40 text-sm">
                Daily Briefing
              </p>
            </div>

            <button className="text-white/60 hover:text-white transition-colors text-sm">
              View All
            </button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4">
            {newsItems.map((news) => (
              <motion.div
                key={news.title}
                whileHover={{ y: -8 }}
                className="group relative min-w-[300px] h-[360px] rounded-[34px] overflow-hidden cursor-pointer border border-white/10"
                onClick={() => setSelectedNews(news)}
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80" />

                <div className="absolute top-5 left-5 z-10 flex items-center gap-3">
                  <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-xs uppercase tracking-[0.2em] text-white/70">
                    {news.category}
                  </div>

                  <span className="text-xs text-white/50">
                    {news.time}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <h3 className="text-2xl font-bold leading-tight max-w-[90%]">
                    {news.title}
                  </h3>

                  <button className="mt-6 bg-white text-black rounded-full px-7 py-3 font-semibold hover:scale-105 transition-all duration-300">
                    Read News
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {showLogin && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xl flex items-center justify-center p-6">
          <Card className="relative bg-white rounded-[32px] w-full max-w-[420px] p-8 text-black">
            <CardContent>
              <button
                onClick={() => setShowLogin(false)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-xl font-medium transition-all"
              >
                ×
              </button>
              <h2 className="text-4xl font-black mb-8">Login</h2>

              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none"
                />
              </div>

              <Button className="w-full rounded-2xl mt-6 py-4 text-lg">
                Login
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedNews && (
        <div className="fixed inset-0 z-[70] bg-white overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-10 text-black">
            <button
              onClick={() => setSelectedNews(null)}
              className="mb-8 bg-black text-white rounded-full px-6 py-3 font-semibold"
            >
              Back
            </button>

            <p className="uppercase tracking-[0.35em] text-black/40 text-sm mb-6">
              {selectedNews.category}
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight max-w-5xl">
              {selectedNews.title}
            </h1>

            <p className="mt-6 text-black/50 text-lg leading-relaxed max-w-3xl italic">
              Breaking analysis and market insights from the FinModels editorial desk.
            </p>

            <div className="flex items-center justify-between mt-8 border-y border-black/10 py-5">
              <div>
                <p className="font-semibold">{selectedNews.author}</p>
                <p className="text-black/50 text-sm">Updated: {selectedNews.time}</p>
              </div>

              <div className="text-sm text-black/40">
                Financial Markets &amp; Investing
              </div>
            </div>

            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              className="w-full h-[520px] object-cover rounded-[32px] mt-10"
            />

            <div className="mt-12">
              <div className="relative z-10 mb-8">
                <p className="uppercase tracking-[0.35em] text-black/35 text-xs">
                  Quick Overview
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3 mt-8">
                {selectedNews.highlights.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[24px] border border-black/5 bg-white/70 backdrop-blur-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>

                      <div className="h-px flex-1 bg-black/10" />
                    </div>

                    <p className="text-black/75 leading-relaxed text-[15px] font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 space-y-8 text-lg text-black/75 leading-relaxed max-w-4xl">
              <p>
                {selectedNews.article}
              </p>

              <p>
                Analysts believe the development reflects continued momentum across global financial markets, particularly in sectors tied to artificial intelligence, institutional investing, and corporate expansion.
              </p>

              <p>
                Market participants are closely monitoring how these trends may influence valuation multiples, capital flows, and broader economic conditions over the coming quarters.
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedModel && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="relative w-full max-w-6xl h-[85vh] rounded-[40px] overflow-hidden border border-white/10 bg-zinc-950">
            <img
              src={selectedModel.image}
              alt={selectedModel.title}
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/70 to-black" />

            <button
              onClick={() => setSelectedModel(null)}
              className="absolute top-8 right-8 z-20 bg-white text-black rounded-full px-6 py-3 font-semibold"
            >
              Close
            </button>

            <div className="relative z-10 p-10 overflow-y-auto h-full">
              <h1 className="text-4xl md:text-6xl font-black max-w-3xl leading-none">
                {selectedModel.title}
              </h1>

              <p className="mt-8 text-lg text-white/70 max-w-2xl leading-relaxed">
                {selectedModel.purpose}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <p className="text-xs uppercase text-white/40 mb-4">
                    Key Outputs
                  </p>

                  <div className="space-y-3">
                    {selectedModel.outputs.map((item) => (
                      <div key={item}>• {item}</div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <p className="text-xs uppercase text-white/40 mb-4">
                    Main Inputs
                  </p>

                  <div className="space-y-3">
                    {selectedModel.inputs.map((item) => (
                      <div key={item}>• {item}</div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <p className="text-xs uppercase text-white/40 mb-4">
                    Common Usage
                  </p>

                  <div className="text-2xl font-bold leading-relaxed">
                    {selectedModel.usedBy}
                  </div>
                </div>

                <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/5 p-6 backdrop-blur-xl">
                  <p className="text-xs uppercase text-emerald-400 mb-4">
                    Real Model Values
                  </p>

                  <div className="space-y-3">
                    {Object.entries(selectedModel.realValues).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between border-b border-white/5 pb-2"
                        >
                          <span className="text-white/45 text-sm capitalize">
                            {key.replace(/([A-Z])/g, " $1")}
                          </span>

                          <span className="font-semibold text-sm">{value}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
