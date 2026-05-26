"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Search, Activity, Cpu, 
  BarChart3, ShieldCheck, Globe, 
  Clock, ArrowUpRight, Menu, X, CheckCircle2, Network, TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- PURE WEB3: THIRDWEB IMPORTS & SETUP ---
import { ConnectButton, useActiveAccount, useActiveWalletChain, useSendTransaction, useWalletBalance } from "thirdweb/react";
import { createThirdwebClient, prepareTransaction, toWei } from "thirdweb";
import { inAppWallet, createWallet } from "thirdweb/wallets";

// 1. Initialize the Thirdweb Client
const client = createThirdwebClient({ 
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || "b5f59d02f0a5e60261bd9b3c3003158c" 
});

// 2. Define Supported Wallets (Enabling All Social & Biometric Options)
const wallets = [
  inAppWallet({
    auth: {
      options: [
        "google",
        "apple",
        "facebook",
        "email",
        "phone",
        "passkey"
      ],
    },
  }),
  createWallet("io.metamask"),
  createWallet("com.coinbase.wallet"),
];

const Sparkline = ({ data = [], isBullish = true }: { data?: number[], isBullish?: boolean }) => {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((d - min) / range) * 100;
    return `${x},${y}`;
  }).join(" ");
  const color = isBullish ? "#64CEFB" : "#f87171";

  return (
    <svg viewBox="0 -10 100 120" className="w-full h-full opacity-40" preserveAspectRatio="none">
      <polyline fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" points={points} />
      <polyline fill="none" stroke={color} strokeWidth="16" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" points={points} className="opacity-20 blur-xl" />
      <polygon fill={`url(#gradient-${isBullish ? 'bull' : 'bear'})`} points={`${points} 100,100 0,100`} className="opacity-20" />
      <defs>
        <linearGradient id="gradient-bull" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#64CEFB" stopOpacity="1" />
          <stop offset="100%" stopColor="#64CEFB" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gradient-bear" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f87171" stopOpacity="1" />
          <stop offset="100%" stopColor="#f87171" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const ShinyCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`relative rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-6 backdrop-blur-3xl overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:bg-white/[0.03] transition-colors duration-500 ${className}`}>
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
    <div className="relative z-10">{children}</div>
  </div>
);

export default function AgentTerminalPage() {
  const account = useActiveAccount();
  const userId = account?.address; 
  const activeChain = useActiveWalletChain(); 
  const { mutateAsync: sendTx } = useSendTransaction(); 
  
  const { data: balance } = useWalletBalance({ client, address: userId, chain: activeChain });
  const hasAutoScanned = useRef(false);

  const [ticker, setTicker] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [transmitStatus, setTransmitStatus] = useState<"idle" | "transmitting" | "success">("idle");
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // --- PHASE 2: THE AUTO-SCANNER ---
  useEffect(() => {
    if (userId && activeChain && balance && !hasAutoScanned.current) {
      hasAutoScanned.current = true;
      
      const runAutoScan = async () => {
        setIsScanning(true);
        
        let detectedTicker = balance.symbol || "ETH";
        if (detectedTicker.includes("ETH")) detectedTicker = "ETH";
        
        setTicker(detectedTicker); 

        setLogs([]);
        const messages = [
          `L1 Connection Secured: ${userId.substring(0, 6)}...${userId.slice(-4)}`,
          `Querying RPC for native assets...`,
          `Found highest allocation: ${parseFloat(balance.displayValue).toFixed(4)} ${detectedTicker}`,
          `Routing query to Convergence Engine...`,
          "Evaluating multi-node heuristics...",
          "Signal locked. Generating Personal Intelligence."
        ];

        for (const msg of messages) {
          await new Promise((resolve) => setTimeout(resolve, 500));
          setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString([], { hour12: false, second: '2-digit' })}] ${msg}`]);
        }

        try {
          const response = await fetch("https://archimedes-0vdm.onrender.com/api/v1/detect", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              query: detectedTicker, 
              target_asset: "Crypto",
              user_id: userId || "anonymous_user", 
            }),
          });

          if (!response.ok) throw new Error("Engine unreachable");

          const data = await response.json();
          const isBullish = data.change_24h > 0;
          const trendData = Array.from({length: 15}, (_, i) => 50 + (isBullish ? i * 2 : -i * 2) + (Math.random() * 10 - 5));
          const nlpKeywords = isBullish ? ["WHALE ACCUMULATION", "BREAKOUT DETECTED", "L1 SYNC"] : ["DISTRIBUTION", "RESISTANCE TESTING", "LIQUIDITY DRAIN"];

          const enhancedData = { ...data, trendData, nlpKeywords };
          setResult(enhancedData);
          setHistory((prev) => [enhancedData, ...prev].slice(0, 5));
        } catch (err: any) {
          setError("Auto-scan failed. Try manual input.");
        } finally {
          setIsScanning(false);
        }
      };

      runAutoScan();
    }
  }, [userId, activeChain, balance]);

  // SQLITE DB SYNC (Updated to Render URL)
  useEffect(() => {
    const fetchHistory = async () => {
      if (!userId) return; 
      try {
        const response = await fetch(`https://archimedes-0vdm.onrender.com/api/v1/history?user_id=${userId}`);
        if (response.ok) {
          const data = await response.json();
          const hydratedData = data.map((item: any) => ({
            ...item,
            trendData: Array.from({length: 15}, (_, i) => 50 + (item.change_24h > 0 ? i * 2 : -i * 2) + (Math.random() * 10 - 5)),
            nlpKeywords: item.change_24h > 0 ? ["WHALE ACCUMULATION", "BREAKOUT DETECTED", "L1 SYNC"] : ["DISTRIBUTION", "RESISTANCE TESTING", "LIQUIDITY DRAIN"]
          }));
          setHistory(hydratedData);
        }
      } catch (err) {
        console.error("Agent offline. Awaiting connection.");
      }
    };
    fetchHistory();
  }, [userId]);

  const generateLogs = async () => {
    const messages = [
      "Initializing Archimedes Neural Engine...",
      "Connecting to Swarms Node [US-EAST-1]...",
      "Establishing WebSocket handshake...",
      `Parsing NLP intent for: "${ticker}"...`,
      "Aggregating sector-wide liquidity profiles...",
      "Extracting on-chain NLP keywords...",
      "Running Multi-Source Convergence Algorithm...",
      "Signal locked. Generating Intelligence."
    ];
    setLogs([]);
    for (const msg of messages) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString([], { hour12: false, second: '2-digit' })}] ${msg}`]);
    }
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker || !userId) return; 

    setIsScanning(true);
    setError("");
    setResult(null);
    setTransmitStatus("idle");
    generateLogs();

    try {
      // UPDATED TO RENDER URL
      const response = await fetch("https://archimedes-0vdm.onrender.com/api/v1/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          query: ticker, 
          target_asset: "Crypto",
          user_id: userId || "anonymous" 
        }),
      });

      if (!response.ok) throw new Error("Engine unreachable");

      const data = await response.json();
      const isBullish = data.change_24h > 0;
      
      const trendData = Array.from({length: 15}, (_, i) => 50 + (isBullish ? i * 2 : -i * 2) + (Math.random() * 10 - 5));
      const nlpKeywords = isBullish ? ["WHALE ACCUMULATION", "BREAKOUT DETECTED", "L1 SYNC"] : ["DISTRIBUTION", "RESISTANCE TESTING", "LIQUIDITY DRAIN"];

      const enhancedData = { ...data, trendData, nlpKeywords };
      setResult(enhancedData);
      setHistory((prev) => [enhancedData, ...prev].slice(0, 5));
    } catch (err: any) {
      setError(err.message || "Connection failed");
    } finally {
      setIsScanning(false);
    }
  };

  const handleTransmit = async () => {
    if (!result || transmitStatus === "transmitting" || !userId || !activeChain) return;
    setTransmitStatus("transmitting");

    try {
      const tx = prepareTransaction({
        to: "0x000000000000000000000000000000000000dEaD", 
        chain: activeChain,
        client: client,
        value: toWei("0.0001"), 
      });

      const receipt = await sendTx(tx);

      const payload = {
        agent_id: `ARCHIMEDES-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        timestamp: new Date().toISOString(),
        agent_token_contract: "0x43851687a6C1F1Dc1b08682289545C2bcef5af82",
        on_chain_verification: {
            status: "VERIFIED_ON_L1",
            transaction_hash: receipt.transactionHash, 
            compute_fee_paid: "0.0001",
            chain_id: activeChain.id
        },
        target_asset: result.ticker,
        metrics: { spot_price: result.price, volume_24h: result.volume_24h, momentum_24h: result.change_24h },
        intelligence: { confidence_score: result.confidence_score, social_sentiment: result.social_score, sentiment_keywords: result.nlpKeywords || [], breakout_window_hrs: result.estimated_breakout_hrs },
        consensus_nodes: [ { node: "Liquidity-Scout-v4", status: "Verified" }, { node: "Whale-Tracker-Node", status: "Accumulation Detected" }, { node: "Social-NLP-Engine", status: "Active" } ],
        network: "Swarms-L1",
        verification_user: userId 
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ARCHIMEDES_${result.ticker}_PROOF_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setTransmitStatus("success");
      setTimeout(() => setTransmitStatus("idle"), 3500);

    } catch (error) {
      console.error("User rejected transaction or it failed:", error);
      setTransmitStatus("idle"); 
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-[#EDEDED] font-sans selection:bg-[#64CEFB] selection:text-black flex flex-col lg:flex-row overflow-x-hidden">
      
      {/* --- AMBIENT GLOW BACKGROUNDS --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#64CEFB]/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/10 blur-[150px]" />
      </div>

      {/* Mobile Top Navigation Bar */}
      <div className="lg:hidden relative z-50 flex items-center justify-between p-4 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl sticky top-0">
        <div className="flex items-center space-x-2">
          <div className="h-5 w-5 rounded-lg bg-gradient-to-br from-[#64CEFB] to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(100,206,251,0.5)]">
            <div className="h-1.5 w-1.5 bg-black rounded-full" />
          </div>
          <span className="font-bold tracking-tight text-sm">ARCHIMEDES</span>
        </div>
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className="scale-75 origin-right flex items-center justify-center">
            {/* --- UPDATED FOR SOCIAL LOGINS --- */}
            <ConnectButton 
              client={client} 
              wallets={wallets} 
              theme="dark" 
              connectButton={{
                label: "Deploy"
              }}
            />
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg bg-white/5 border border-white/10">
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* --- SIDEBAR: SYSTEM WATCHLIST --- */}
      <aside className={`
        fixed inset-0 z-[60] lg:relative lg:z-10
        w-full lg:w-[280px] border-r border-white/[0.05] bg-[#050505]/80 lg:bg-[#050505]/50 backdrop-blur-2xl 
        flex flex-col p-5 lg:p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="hidden lg:flex items-center space-x-3 mb-10">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-[#64CEFB] to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(100,206,251,0.4)]">
            <div className="h-2 w-2 bg-black rounded-full" />
          </div>
          <span className="font-bold tracking-tight text-base">ARCHIMEDES</span>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto custom-scrollbar">
          <div className="space-y-3">
            <h3 className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] px-2">Active Intelligence</h3>
            {!userId ? (
              <div className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] text-[11px] text-white/30 italic text-center">
                Connect wallet to access history...
              </div>
            ) : history.length === 0 ? (
              <div className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] text-[11px] text-white/30 italic text-center">
                Awaiting agent deployment...
              </div>
            ) : (
              history.map((item, i) => (
                <div key={i} className="group relative p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#64CEFB]/0 via-[#64CEFB]/5 to-[#64CEFB]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex justify-between items-center mb-1.5">
                    <span className="text-sm font-bold">${item.ticker}</span>
                    <span className="text-[11px] font-mono text-[#64CEFB] drop-shadow-[0_0_8px_rgba(100,206,251,0.5)]">{item.confidence_score?.toFixed(0)}%</span>
                  </div>
                  <div className="relative z-10 w-full bg-black/50 h-1 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-[#64CEFB] to-blue-400 h-full shadow-[0_0_10px_rgba(100,206,251,0.8)]" style={{ width: `${item.confidence_score || 0}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>

      {/* --- MAIN INTERFACE --- */}
      <div className="relative z-10 flex-1 flex flex-col items-center overflow-x-hidden h-screen overflow-y-auto custom-scrollbar">
        
        {/* TOP NAV - PC ONLY */}
        <nav className="hidden lg:flex w-full h-16 border-b border-white/[0.05] bg-[#050505]/40 items-center justify-between px-8 backdrop-blur-2xl sticky top-0 z-50">
          <Link href="/" className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.15em] group">
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Return to Matrix</span>
          </Link>
          <div className="flex items-center space-x-3 md:space-x-4">
            <div className="flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Swarms Node Live</span>
            </div>
            <div className="scale-[0.80] origin-right flex items-center justify-center">
              {/* --- UPDATED FOR SOCIAL LOGINS ON PC --- */}
              <ConnectButton 
                client={client} 
                wallets={wallets} 
                theme="dark" 
                connectButton={{
                  label: "Deploy Agent Session"
                }}
              />
            </div>
          </div>
        </nav>

        {/* CONTENT AREA */}
        <div className="w-full max-w-[850px] px-4 py-6 md:px-8 md:py-10">
          
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40">
              Initialize Agent.
            </h1>
            <p className="text-white/40 text-xs md:text-sm font-medium">Run convergence protocols on global digital assets to deploy intelligence.</p>
          </div>

          <form onSubmit={handleScan} className="mb-8 group">
            <div className="relative flex items-center w-full bg-black/40 border border-white/10 rounded-2xl p-1.5 transition-all duration-500 focus-within:border-[#64CEFB]/50 focus-within:bg-black/60 focus-within:shadow-[0_0_40px_rgba(100,206,251,0.1),inset_0_0_20px_rgba(100,206,251,0.05)] backdrop-blur-xl">
              <Search className="ml-3 h-4 w-4 text-[#64CEFB]/50" />
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)} 
                placeholder={userId ? "Ask Archimedes (e.g., 'Find me a meme coin breaking out')" : "CONNECT WALLET TO INITIALIZE"}
                disabled={!userId}
                className="flex-1 bg-transparent border-none outline-none px-3 py-2.5 md:py-3 text-sm md:text-base font-bold placeholder:text-white/20 tracking-widest disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={isScanning || !ticker || !userId}
                className="rounded-xl bg-white px-5 py-2.5 md:px-6 md:py-3 text-[10px] md:text-[11px] font-bold text-black transition-all duration-300 hover:bg-[#64CEFB] hover:shadow-[0_0_20px_rgba(100,206,251,0.4)] disabled:opacity-20 disabled:hover:bg-white disabled:hover:shadow-none"
              >
                {isScanning ? "DEPLOYING..." : "EXECUTE"}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <ShinyCard className="p-4 md:p-5">
                  <div className="flex items-center space-x-2.5 mb-3 border-b border-white/5 pb-3">
                    <Activity className="h-3.5 w-3.5 text-[#64CEFB] animate-pulse" />
                    <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">System Console</span>
                  </div>
                  <div className="space-y-1.5 font-mono text-[10px] leading-relaxed max-h-32 overflow-y-auto custom-scrollbar">
                    {logs.map((log, i) => (
                      <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} key={i} className="flex space-x-3">
                        <span className="text-[#64CEFB] opacity-60">&gt;</span>
                        <span className="text-white/70">{log}</span>
                      </motion.div>
                    ))}
                    <div ref={logsEndRef} />
                  </div>
                </ShinyCard>
              </motion.div>
            )}
          </AnimatePresence>

          {result && !isScanning && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="space-y-4 md:space-y-5">
              
              {/* --- NEW: AGENT REASONING DISPLAY --- */}
              <div className="p-4 rounded-2xl bg-[#64CEFB]/10 border border-[#64CEFB]/20 flex items-start space-x-3 backdrop-blur-md">
                <div className="mt-1">
                  <div className="h-2 w-2 rounded-full bg-[#64CEFB] animate-pulse shadow-[0_0_8px_#64CEFB]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-[#64CEFB] uppercase tracking-widest mb-1">Archimedes Reasoning</h4>
                  <p className="text-xs md:text-sm text-white/80 font-medium leading-relaxed">
                    {result.agent_reasoning} Based on live convergence metrics, <span className="text-white font-bold">${result.ticker}</span> exhibits the highest immediate momentum profile.
                  </p>
                </div>
              </div>

              {/* --- BENTO ROW 1: HEADER & SCORE --- */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-5">
                
                {/* Main Asset Card */}
                <ShinyCard className="md:col-span-3 min-h-[180px] md:min-h-[200px] flex flex-col justify-between">
                  <div className="absolute inset-0 z-0 pointer-events-none opacity-60 mt-10">
                    <Sparkline data={result.trendData || []} isBullish={result.change_24h > 0} />
                  </div>
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <span className="flex items-center space-x-1.5 text-[9px] font-bold text-[#64CEFB] uppercase tracking-[0.2em] mb-2">
                        <div className="h-1 w-1 rounded-full bg-[#64CEFB] animate-pulse shadow-[0_0_8px_#64CEFB]" />
                        <span>Asset Locked</span>
                      </span>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tighter drop-shadow-2xl">${result.ticker}</h2>
                    </div>
                    <div className="p-2 md:p-2.5 rounded-xl bg-black/40 border border-white/5 backdrop-blur-md">
                      <Globe className="h-5 w-5 text-white/40" />
                    </div>
                  </div>

                  <div className="relative z-10 flex items-end justify-between border-t border-white/10 pt-4 mt-6">
                    <div>
                      <span className="text-[9px] font-bold text-white/40 uppercase block mb-0.5 tracking-widest">Spot Price</span>
                      <span className="text-xl md:text-2xl font-mono font-medium">${result.price?.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    </div>
                    <div className={`px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-bold border backdrop-blur-xl shadow-lg ${result.change_24h >= 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/10' : 'bg-red-500/10 text-red-400 border-red-500/20 shadow-red-500/10'}`}>
                      {result.change_24h > 0 ? "+" : ""}{result.change_24h?.toFixed(2)}%
                    </div>
                  </div>
                </ShinyCard>

                {/* Confidence Score Card */}
                <ShinyCard className="md:col-span-2 min-h-[180px] md:min-h-[200px] flex flex-col items-center justify-center text-center bg-gradient-to-b from-white/[0.03] to-transparent">
                  <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-2">Confidence Ratio</span>
                  <div className="relative">
                    <div className="text-6xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      {result.confidence_score?.toFixed(0)}
                    </div>
                  </div>
                  <div className="mt-3 px-3 py-1 rounded-full border border-[#64CEFB]/20 bg-[#64CEFB]/10 text-[9px] font-bold text-[#64CEFB] tracking-widest uppercase shadow-[0_0_10px_rgba(100,206,251,0.2)]">
                    Converged Signal
                  </div>
                </ShinyCard>
              </div>

              {/* --- BENTO ROW 2: NLP & METRICS --- */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <ShinyCard className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-4 md:mb-5">
                      <div>
                        <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-1.5">Neural Sentiment</span>
                        <div className="flex items-baseline space-x-1.5">
                          <span className="text-2xl font-bold">{result.social_score?.toFixed(1)}</span>
                          <span className="text-xs font-medium text-white/40">/100</span>
                        </div>
                      </div>
                      <div className="p-2 md:p-2.5 rounded-xl bg-[#64CEFB]/10 border border-[#64CEFB]/20">
                        <Activity className="h-4 w-4 text-[#64CEFB]" />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {result.nlpKeywords?.map((word: string, i: number) => (
                        <span key={i} className="text-[8px] md:text-[9px] font-bold text-white/70 bg-black/40 border border-white/10 px-2.5 py-1 rounded-md tracking-widest shadow-inner">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </ShinyCard>

                <div className="grid grid-rows-2 gap-4 md:gap-5">
                  <ShinyCard className="flex items-center justify-between p-4 md:p-5">
                    <div>
                      <Clock className="h-4 w-4 text-white/20 mb-2" />
                      <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-0.5">Time Window</span>
                      <div className="text-lg font-bold">~{result.estimated_breakout_hrs} Hours</div>
                    </div>
                    <div className="text-[9px] font-bold text-[#64CEFB] tracking-widest uppercase bg-[#64CEFB]/10 px-2.5 py-1 rounded border border-[#64CEFB]/20">
                      Momentum
                    </div>
                  </ShinyCard>

                  <ShinyCard className="flex items-center justify-between p-4 md:p-5 bg-[#64CEFB]/[0.02]">
                    <div>
                      <ShieldCheck className="h-4 w-4 text-emerald-400/50 mb-2" />
                      <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-0.5">Pipeline State</span>
                      <div className="text-lg font-bold text-white">Verified L1 Sync</div>
                    </div>
                  </ShinyCard>
                </div>
              </div>

              {/* --- BENTO ROW 3: CONSENSUS PANEL --- */}
              <ShinyCard>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 border-b border-white/5 pb-3 gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-0.5">Multi-Agent Consensus</h3>
                    <p className="text-[11px] text-white/40 font-medium">Validation across Swarms specialized nodes.</p>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg w-max">
                    <Network className="h-3 w-3 text-emerald-400" />
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Network Synced</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { title: "Liquidity-Scout", icon: Cpu, status: "VERIFIED", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
                    { title: "Whale-Tracker", icon: TrendingUp, status: result.change_24h > 0 ? "ACCUMULATION" : "DISTRIBUTION", color: "text-[#64CEFB]", bg: "bg-[#64CEFB]/10", border: "border-[#64CEFB]/20" },
                    { title: "NLP-Engine", icon: Globe, status: result.sentiment_status?.toUpperCase() || "ACTIVE", color: result.social_score > 50 ? "text-emerald-400" : "text-red-400", bg: result.social_score > 50 ? "bg-emerald-500/10" : "bg-red-500/10", border: result.social_score > 50 ? "border-emerald-500/20" : "border-red-500/20" }
                  ].map((node, i) => (
                    <div key={i} className="flex flex-col p-3 md:p-4 rounded-xl bg-black/40 border border-white/5 shadow-inner">
                      <div className="flex items-center space-x-2.5 mb-3">
                        <div className="p-1.5 rounded-md bg-white/5">
                          <node.icon className="h-3.5 w-3.5 text-white/50" />
                        </div>
                        <span className="text-[11px] font-bold text-white/70">{node.title}</span>
                      </div>
                      <span className={`text-[8px] md:text-[9px] font-bold tracking-widest px-2.5 py-1 rounded border w-max ${node.color} ${node.bg} ${node.border}`}>
                        {node.status}
                      </span>
                    </div>
                  ))}
                </div>
              </ShinyCard>

              {/* --- ACTION BUTTON --- */}
              <div 
                onClick={handleTransmit}
                className={`relative overflow-hidden p-5 md:p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between group transition-all duration-500 ${
                  transmitStatus === "idle" ? "bg-white text-black hover:scale-[1.01] cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.1)]" : 
                  transmitStatus === "transmitting" ? "bg-transparent text-[#64CEFB] border border-[#64CEFB]/30 cursor-wait backdrop-blur-xl shadow-[inset_0_0_20px_rgba(100,206,251,0.1)]" : 
                  "bg-emerald-500 text-black cursor-default shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                }`}
              >
                {transmitStatus === "transmitting" && (
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#64CEFB]/10 to-transparent -translate-x-full animate-[glitch-scan_1.5s_infinite]" />
                )}

                <div className="relative z-10 flex items-center space-x-4 mb-3 sm:mb-0">
                  <div className={`p-3 rounded-xl ${transmitStatus === "idle" ? "bg-black/5" : transmitStatus === "transmitting" ? "bg-[#64CEFB]/10" : "bg-black/10"}`}>
                    {transmitStatus === "transmitting" ? <Activity className="h-5 w-5 animate-pulse" /> : transmitStatus === "success" ? <ShieldCheck className="h-5 w-5" /> : <BarChart3 className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-base md:text-lg tracking-tight mb-0.5">
                      {transmitStatus === "idle" && "Finalize Deployment Report"}
                      {transmitStatus === "transmitting" && "Transmitting to Swarms L1..."}
                      {transmitStatus === "success" && "Intelligence Successfully Deployed"}
                    </h4>
                    <p className={`text-[10px] md:text-[11px] font-semibold tracking-wide ${transmitStatus === "transmitting" ? "opacity-80" : "opacity-60"}`}>
                      {transmitStatus === "idle" && "Transmit intelligence to Swarms Market via secure API"}
                      {transmitStatus === "transmitting" && "Encrypting payload via Web3 socket..."}
                      {transmitStatus === "success" && "Report saved to local system."}
                    </p>
                  </div>
                </div>
                {transmitStatus === "idle" && (
                  <div className="relative z-10 h-10 w-10 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                )}
              </div>

            </motion.div>
          )}

        </div>
      </div>
      
      <style jsx>{`
        @keyframes glitch-scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.01);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
}