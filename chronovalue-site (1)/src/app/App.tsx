import { useState, useEffect } from "react";
import {
  Scan,
  Globe,
  LayoutGrid,
  Bell,
  FileDown,
  ArrowRight,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  Clock,
  Star,
  Check,
  Minus,
  ChevronRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const GOLD = "#C4A747";

// ─── Data ────────────────────────────────────────────────────────────────────

const priceHistory = [
  { month: "Jan", value: 14200 },
  { month: "Feb", value: 13800 },
  { month: "Mar", value: 15100 },
  { month: "Apr", value: 15900 },
  { month: "May", value: 15400 },
  { month: "Jun", value: 16700 },
  { month: "Jul", value: 17200 },
  { month: "Aug", value: 16900 },
  { month: "Sep", value: 18100 },
  { month: "Oct", value: 18600 },
  { month: "Nov", value: 19200 },
  { month: "Dec", value: 21400 },
];

const watchListings = [
  { brand: "Rolex", model: "Submariner", ref: "116610LN", value: "$14,200", trend: +8.4 },
  { brand: "Patek Philippe", model: "Nautilus", ref: "5711/1A", value: "$118,500", trend: +22.1 },
  { brand: "AP", model: "Royal Oak", ref: "15202ST", value: "$54,800", trend: +11.7 },
];

const features = [
  {
    id: "01",
    icon: Scan,
    title: "AI Watch Scanner",
    headline: "Identify any reference in under 3 seconds",
    body: "Point your camera at any timepiece and our computer vision model resolves brand, reference, production era, and current market comps instantly. Works on bezels, dials, crowns, and engravings.",
    stat: "< 3s",
    statLabel: "avg. identification time",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=500&fit=crop&auto=format",
    imgAlt: "Luxury watch face close-up showing intricate dial",
  },
  {
    id: "02",
    icon: Globe,
    title: "Regional Market Pricing",
    headline: "Live prices from 14 markets worldwide",
    body: "Aggregated transaction data from Tokyo, Geneva, New York, Dubai, and Hong Kong — updated every 6 hours. Know where to buy low and list high.",
    stat: "14",
    statLabel: "active regional markets",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop&auto=format",
    imgAlt: "Financial data display",
  },
  {
    id: "03",
    icon: LayoutGrid,
    title: "Collection Portfolio",
    headline: "Your full collection, valued in real time",
    body: "Add watches manually or via scan. ChronoValue tracks purchase price, current valuation, and 12-month appreciation for every piece in your collection.",
    stat: "∞",
    statLabel: "watches tracked per account",
    img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&h=500&fit=crop&auto=format",
    imgAlt: "Watch collection displayed in case",
  },
  {
    id: "04",
    icon: Bell,
    title: "Price Alerts",
    headline: "Move when the market moves — not after",
    body: "Set floor and ceiling thresholds for any reference. Get push, email, or SMS alerts the moment a watch crosses your target price.",
    stat: "±1.2%",
    statLabel: "median alert accuracy",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop&auto=format",
    imgAlt: "Smartphone with market notification",
  },
  {
    id: "05",
    icon: FileDown,
    title: "Downloadable Valuation Report",
    headline: "PDF-grade reports accepted by insurers",
    body: "Generate a timestamped, counter-signed valuation report for any watch. Accepted by Lloyd's of London underwriters. Instant download, no appointment needed.",
    stat: "97%",
    statLabel: "insurer acceptance rate",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop&auto=format",
    imgAlt: "Professional document with official stamp",
  },
];

const stats = [
  { value: "2.4M+", label: "Watches valued" },
  { value: "14", label: "Regional markets" },
  { value: "99.1%", label: "Auth accuracy" },
  { value: "$8.2B", label: "Value tracked" },
  { value: "38K+", label: "Collectors" },
  { value: "4.9★", label: "App rating" },
];

const regions = [
  { name: "Geneva", premium: "+18.2%", flag: "🇨🇭" },
  { name: "New York", premium: "+9.7%", flag: "🇺🇸" },
  { name: "Tokyo", premium: "+5.1%", flag: "🇯🇵" },
  { name: "Dubai", premium: "+14.3%", flag: "🇦🇪" },
  { name: "Hong Kong", premium: "+11.8%", flag: "🇭🇰" },
  { name: "London", premium: "+6.4%", flag: "🇬🇧" },
];

const plans = [
  {
    name: "Collector",
    price: "$0",
    period: "forever",
    features: ["10 AI scans/month", "5 portfolio watches", "3 market regions", "2 price alerts"],
    highlight: false,
    cta: "Start free",
  },
  {
    name: "Dealer",
    price: "$49",
    period: "/ month",
    features: ["500 AI scans/month", "Unlimited portfolio", "14 market regions", "Unlimited alerts", "10 valuation reports/mo"],
    highlight: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Maison",
    price: "$199",
    period: "/ month",
    features: ["Unlimited AI scans", "Unlimited portfolio", "14 market regions", "Unlimited alerts", "Unlimited reports"],
    highlight: false,
    cta: "Contact sales",
  },
];

// ─── Store Buttons ────────────────────────────────────────────────────────────

function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-3 flex-wrap ${className}`}>
      <a
        href="#"
        className="flex items-center gap-3 px-5 py-3 rounded-sm border transition-all hover:border-[#C4A747]/40 active:scale-95"
        style={{ borderColor: `${GOLD}30`, background: "#111113" }}
      >
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="#F0EDE6">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <div>
          <div className="text-[9px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567]">Download on the</div>
          <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6] leading-tight">App Store</div>
        </div>
      </a>
      <a
        href="#"
        className="flex items-center gap-3 px-5 py-3 rounded-sm border transition-all hover:border-[#C4A747]/40 active:scale-95"
        style={{ borderColor: `${GOLD}30`, background: "#111113" }}
      >
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="#F0EDE6">
          <path d="M3.18 23.76c.3.17.64.24.99.2L15.34 12 11.84 8.5 3.18 23.76zm17.14-11.37-3.07-1.76-3.4 3.4 3.4 3.4 3.09-1.77c.88-.51.88-1.77-.02-2.27zM2.01 1.05C1.9 1.3 1.84 1.6 1.84 1.94v20.12c0 .34.06.64.17.89l.1.09 11.27-11.27v-.27L2.11.96l-.1.09zm9.83 10.68L3.18.47C2.83.43 2.49.5 2.19.67l8.66 15.26 2.99-4.2z" />
        </svg>
        <div>
          <div className="text-[9px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567]">Get it on</div>
          <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6] leading-tight">Google Play</div>
        </div>
      </a>
    </div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#09090B]/95 backdrop-blur-md border-b border-[#C4A747]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-sm flex items-center justify-center" style={{ background: GOLD }}>
            <Clock className="w-3.5 h-3.5 text-[#09090B]" />
          </div>
          <span className="font-['Playfair_Display'] font-700 text-[#F0EDE6] text-base tracking-wide">
            Chrono<span style={{ color: GOLD }}>value</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {["Features", "Markets", "Pricing"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-xs font-['Inter'] text-[#7A7567] hover:text-[#F0EDE6] transition-colors tracking-wide">
              {l}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-xs font-['Inter'] text-[#7A7567] hover:text-[#F0EDE6] transition-colors px-3 py-2">
            Sign in
          </button>
          <button
            className="text-xs font-['Inter'] font-medium px-4 py-2 rounded-sm transition-all hover:brightness-110"
            style={{ background: GOLD, color: "#09090B" }}
          >
            Get the app
          </button>
        </div>

        {/* Mobile: Get the app + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            className="text-xs font-['Inter'] font-medium px-3 py-2 rounded-sm"
            style={{ background: GOLD, color: "#09090B" }}
          >
            Get the app
          </button>
          <button className="p-2 text-[#F0EDE6]" onClick={() => setOpen(!open)}>
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#111113] border-t border-[#C4A747]/10 px-4 py-5 flex flex-col gap-4">
          {["Features", "Markets", "Pricing"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-['Inter'] text-[#F0EDE6] py-1" onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <div className="pt-2 border-t border-[#C4A747]/10">
            <StoreButtons />
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Mobile Hero ──────────────────────────────────────────────────────────────

function MobileHero() {
  return (
    <section className="pt-20 pb-0 px-4 md:hidden">
      {/* Live badge */}
      <div
        className="inline-flex items-center gap-2 text-[10px] font-['DM_Mono'] tracking-widest uppercase px-3 py-1.5 rounded-sm mb-6 border"
        style={{ color: GOLD, borderColor: `${GOLD}30`, background: `${GOLD}0A` }}
      >
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: GOLD }} />
        Live market data · 14 regions
      </div>

      {/* Headline */}
      <h1
        className="font-['Playfair_Display'] text-[2.6rem] leading-[1.05] font-900 text-[#F0EDE6] mb-4"
        style={{ letterSpacing: "-0.02em" }}
      >
        The watch market,{" "}
        <em className="not-italic" style={{ color: GOLD }}>
          valued
        </em>{" "}
        precisely.
      </h1>

      <p className="font-['Inter'] font-300 text-[#7A7567] text-base leading-relaxed mb-6">
        AI scanning, regional pricing intelligence, and institutional-grade valuation — for every reference, in every market.
      </p>

      {/* Store buttons */}
      <StoreButtons className="mb-4" />

      {/* Social proof */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-current" style={{ color: GOLD }} />
          ))}
        </div>
        <span className="text-[10px] font-['DM_Mono'] text-[#7A7567]">4.9 rating · 38,000+ collectors</span>
      </div>

      {/* App mockup card */}
      <div className="rounded-t-sm border-t border-x overflow-hidden" style={{ borderColor: `${GOLD}20`, background: "#111113" }}>
        {/* Inner portfolio mockup */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-['DM_Mono'] text-[#7A7567] uppercase tracking-widest">Portfolio value</span>
            <span className="text-[10px] font-['DM_Mono'] text-green-400">+14.7% YTD</span>
          </div>
          <div className="font-['DM_Mono'] text-3xl text-[#F0EDE6]">$213,200</div>

          {/* Mini chart */}
          <div className="h-20">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceHistory}>
                <defs>
                  <linearGradient id="goldGradMob" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={GOLD} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={GOLD} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" hide />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: "#1C1C1F", border: `1px solid ${GOLD}30`, borderRadius: 2, fontFamily: "DM Mono", fontSize: 11 }}
                  itemStyle={{ color: GOLD }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
                />
                <Area type="monotone" dataKey="value" stroke={GOLD} strokeWidth={1.5} fill="url(#goldGradMob)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="h-px w-full" style={{ background: `${GOLD}15` }} />

          {/* Watch rows */}
          {watchListings.map((w) => (
            <div key={w.ref} className="flex items-center justify-between py-1.5">
              <div>
                <div className="text-xs font-['Inter'] text-[#F0EDE6] font-medium">{w.brand} {w.model}</div>
                <div className="text-[9px] font-['DM_Mono'] text-[#7A7567]">Ref. {w.ref}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-['DM_Mono'] text-[#F0EDE6]">{w.value}</div>
                <div className="text-[9px] font-['DM_Mono'] text-green-400 flex items-center gap-0.5 justify-end">
                  <TrendingUp className="w-2.5 h-2.5" />+{w.trend}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Desktop Hero ─────────────────────────────────────────────────────────────

function DesktopHero() {
  return (
    <section className="hidden md:block relative min-h-screen pt-16 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `radial-gradient(ellipse 80% 60% at 60% 40%, rgba(196,167,71,0.06) 0%, transparent 70%)` }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(196,167,71,0.6) 80px), repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(196,167,71,0.6) 80px)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center py-20">
        <div>
          <div
            className="inline-flex items-center gap-2 text-xs font-['DM_Mono'] tracking-widest uppercase px-3 py-1.5 rounded-sm mb-8 border"
            style={{ color: GOLD, borderColor: `${GOLD}30`, background: `${GOLD}0A` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: GOLD }} />
            Live market data · 14 regions
          </div>

          <h1 className="font-['Playfair_Display'] text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.05] font-900 text-[#F0EDE6] mb-6" style={{ letterSpacing: "-0.02em" }}>
            The watch market,{" "}
            <em className="not-italic" style={{ color: GOLD }}>valued</em>{" "}
            precisely.
          </h1>

          <p className="font-['Inter'] font-300 text-[#7A7567] text-lg leading-relaxed mb-8 max-w-[480px]">
            AI-powered scanning, regional pricing intelligence, and institutional-grade valuation reports — for every reference, in every market.
          </p>

          <StoreButtons className="mb-6" />

          <div className="flex flex-wrap gap-3 mb-10">
            <button
              className="flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-['Inter'] font-medium transition-all hover:brightness-110"
              style={{ background: GOLD, color: "#09090B" }}
            >
              Scan your first watch <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-['Inter'] border transition-all hover:border-[#C4A747]/40 hover:text-[#F0EDE6] text-[#7A7567] border-[#C4A747]/15">
              See how it works
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
                "https://images.unsplash.com/photo-1494790108755-2616b612b4bb?w=40&h=40&fit=crop",
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
              ].map((src, i) => (
                <img key={i} src={src} alt="ChronoValue user" className="w-8 h-8 rounded-full border-2 object-cover" style={{ borderColor: "#09090B" }} />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" style={{ color: GOLD }} />)}
              </div>
              <p className="text-[11px] font-['DM_Mono'] text-[#7A7567]">4.9 · Trusted by 38,000+ collectors</p>
            </div>
          </div>
        </div>

        {/* Right card */}
        <div className="relative">
          <div className="rounded-sm border p-6 space-y-4" style={{ background: "#111113", borderColor: `${GOLD}20` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-['DM_Mono'] text-[#7A7567] uppercase tracking-widest">Portfolio value</span>
              <span className="text-xs font-['DM_Mono'] px-2 py-0.5 rounded-sm" style={{ color: "#4ADE80", background: "rgba(74,222,128,0.08)" }}>+14.7% YTD</span>
            </div>
            <div className="font-['DM_Mono'] text-4xl text-[#F0EDE6]">$213,200</div>
            <div className="h-px w-full" style={{ background: `${GOLD}15` }} />

            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={priceHistory}>
                  <defs>
                    <linearGradient id="goldGradDesk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={GOLD} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={GOLD} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: "#7A7567", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "#1C1C1F", border: `1px solid ${GOLD}30`, borderRadius: 2, fontFamily: "DM Mono", fontSize: 12 }} itemStyle={{ color: GOLD }} formatter={(v: number) => [`$${v.toLocaleString()}`, "Value"]} />
                  <Area type="monotone" dataKey="value" stroke={GOLD} strokeWidth={1.5} fill="url(#goldGradDesk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 pt-1">
              {watchListings.map((w) => (
                <div key={w.ref} className="flex items-center justify-between py-2 px-3 rounded-sm hover:bg-[#1C1C1F] transition-colors">
                  <div>
                    <div className="text-xs font-['Inter'] text-[#F0EDE6] font-medium">{w.brand} {w.model}</div>
                    <div className="text-[10px] font-['DM_Mono'] text-[#7A7567]">Ref. {w.ref}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-['DM_Mono'] text-[#F0EDE6]">{w.value}</div>
                    <div className="text-[10px] font-['DM_Mono'] text-green-400 flex items-center gap-0.5 justify-end">
                      <TrendingUp className="w-2.5 h-2.5" />+{w.trend}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-sm border px-4 py-3 flex items-center gap-3 shadow-2xl" style={{ background: "#1C1C1F", borderColor: `${GOLD}30` }}>
            <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: `${GOLD}15` }}>
              <Bell className="w-4 h-4" style={{ color: GOLD }} />
            </div>
            <div>
              <div className="text-xs font-['Inter'] text-[#F0EDE6] font-medium">Price alert triggered</div>
              <div className="text-[10px] font-['DM_Mono'] text-[#7A7567]">Daytona 116500LN · +$1,200</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function Stats() {
  return (
    <section className="border-y" style={{ borderColor: `${GOLD}15` }}>
      {/* Mobile: 2-col grid */}
      <div className="md:hidden grid grid-cols-2 divide-y divide-x" style={{ borderColor: `${GOLD}15` }}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-5 py-5 flex flex-col gap-1 ${i % 2 === 0 ? "" : ""}`}
            style={{ borderColor: `${GOLD}15` }}
          >
            <div className="font-['DM_Mono'] text-2xl" style={{ color: GOLD }}>{s.value}</div>
            <div className="text-[10px] font-['Inter'] text-[#7A7567]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Desktop: horizontal row */}
      <div className="hidden md:grid grid-cols-4 max-w-7xl mx-auto px-6 py-8 divide-x" style={{ borderColor: `${GOLD}15` }}>
        {[stats[0], stats[1], stats[2], stats[3]].map((s) => (
          <div key={s.label} className="px-8 first:pl-0 last:pr-0 flex flex-col gap-1">
            <div className="font-['DM_Mono'] text-3xl" style={{ color: GOLD }}>{s.value}</div>
            <div className="text-xs font-['Inter'] text-[#7A7567]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Mobile Features (Holodex-style: numbered, sequential, screenshot above) ──

function MobileFeatures() {
  return (
    <section id="features" className="md:hidden py-12">
      <div className="px-4 mb-8">
        <div className="text-[10px] font-['DM_Mono'] tracking-widest uppercase mb-3" style={{ color: GOLD }}>
          What ChronoValue does
        </div>
        <h2 className="font-['Playfair_Display'] text-3xl leading-tight text-[#F0EDE6]">
          Every tool a serious collector needs.
        </h2>
      </div>

      <div className="space-y-0">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={f.id} className="border-t" style={{ borderColor: `${GOLD}12` }}>
              {/* Screenshot */}
              <div className="relative h-52 bg-[#0D0D0F] overflow-hidden">
                <img src={f.img} alt={f.imgAlt} className="w-full h-full object-cover opacity-35" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, #09090B 100%)" }} />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-sm flex items-center justify-center" style={{ background: `${GOLD}20`, border: `1px solid ${GOLD}30` }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </div>
                  <span className="text-[10px] font-['DM_Mono'] text-[#7A7567] uppercase tracking-widest">{f.id}</span>
                </div>
                {/* Stat badge */}
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-sm" style={{ background: `${GOLD}15`, border: `1px solid ${GOLD}30` }}>
                  <span className="font-['DM_Mono'] text-sm" style={{ color: GOLD }}>{f.stat}</span>
                  <span className="text-[9px] font-['DM_Mono'] text-[#7A7567] ml-1.5">{f.statLabel}</span>
                </div>
              </div>

              {/* Text */}
              <div className="px-4 py-6">
                <div className="text-[10px] font-['DM_Mono'] uppercase tracking-widest mb-1" style={{ color: GOLD }}>{f.title}</div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#F0EDE6] mb-2">{f.headline}</h3>
                <p className="font-['Inter'] font-300 text-sm text-[#7A7567] leading-relaxed">{f.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Desktop Features (tabbed) ────────────────────────────────────────────────

function DesktopFeatures() {
  const [active, setActive] = useState(0);

  return (
    <section id="features" className="hidden md:block py-32 max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <div className="text-xs font-['DM_Mono'] tracking-widest uppercase mb-4" style={{ color: GOLD }}>
          What ChronoValue does
        </div>
        <h2 className="font-['Playfair_Display'] text-[clamp(2rem,3.5vw,3.5rem)] leading-tight text-[#F0EDE6]">
          Every tool a serious collector needs.
        </h2>
      </div>

      <div className="grid lg:grid-cols-[340px_1fr] gap-12 items-start">
        <div className="space-y-0 border-l" style={{ borderColor: `${GOLD}15` }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            const isActive = active === i;
            return (
              <button
                key={f.id}
                onClick={() => setActive(i)}
                className={`w-full text-left flex items-start gap-4 px-6 py-5 transition-all duration-200 border-l-2 -ml-[1px] ${isActive ? "bg-[#111113]" : "hover:bg-[#111113]/50"}`}
                style={{ borderLeftColor: isActive ? GOLD : "transparent" }}
              >
                <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: isActive ? `${GOLD}20` : "transparent" }}>
                  <Icon className="w-4 h-4" style={{ color: isActive ? GOLD : "#7A7567" }} />
                </div>
                <div>
                  <div className="text-xs font-['DM_Mono'] mb-0.5" style={{ color: isActive ? GOLD : "#7A7567" }}>{f.id}</div>
                  <div className={`text-sm font-['Inter'] font-medium ${isActive ? "text-[#F0EDE6]" : "text-[#7A7567]"}`}>{f.title}</div>
                </div>
              </button>
            );
          })}
        </div>

        {(() => {
          const f = features[active];
          const Icon = f.icon;
          return (
            <div key={active} className="rounded-sm border overflow-hidden" style={{ borderColor: `${GOLD}15`, background: "#111113" }}>
              <div className="relative h-56 bg-[#0D0D0F]">
                <img src={f.img} alt={f.imgAlt} className="w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, #111113 100%)" }} />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-sm flex items-center justify-center" style={{ background: `${GOLD}20`, border: `1px solid ${GOLD}30` }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </div>
                  <span className="text-xs font-['DM_Mono'] text-[#7A7567] uppercase tracking-widest">{f.id}</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-['Playfair_Display'] text-2xl text-[#F0EDE6] mb-3">{f.headline}</h3>
                <p className="font-['Inter'] font-300 text-[#7A7567] leading-relaxed mb-6">{f.body}</p>
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: `${GOLD}15` }}>
                  <div className="font-['DM_Mono'] text-3xl" style={{ color: GOLD }}>{f.stat}</div>
                  <div className="text-xs font-['Inter'] text-[#7A7567]">{f.statLabel}</div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}

// ─── Markets ──────────────────────────────────────────────────────────────────

function Markets() {
  return (
    <section id="markets" className="border-t py-12 md:py-32" style={{ borderColor: `${GOLD}10` }}>
      {/* Mobile */}
      <div className="md:hidden px-4">
        <div className="text-[10px] font-['DM_Mono'] tracking-widest uppercase mb-3" style={{ color: GOLD }}>
          Regional market pricing
        </div>
        <h2 className="font-['Playfair_Display'] text-3xl leading-tight text-[#F0EDE6] mb-3">
          Prices vary by market.{" "}
          <em className="italic" style={{ color: GOLD }}>Know yours.</em>
        </h2>
        <p className="font-['Inter'] font-300 text-sm text-[#7A7567] leading-relaxed mb-6">
          A Patek Nautilus trades at very different prices in Geneva versus Dubai versus Tokyo. Track live data from 14 global markets.
        </p>

        {/* Horizontal scroll region cards */}
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {regions.map((r) => (
            <div
              key={r.name}
              className="flex-shrink-0 w-36 rounded-sm border p-4"
              style={{ background: "#111113", borderColor: `${GOLD}15` }}
            >
              <div className="text-2xl mb-2">{r.flag}</div>
              <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6] mb-1">{r.name}</div>
              <div className="text-xs font-['DM_Mono'] text-green-400">{r.premium}</div>
            </div>
          ))}
        </div>

        <button
          className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-sm text-sm font-['Inter'] font-medium transition-all hover:brightness-110"
          style={{ background: GOLD, color: "#09090B" }}
        >
          Explore market data <ChevronRight className="w-4 h-4" />
        </button>

        {/* Mid-page store CTA (Holodex pattern) */}
        <div className="mt-10 pt-10 border-t" style={{ borderColor: `${GOLD}10` }}>
          <p className="text-xs font-['DM_Mono'] text-[#7A7567] uppercase tracking-widest mb-4">Available on all devices</p>
          <StoreButtons />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden md:block max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-['DM_Mono'] tracking-widest uppercase mb-4" style={{ color: GOLD }}>Regional market pricing</div>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,3vw,3rem)] leading-tight text-[#F0EDE6] mb-6">
              Prices vary by market.{" "}
              <em className="italic" style={{ color: GOLD }}>Know yours.</em>
            </h2>
            <p className="font-['Inter'] font-300 text-[#7A7567] leading-relaxed mb-8">
              A Patek Nautilus trades at very different prices in Geneva versus Dubai versus Tokyo. ChronoValue tracks live transaction data from 14 global markets.
            </p>
            <button className="flex items-center gap-2 text-sm font-['Inter'] font-medium px-6 py-3 rounded-sm transition-all hover:brightness-110" style={{ background: GOLD, color: "#09090B" }}>
              Explore market data <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {regions.map((r) => (
              <div key={r.name} className="rounded-sm border p-4 hover:border-[#C4A747]/30 transition-colors" style={{ background: "#111113", borderColor: `${GOLD}15` }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg">{r.flag}</span>
                  <span className="text-xs font-['DM_Mono'] text-green-400">{r.premium}</span>
                </div>
                <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6]">{r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <section id="pricing" className="py-12 md:py-32 border-t" style={{ borderColor: `${GOLD}10` }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <div className="text-[10px] md:text-xs font-['DM_Mono'] tracking-widest uppercase mb-3" style={{ color: GOLD }}>Pricing</div>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-[clamp(2rem,3.5vw,3.5rem)] leading-tight text-[#F0EDE6]">
            Simple, transparent pricing.
          </h2>
        </div>

        {/* Mobile: vertical stack */}
        <div className="md:hidden space-y-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className="rounded-sm border p-6 relative"
              style={{ background: p.highlight ? "#141416" : "#111113", borderColor: p.highlight ? GOLD : `${GOLD}15` }}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-4 text-[10px] font-['DM_Mono'] uppercase tracking-widest px-3 py-1 rounded-sm" style={{ background: GOLD, color: "#09090B" }}>
                  Most popular
                </div>
              )}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-[10px] font-['DM_Mono'] uppercase tracking-widest mb-1" style={{ color: GOLD }}>{p.name}</div>
                  <div className="flex items-end gap-1">
                    <span className="font-['DM_Mono'] text-3xl text-[#F0EDE6]">{p.price}</span>
                    <span className="text-xs font-['DM_Mono'] text-[#7A7567] mb-1">{p.period}</span>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 mb-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs font-['Inter'] text-[#7A7567]">
                    <Check className="w-3 h-3 flex-shrink-0" style={{ color: GOLD }} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className="w-full py-3 rounded-sm text-sm font-['Inter'] font-medium transition-all hover:brightness-110"
                style={p.highlight ? { background: GOLD, color: "#09090B" } : { background: `${GOLD}15`, color: GOLD }}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Desktop: 3 columns */}
        <div className="hidden md:grid grid-cols-3 gap-4">
          {plans.map((p) => (
            <div key={p.name} className="rounded-sm border p-8 flex flex-col relative" style={{ background: p.highlight ? "#141416" : "#111113", borderColor: p.highlight ? GOLD : `${GOLD}15` }}>
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-['DM_Mono'] uppercase tracking-widest px-3 py-1 rounded-sm" style={{ background: GOLD, color: "#09090B" }}>
                  Most popular
                </div>
              )}
              <div className="mb-6">
                <div className="text-xs font-['DM_Mono'] uppercase tracking-widest mb-2" style={{ color: GOLD }}>{p.name}</div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="font-['DM_Mono'] text-4xl text-[#F0EDE6]">{p.price}</span>
                  <span className="text-sm font-['DM_Mono'] text-[#7A7567] mb-1">{p.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs font-['Inter'] text-[#7A7567]">
                    <Check className="w-3 h-3 flex-shrink-0" style={{ color: GOLD }} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-sm text-sm font-['Inter'] font-medium transition-all hover:brightness-110" style={p.highlight ? { background: GOLD, color: "#09090B" } : { background: `${GOLD}15`, color: GOLD }}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="py-16 md:py-32 border-t" style={{ borderColor: `${GOLD}10` }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,4rem)] leading-tight text-[#F0EDE6] mb-4 md:mb-6">
          Your collection is worth knowing precisely.
        </h2>
        <p className="font-['Inter'] font-300 text-[#7A7567] text-base md:text-lg leading-relaxed mb-8 md:mb-10">
          Join 38,000+ collectors, dealers, and auction professionals who use ChronoValue to track, value, and protect their timepieces.
        </p>

        {/* Mobile: full-width store buttons */}
        <div className="md:hidden space-y-3">
          <a
            href="#"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-sm border transition-all active:scale-95"
            style={{ borderColor: `${GOLD}30`, background: "#111113" }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#F0EDE6">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-[9px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567]">Download on the</div>
              <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6]">App Store</div>
            </div>
          </a>
          <a
            href="#"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-sm border transition-all active:scale-95"
            style={{ borderColor: `${GOLD}30`, background: "#111113" }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#F0EDE6">
              <path d="M3.18 23.76c.3.17.64.24.99.2L15.34 12 11.84 8.5 3.18 23.76zm17.14-11.37-3.07-1.76-3.4 3.4 3.4 3.4 3.09-1.77c.88-.51.88-1.77-.02-2.27zM2.01 1.05C1.9 1.3 1.84 1.6 1.84 1.94v20.12c0 .34.06.64.17.89l.1.09 11.27-11.27v-.27L2.11.96l-.1.09zm9.83 10.68L3.18.47C2.83.43 2.49.5 2.19.67l8.66 15.26 2.99-4.2z" />
            </svg>
            <div className="text-left">
              <div className="text-[9px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567]">Get it on</div>
              <div className="text-sm font-['Inter'] font-medium text-[#F0EDE6]">Google Play</div>
            </div>
          </a>
        </div>

        {/* Desktop: original layout */}
        <div className="hidden md:flex flex-wrap gap-3 justify-center">
          <StoreButtons />
          <button className="flex items-center gap-2 px-8 py-4 rounded-sm text-sm font-['Inter'] font-medium transition-all hover:brightness-110" style={{ background: GOLD, color: "#09090B" }}>
            Scan your first watch — free <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs font-['DM_Mono'] text-[#7A7567] mt-4">No credit card required · 10 free scans</p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t py-10 md:py-16" style={{ borderColor: `${GOLD}10` }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Mobile footer */}
        <div className="md:hidden space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-sm flex items-center justify-center" style={{ background: GOLD }}>
                <Clock className="w-3.5 h-3.5 text-[#09090B]" />
              </div>
              <span className="font-['Playfair_Display'] text-[#F0EDE6] text-base">
                Chrono<span style={{ color: GOLD }}>value</span>
              </span>
            </div>
            <p className="text-xs font-['Inter'] text-[#7A7567] leading-relaxed">The precision layer for the watch market.</p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { heading: "Product", links: ["AI Scanner", "Regional Pricing", "Portfolio", "Price Alerts", "Reports"] },
              { heading: "Company", links: ["About", "Blog", "Careers", "Privacy", "Terms"] },
            ].map((c) => (
              <div key={c.heading}>
                <div className="text-[9px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567] mb-3">{c.heading}</div>
                <ul className="space-y-2">
                  {c.links.map((l) => (
                    <li key={l}><a href="#" className="text-xs font-['Inter'] text-[#7A7567] hover:text-[#F0EDE6] transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t text-[10px] font-['DM_Mono'] text-[#7A7567]" style={{ borderColor: `${GOLD}10` }}>
            © 2026 ChronoValue Inc. · Built for collectors.
          </div>
        </div>

        {/* Desktop footer */}
        <div className="hidden md:block">
          <div className="grid lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-sm flex items-center justify-center" style={{ background: GOLD }}>
                  <Clock className="w-3.5 h-3.5 text-[#09090B]" />
                </div>
                <span className="font-['Playfair_Display'] text-[#F0EDE6]">Chrono<span style={{ color: GOLD }}>value</span></span>
              </div>
              <p className="text-xs font-['Inter'] text-[#7A7567] leading-relaxed max-w-[200px]">
                The precision layer for the watch market. Value every piece, in every market.
              </p>
            </div>
            {[
              { heading: "Product", links: ["AI Scanner", "Regional Pricing", "Portfolio", "Price Alerts", "Valuation Reports"] },
              { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { heading: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
            ].map((c) => (
              <div key={c.heading}>
                <div className="text-[10px] font-['DM_Mono'] uppercase tracking-widest text-[#7A7567] mb-4">{c.heading}</div>
                <ul className="space-y-2">
                  {c.links.map((l) => (
                    <li key={l}><a href="#" className="text-xs font-['Inter'] text-[#7A7567] hover:text-[#F0EDE6] transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t flex items-center justify-between" style={{ borderColor: `${GOLD}10` }}>
            <div className="text-[10px] font-['DM_Mono'] text-[#7A7567]">© 2026 ChronoValue Inc. All rights reserved.</div>
            <div className="text-[10px] font-['DM_Mono'] text-[#7A7567]">Built for collectors. Trusted by institutions.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen" style={{ fontFamily: "Inter, sans-serif" }}>
      <Nav />
      <MobileHero />
      <DesktopHero />
      <Stats />
      <MobileFeatures />
      <DesktopFeatures />
      <Markets />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
}
