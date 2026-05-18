"use client";

import { ShinyText } from "@/components/ui/ShinyText";
import { 
  ArrowRight, 
  Zap, 
  Terminal, 
  Database, 
  ShieldCheck, 
  ChevronDown,
  Clock,
  Target,
  TrendingUp,
  Network
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- CUSTOM BRAND ICONS (Since Lucide removed them) ---
const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.6 5 2 5 2a5.3 5.3 0 0 0-.1 3.8A5.2 5.2 0 0 0 3 9.6c0 5.2 3 6.4 6 6.76a4.8 4.8 0 0 0-1 3.24v4"></path><path d="M9 18c-3 1-4-2-4-2"></path></svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function Home() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  return (
    <main className="relative w-full bg-[#050505] font-sans selection:bg-[#64CEFB] selection:text-black">
      
      {/* --- FIXED BACKGROUND SYSTEM --- */}
      <div className="fixed inset-0 z-0 h-screen w-screen">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-40 mix-blend-screen"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>

      {/* --- MAIN SCROLLING CONTAINER --- */}
      <div className="relative z-10 flex w-full flex-col items-center">
        
        {/* STICKY NAVIGATION */}
        <div className="sticky top-6 z-50 w-full max-w-5xl px-4 sm:px-6">
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex w-full items-center justify-between rounded-full border border-white/10 bg-black/40 px-4 py-2.5 sm:px-6 sm:py-3 backdrop-blur-2xl shadow-2xl"
          >
            <Link href="#" className="flex items-center space-x-2 sm:space-x-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-white/5">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#64CEFB]" />
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <div className="h-1.5 w-1.5 rounded-full bg-[#64CEFB]" />
                </div>
              </div>
              <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-white">ARCHIMEDES</span>
            </Link>

            <div className="hidden items-center space-x-8 md:flex">
              {["Products", "Resources", "Benefits", "FAQ"].map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} className="text-xs font-medium text-white/60 transition-colors hover:text-[#64CEFB]">
                  {item}
                </Link>
              ))}
            </div>

            <Link 
              href="/terminal" 
              className="flex items-center space-x-2 rounded-full bg-white px-4 py-1.5 sm:px-5 sm:py-2 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <span className="text-xs sm:text-sm font-bold text-black">Terminal</span>
            </Link>
          </motion.nav>
        </div>

        {/* --- 1. HERO SECTION (RESTORED & COMPRESSED FOR MOBILE) --- */}
        <section className="flex min-h-0 md:min-h-screen w-full max-w-4xl flex-col items-center justify-center px-4 sm:px-6 text-center pt-6 pb-8 md:pt-16 md:pb-24 relative">
          <motion.div variants={containerVars} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center w-full">
            
            <motion.div variants={itemVars} className="mt-2 mb-4 md:mt-0 md:mb-6 flex items-center space-x-2 rounded-full border border-[#64CEFB]/30 bg-[#64CEFB]/10 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-md">
              <Zap className="h-3 w-3 text-[#64CEFB]" />
              <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-widest text-[#64CEFB] uppercase">
                Quantitative Alpha Pipeline Active
              </span>
            </motion.div>

            <motion.h1 variants={itemVars} className="flex flex-col text-4xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[0.95] md:leading-[0.9] font-medium tracking-tighter">
              <span className="text-white drop-shadow-2xl">Detect</span>
              <ShinyText text="Microtrends." />
            </motion.h1>

            <motion.p variants={itemVars} className="mx-auto mt-3 md:mt-6 max-w-xl text-xs sm:text-base text-white/50 px-2 sm:px-4 leading-relaxed">
              Archimedes aggregates non-traditional data like price, volume, sentiment, and on-chain metrics to validate financial microtrends 48-72 hours before mainstream adoption.
            </motion.p>

            <motion.div variants={itemVars} className="mt-5 md:mt-8 mb-4 md:mb-0 flex items-center space-x-6">
              <Link href="/terminal" className="group flex items-center space-x-2 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 sm:px-8 sm:py-3.5 backdrop-blur-xl transition-all hover:bg-white/20 hover:border-[#64CEFB]/50 hover:shadow-[0_0_30px_rgba(100,206,251,0.2)]">
                <span className="text-sm font-semibold text-white">Deploy Agent</span>
                <ArrowRight className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.5, duration: 1 }} className="hidden sm:flex absolute bottom-8 flex flex-col items-center space-y-2">
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-white/30">Explore Architecture</span>
            <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-white/30 animate-bounce" />
          </motion.div>
        </section>

        {/* --- 2. PRODUCTS SECTION --- */}
        <motion.section 
          id="products" 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex w-full max-w-5xl flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-20 scroll-mt-20"
        >
          <div className="mb-10 md:mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white md:text-5xl">Core Engine</h2>
            <p className="mt-3 text-sm text-white/50 max-w-lg mx-auto px-4">Powered by a multi-layered convergence algorithm.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 w-full">
            {[
              { icon: Database, title: "Data Pipeline", desc: "Aggregates real-time feeds from CoinGecko, Dune Analytics, and NLP sentiment scrapers." },
              { icon: Zap, title: "Signal Engine", desc: "Detects 5 independent metrics and assigns a 0-100 confidence score upon convergence." },
              { icon: Terminal, title: "Agent API", desc: "Seamless programmatic access for other AI agents and portfolio managers." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-start rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl transition-colors hover:border-[#64CEFB]/30 hover:bg-white/5">
                <div className="mb-4 rounded-lg bg-white/5 p-2.5"><feature.icon className="h-5 w-5 text-[#64CEFB]" /></div>
                <h3 className="text-base md:text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-xs md:text-sm text-white/50 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* --- 3. RESOURCES SECTION --- */}
        <motion.section 
          id="resources" 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex w-full max-w-5xl flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-20 scroll-mt-20"
        >
          <div className="flex w-full flex-col md:flex-row items-start md:items-center justify-between rounded-3xl border border-[#64CEFB]/20 bg-[#64CEFB]/5 p-6 md:p-10 backdrop-blur-xl">
            <div className="mb-6 md:mb-0 max-w-md">
              <div className="flex items-center space-x-2 mb-3">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest">Verified Metrics</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-3">65%+ Backtest Accuracy</h2>
              <p className="text-xs md:text-sm text-white/60">Review our open-source backtesting data, historical ROI metrics, and architectural whitepaper.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row md:flex-col space-y-3 sm:space-y-0 sm:space-x-3 md:space-x-0 md:space-y-3 w-full md:w-auto">
              <a 
                href="/Archimedes_Case_Studies.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full sm:w-auto rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-black transition-transform hover:scale-105"
              >
                View Case Studies
              </a>
              <a 
                href="https://github.com/Jhaycrypt001/archimedes" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center w-full sm:w-auto rounded-full border border-white/20 bg-transparent px-6 py-3 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Read Documentation
              </a>
            </div>
          </div>
        </motion.section>

        {/* --- 4. BENEFITS SECTION --- */}
        <motion.section 
          id="benefits" 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex w-full max-w-5xl flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-20 scroll-mt-20"
        >
          <div className="mb-10 md:mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white md:text-5xl">The Unfair Advantage</h2>
            <p className="mt-3 text-sm text-white/50 px-4">Why elite portfolio managers and retail whales rely on Archimedes.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full">
            {[
              { icon: Clock, title: "Early Detection", desc: "Identify emerging market trends 2-3 days ahead of mainstream competitors and retail volume." },
              { icon: Target, title: "Signal Convergence", desc: "Cross-references 5+ unique data sources simultaneously to eliminate noise and false breakouts." },
              { icon: TrendingUp, title: "Actionable Insights", desc: "Receive mathematically calculated, risk-adjusted entry points complete with 0-100 confidence scoring." },
              { icon: Network, title: "Agent Integration", desc: "Designed for composability. Plug Archimedes directly into your existing trading bots via API." }
            ].map((benefit, i) => (
              <div key={i} className="group flex flex-col items-center text-center rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl transition-all hover:border-[#64CEFB]/50 hover:bg-[#64CEFB]/5 hover:shadow-[0_0_30px_rgba(100,206,251,0.1)]">
                <div className="mb-4 rounded-full bg-white/5 p-3 transition-transform group-hover:scale-110">
                  <benefit.icon className="h-6 w-6 text-[#64CEFB]" />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* --- 5. FAQ SECTION --- */}
        <motion.section 
          id="faq" 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex w-full max-w-3xl flex-col justify-center px-4 sm:px-6 py-16 md:py-20 pb-10 scroll-mt-20"
        >
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-8 text-center md:text-left">Frequently Asked Questions</h2>
          <div className="space-y-4 md:space-y-5">
            {[
              { q: "What data sources does Archimedes use?", a: "We aggregate on-chain metrics via Dune Analytics, exchange volume/price data via CoinGecko, and run NLP sentiment analysis on crypto Reddit and Discord communities." },
              { q: "How is the confidence score calculated?", a: "A signal requires a minimum of 2 out of 5 indicators to align. A 100/100 score means volume anomaly, price momentum, whale accumulation, and social sentiment have all converged simultaneously." },
              { q: "Is this a trading bot?", a: "No. Archimedes is a detection agent. It provides risk-adjusted entry alerts. Execution is left to the user or their connected trading agents." }
            ].map((faq, i) => (
              <div key={i} className="group border-b border-white/10 pb-4">
                <h3 className="text-sm md:text-base font-medium text-white/90 transition-colors group-hover:text-[#64CEFB]">{faq.q}</h3>
                <p className="mt-2 text-xs md:text-sm text-white/50 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* --- 6. AGENCY FOOTER (COMPACT & MODERN) --- */}
        <footer className="w-full max-w-5xl px-4 sm:px-6 pt-10 pb-8 border-t border-white/10 bg-black/20 backdrop-blur-sm mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            
            {/* Logo & Branding Area */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-start">
              <Link href="#" className="flex items-center space-x-2 mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-white/5">
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#64CEFB]" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                    <div className="h-1.5 w-1.5 rounded-full bg-[#64CEFB]" />
                  </div>
                </div>
                <span className="font-mono text-sm font-bold tracking-widest text-white">ARCHIMEDES</span>
              </Link>
              <p className="text-[13px] text-white/50 font-medium mb-6 leading-relaxed">
                Leading Quantitative Alpha Detection Agency
              </p>
              
              {/* Custom SVG Social Icons */}
              <div className="flex items-center space-x-3 mb-6">
                <a href="#" className="text-white/40 hover:text-white transition-colors"><YoutubeIcon className="h-4 w-4" /></a>
                <a href="#" className="text-white/40 hover:text-white transition-colors"><LinkedinIcon className="h-4 w-4" /></a>
                <a href="#" className="text-white/40 hover:text-white transition-colors"><TwitterIcon className="h-4 w-4" /></a>
                <a href="#" className="text-white/40 hover:text-white transition-colors"><GithubIcon className="h-4 w-4" /></a>
              </div>
              
              <p className="text-[11px] text-white/30">
                © 2026 Archimedes Swarm Limited. All Rights Reserved.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="flex flex-col space-y-2.5">
              <h4 className="text-[15px] font-bold text-white mb-1.5">Navigation</h4>
              <Link href="#products" className="text-[13px] text-white/50 hover:text-white transition-colors">Ecosystem</Link>
              <Link href="/terminal" className="text-[13px] text-white/50 hover:text-white transition-colors">Terminal</Link>
              <a href="/Archimedes_Case_Studies.pdf" target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors">Case Studies</a>
              <a href="https://github.com/Jhaycrypt001/archimedes" target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors">API Docs</a>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Blog</Link>
            </div>

            {/* About Us Column */}
            <div className="flex flex-col space-y-2.5">
              <h4 className="text-[15px] font-bold text-white mb-1.5">About Us</h4>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Company</Link>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Hackathon Team</Link>
              <Link href="#faq" className="text-[13px] text-white/50 hover:text-white transition-colors">FAQ</Link>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Contact</Link>
            </div>

            {/* Information Column */}
            <div className="flex flex-col space-y-2.5">
              <h4 className="text-[15px] font-bold text-white mb-1.5">Information</h4>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Terms Of Service</Link>
              <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">Privacy Policy</Link>
            </div>

          </div>
        </footer>

      </div>
    </main>
  );
}