import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Search,
  Bot,
  Wrench,
  MessageCircle,
  Star,
  ChevronDown,
  ExternalLink,
  Rocket,
  Sparkles,
  Menu,
  X,
  Compass,
  PenTool,
  LayoutGrid,
  Hammer,
  ShieldCheck,
  LifeBuoy,
  ArrowUp,
  Building2,
  Home,
  GraduationCap,
  Heart,
  Utensils,
  Globe,
  ShoppingCart,
  Cpu,
  Target,
  Zap,
  Shield,
  TrendingUp,
  Award,
  Check,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Landmark,
  Bed,
  Briefcase,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";
import joatkenya from "@/assets/joatkenya.png";
import estateedit from "@/assets/estateedit.png";
import schoolmate from "@/assets/schoolmate.png";
import nyamnscram from "@/assets/nyamnscram.png";
import amares from "@/assets/amares.png";

// ─── Route ────────────────────────────────────────────────────────────────────

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Joat Kenya Craft Smith — Premium Web Design Agency | Websites That Grow Businesses",
      },
      {
        name: "description",
        content:
          "Joat Kenya Craft Smith is a premium web design agency building high-performance websites for businesses across every industry — corporate, real estate, healthcare, e-commerce, AI-powered, and more.",
      },
      {
        name: "keywords",
        content:
          "web design agency, website development, corporate website, e-commerce website, AI website, SEO agency, real estate website, hospital website, school website, restaurant website",
      },
      {
        property: "og:title",
        content: "Joat Kenya Craft Smith — We Build Websites That Grow Businesses",
      },
      {
        property: "og:description",
        content:
          "Premium websites, AI-powered solutions, and digital experiences that convert visitors into customers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: AgencyWebsite,
});

// ─── Animation Helpers ────────────────────────────────────────────────────────

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium tracking-wider uppercase text-white/70">
        <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-white/60">{subtitle}</p>
      )}
    </motion.div>
  );
}

function useCountUp(target: number, inView: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, duration]);
  return value;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 transition-all ${
            scrolled ? "glass shadow-[0_10px_40px_-20px_rgba(37,99,235,0.6)]" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white font-bold text-lg shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]">
              J
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Joat Kenya<span className="text-white/40"> Craft Smith</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full gradient-brand px-4 py-2 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] hover:opacity-95 transition"
            >
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            className="md:hidden grid h-10 w-10 place-items-center rounded-xl glass"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-2 glass rounded-2xl p-4"
            >
              <div className="flex flex-col gap-2">
                {NAV.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5"
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-4 py-2 text-sm font-medium"
                >
                  Get Free Quote <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// ─── Hero Browser Mockup ──────────────────────────────────────────────────────

function HeroBrowserMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative hidden lg:block"
    >
      {/* Glow */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#2563EB]/25 to-[#7C3AED]/25 blur-3xl" />

      {/* Browser window */}
      <div className="relative glass gradient-border rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(37,99,235,0.35)]">
        {/* Chrome bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.03]">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <div className="ml-2 flex-1 rounded-full bg-white/5 px-3 py-1 text-[11px] text-white/30">
            joatkenya.com/client-project
          </div>
        </div>

        {/* Fake website content */}
        <div className="bg-[#080C14]">
          {/* Fake nav */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.04]">
            <div className="h-3 w-16 rounded-full bg-white/25" />
            <div className="flex gap-3">
              {[40, 30, 36, 28].map((w, i) => (
                <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: w }} />
              ))}
            </div>
            <div className="h-6 w-20 rounded-full gradient-brand opacity-90" />
          </div>

          {/* Hero area */}
          <div className="px-5 pt-5 pb-3">
            <div className="h-2.5 w-3/4 rounded-full bg-gradient-to-r from-white/30 to-white/10 mb-2" />
            <div className="h-2.5 w-1/2 rounded-full bg-gradient-to-r from-white/20 to-white/5 mb-1" />
            <div className="h-2 w-2/3 rounded-full bg-white/8 mb-4" />
            <div className="flex gap-2 mb-5">
              <div className="h-7 w-24 rounded-full gradient-brand" />
              <div className="h-7 w-24 rounded-full bg-white/10" />
            </div>
            {/* Mini portfolio thumbnails */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                "from-[#2563EB]/50 to-[#7C3AED]/50",
                "from-[#7C3AED]/50 to-[#06B6D4]/50",
                "from-[#06B6D4]/50 to-[#2563EB]/50",
                "from-[#2563EB]/50 to-[#06B6D4]/50",
              ].map((c, i) => (
                <div key={i} className={`rounded-xl bg-gradient-to-br ${c} aspect-video`} />
              ))}
            </div>
          </div>

          {/* Service cards */}
          <div className="px-5 pb-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                "from-[#2563EB] to-[#7C3AED]",
                "from-[#7C3AED] to-[#06B6D4]",
                "from-[#06B6D4] to-[#2563EB]",
              ].map((color, i) => (
                <div key={i} className="glass rounded-xl p-3">
                  <div className={`h-6 w-6 rounded-lg bg-gradient-to-br ${color} mb-2`} />
                  <div className="h-1.5 w-14 rounded-full bg-white/20 mb-1.5" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded-full bg-white/10" />
                    <div className="h-1.5 w-4/5 rounded-full bg-white/8" />
                    <div className="h-1.5 w-3/5 rounded-full bg-white/6" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating metric badges */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-5 -right-6 glass gradient-border rounded-2xl px-3.5 py-2.5 shadow-[0_10px_40px_-10px_rgba(124,58,237,0.5)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-xl gradient-brand">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-xs font-semibold">+65% Traffic</div>
            <div className="text-[10px] text-white/50">After launch</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute -bottom-5 -left-6 glass gradient-border rounded-2xl px-3.5 py-2.5 shadow-[0_10px_40px_-10px_rgba(37,99,235,0.5)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-500/20 border border-emerald-500/30">
            <Zap className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs font-semibold">98 / 100</div>
            <div className="text-[10px] text-white/50">Lighthouse Score</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [-3, 6, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-1/2 -right-8 glass gradient-border rounded-2xl px-3.5 py-2.5 shadow-[0_10px_40px_-10px_rgba(6,182,212,0.4)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-[#06B6D4]/20 border border-[#06B6D4]/30">
            <Check className="h-4 w-4 text-[#06B6D4]" />
          </div>
          <div>
            <div className="text-xs font-semibold">Mobile Ready</div>
            <div className="text-[10px] text-white/50">All devices</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [statsVisible, setStatsVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setStatsVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  const s1 = useCountUp(200, statsVisible);
  const s2 = useCountUp(150, statsVisible);
  const s3 = useCountUp(8, statsVisible);
  const s4 = useCountUp(15, statsVisible);

  const stats = [
    [s1, "+", "Websites Built"],
    [s2, "+", "Happy Clients"],
    [s3, "+", "Years Experience"],
    [s4, "+", "Industries Served"],
  ] as const;

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32"
    >
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0B0F19]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Two-column on large screens */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Now Accepting New Projects · 2026
            </span>

            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              <span className="gradient-text">We Build Websites</span>
              <br />
              <span className="text-white">That Grow </span>
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-brand)" }}
              >
                Businesses
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-white/60 sm:text-xl mx-auto lg:mx-0">
              We create modern websites, AI-powered solutions, and digital
              experiences that help businesses across every industry grow online.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.02] transition-transform"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Get Free Quote
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Animated stats */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {stats.map(([v, s, l]) => (
                <div key={l} className="glass gradient-border rounded-2xl px-3 py-3.5 text-center">
                  <div className="font-display text-2xl font-semibold gradient-text">
                    {v}
                    {s}
                  </div>
                  <div className="mt-0.5 text-[11px] uppercase tracking-widest text-white/45">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: browser mockup */}
          <HeroBrowserMockup />
        </div>
      </div>
    </section>
  );
}

// ─── Client Logos Strip ───────────────────────────────────────────────────────

const CLIENTS = [
  "Joat Kenya", "The Estate Edit", "School Mate", "Nyam & Scram", "Amares Big Planet",
];

function ClientLogos() {
  return (
    <section className="relative py-10 overflow-hidden border-y border-white/5">
      <p className="mb-6 text-center text-xs uppercase tracking-widest text-white/30">
        Clients we've built for
      </p>
      <div className="overflow-hidden">
        <div className="animate-marquee flex gap-12 whitespace-nowrap">
          {[...CLIENTS, ...CLIENTS].map((name, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-white/35 hover:text-white/65 transition shrink-0"
            >
              <span className="h-1 w-1 rounded-full bg-[#7C3AED]" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-2 items-center lg:gap-20">
          {/* Left: text */}
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-widest text-[#06B6D4]">
              About Us
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              A team obsessed with{" "}
              <span className="gradient-text">digital excellence</span>
            </h2>
            <p className="mt-6 text-white/60 text-lg leading-relaxed">
              Joat Kenya Craft Smith is a full-service web design agency helping businesses
              across every industry build a powerful online presence. We combine
              strategic thinking, premium design, and modern technology to create
              websites that don't just look great — they generate real results.
            </p>
            <p className="mt-4 text-white/60 leading-relaxed">
              From solo entrepreneurs to large corporations, we've helped 150+
              clients transform their digital presence and grow their revenue
              through world-class websites, SEO, and AI-powered solutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "SEO Built-In",
                "Mobile First",
                "AI Ready",
                "Results Driven",
              ].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-medium"
                >
                  <Check className="h-3.5 w-3.5 text-[#7C3AED]" />
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold shadow-[0_10px_40px_-10px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-transform"
              >
                See Our Work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:bg-white/10 transition"
              >
                Get Free Quote <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: live client portfolio proof */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Joat Kenya", industry: "Agency", img: joatkenya, url: "https://joatkenya.com/" },
              { title: "School Mate", industry: "Education", img: schoolmate, url: "https://schoolmate.co.ke/" },
              { title: "Nyam & Scram", industry: "Restaurant", img: nyamnscram, url: "https://nyamnscram.com/" },
              { title: "The Estate Edit", industry: "Real Estate", img: estateedit, url: "https://estateedit.org/" },
            ].map((p) => (
              <motion.a
                key={p.title}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                {...fadeUp}
                whileHover={{ y: -4 }}
                className="group relative glass gradient-border rounded-2xl overflow-hidden"
              >
                <img
                  src={p.img}
                  alt={`${p.title} website`}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold leading-tight">{p.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-white/50 group-hover:text-white transition shrink-0" />
                  </div>
                  <span className="text-xs text-white/50">{p.industry}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

const WEBSITE_TYPES = [
  { icon: Building2, title: "Business Websites", desc: "Professional online presence for SMEs and local businesses.", color: "from-[#2563EB] to-[#7C3AED]" },
  { icon: Briefcase, title: "Corporate Websites", desc: "Enterprise-grade sites with advanced content and integrations.", color: "from-[#7C3AED] to-[#06B6D4]" },
  { icon: Home, title: "Real Estate Websites", desc: "Property listings, virtual tours, and lead capture systems.", color: "from-[#06B6D4] to-[#2563EB]" },
  { icon: GraduationCap, title: "School Websites", desc: "Modern educational portals for schools, colleges, and academies.", color: "from-[#2563EB] to-[#06B6D4]" },
  { icon: Heart, title: "Hospital Websites", desc: "Healthcare portals with appointment booking and patient info.", color: "from-[#7C3AED] to-[#2563EB]" },
  { icon: Globe, title: "NGO Websites", desc: "Impact-driven sites that inspire donations and community action.", color: "from-[#06B6D4] to-[#7C3AED]" },
  { icon: Utensils, title: "Restaurant Websites", desc: "Menus, reservations, and online food ordering platforms.", color: "from-[#2563EB] to-[#7C3AED]" },
  { icon: Bed, title: "Hotel Websites", desc: "Booking engines, room galleries, and guest experience portals.", color: "from-[#7C3AED] to-[#06B6D4]" },
  { icon: Landmark, title: "Church Websites", desc: "Faith community sites with sermon streaming and event calendars.", color: "from-[#06B6D4] to-[#2563EB]" },
  { icon: Code2, title: "Portfolio Websites", desc: "Stunning portfolios for creatives, freelancers, and agencies.", color: "from-[#2563EB] to-[#06B6D4]" },
  { icon: Target, title: "Landing Pages", desc: "High-converting pages engineered around one clear goal.", color: "from-[#7C3AED] to-[#2563EB]" },
  { icon: ShoppingCart, title: "E-commerce Stores", desc: "Full-featured online stores with payments and inventory.", color: "from-[#06B6D4] to-[#7C3AED]" },
  { icon: Cpu, title: "AI-Powered Websites", desc: "Sites with built-in AI chat, search, and smart automation.", color: "from-[#2563EB] to-[#7C3AED]" },
  { icon: Hammer, title: "Custom Web Apps", desc: "Tailored web applications built for unique business workflows.", color: "from-[#7C3AED] to-[#06B6D4]" },
];

const ADD_ON_SERVICES = [
  { icon: Search, title: "SEO Optimization", desc: "Rank higher and get found by the right customers every day." },
  { icon: PenTool, title: "Website Redesign", desc: "Transform your outdated site into a high-performing asset." },
  { icon: Wrench, title: "Website Maintenance", desc: "Monthly plans to keep your site fast, secure, and updated." },
  { icon: Bot, title: "AI Chatbots", desc: "24/7 automated customer support and lead capture powered by AI." },
  { icon: MessageCircle, title: "WhatsApp Integration", desc: "Connect your website to WhatsApp for instant lead capture." },
  { icon: Rocket, title: "Hosting", desc: "Fast, reliable, secure hosting with 99.9% uptime guarantee." },
  { icon: Zap, title: "Performance Optimization", desc: "Achieve Lighthouse 95+ scores and Core Web Vitals excellence." },
];

function Services() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? WEBSITE_TYPES : WEBSITE_TYPES.slice(0, 8);

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="What We Build"
          title="Websites for every industry"
          subtitle="From corporate portals to AI-powered platforms — we design and build websites that perform, convert, and impress."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 8) * 0.07 }}
              whileHover={{ y: -6 }}
              className="group relative glass gradient-border rounded-3xl p-6 overflow-hidden"
            >
              <div
                className={`absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${s.color} opacity-15 blur-3xl transition group-hover:opacity-30`}
              />
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} shadow-[0_8px_24px_-8px_rgba(124,58,237,0.6)]`}
              >
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/55 leading-relaxed">{s.desc}</p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1 text-xs text-[#7C3AED] hover:text-white transition"
              >
                Build Similar <ArrowRight className="h-3 w-3" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition"
          >
            {showAll ? (
              <>Show Fewer <ChevronDown className="h-4 w-4 rotate-180" /></>
            ) : (
              <>See All 14 Website Types <ChevronDown className="h-4 w-4" /></>
            )}
          </button>
        </div>

        <div className="mt-20">
          <h3 className="mb-8 text-center font-display text-2xl font-semibold gradient-text">
            Additional Services
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADD_ON_SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex gap-4 glass rounded-2xl p-4 hover:bg-white/5 transition"
              >
                <div className="shrink-0 grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                  <s.icon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-sm">{s.title}</div>
                  <div className="mt-1 text-xs text-white/50 leading-relaxed">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp} className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold text-white shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.02] transition-transform"
          >
            Get a Free Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────

type Industry =
  | "All" | "Real Estate" | "Education" | "Healthcare"
  | "Restaurant" | "E-Commerce" | "Technology" | "Agency";

const PROJECTS: {
  title: string;
  industry: Exclude<Industry, "All">;
  desc: string;
  img: string;
  tech: string[];
  features: string[];
  type: "live" | "demo";
  liveUrl?: string;
}[] = [
  { title: "Joat Kenya", industry: "Agency", desc: "Full agency website built for Joat Kenya showcasing services, portfolio, and client engagement.", img: joatkenya, tech: ["React", "Tailwind", "TypeScript"], features: ["Agency Showcase", "Services Section", "Contact & CTA"], type: "live", liveUrl: "https://joatkenya.com/" },
  { title: "The Estate Edit", industry: "Real Estate", desc: "Luxury estate sales and transition firm website for Kenya & East Africa, covering valuation, marketing, sale, and logistics.", img: estateedit, tech: ["React", "Tailwind", "TypeScript"], features: ["Luxury Listings", "Asset Review", "Commercial Liquidations"], type: "live", liveUrl: "https://estateedit.org/" },
  { title: "School Mate", industry: "Education", desc: "CBC mathematics e-learning platform for Kenyan students (Grades 7–9), with animated lessons and KJSEA-ready practice questions.", img: schoolmate, tech: ["React", "Tailwind", "M-Pesa"], features: ["Animated Lessons", "CBC Curriculum", "Pay with M-Pesa"], type: "live", liveUrl: "https://schoolmate.co.ke/" },
  { title: "Nyam & Scram", industry: "Restaurant", desc: "Full-stack food ordering platform for an authentic Jamaican eatery — menu management, order tracking, catering bookings, and Telegram kitchen alerts.", img: nyamnscram, tech: ["Node.js", "PostgreSQL", "Tailwind"], features: ["Online Ordering", "Admin Dashboard", "Telegram Alerts"], type: "live", liveUrl: "https://nyamnscram.com/" },
  { title: "Amares Big Planet", industry: "Education", desc: "Fun and engaging kids content website packed with stories, activities, and educational entertainment for children.", img: amares, tech: ["TypeScript", "Vite", "Tailwind"], features: ["Kids Content", "Interactive Activities", "Educational Fun"], type: "live", liveUrl: "https://amaresbigplanet.com/" },
  { title: "Horizon Properties", industry: "Real Estate", desc: "Property listing platform with virtual tours, map search, and automated lead capture.", img: p2, tech: ["React", "Google Maps", "Strapi CMS"], features: ["Property Search", "Virtual Tours", "Lead Automation"], type: "demo" },
  { title: "Bright Academy", industry: "Education", desc: "School portal with e-learning modules, parent dashboard, and event calendar.", img: p3, tech: ["Next.js", "LMS", "Tailwind"], features: ["E-Learning", "Parent Portal", "Event Calendar"], type: "demo" },
  { title: "MedCare Clinic", industry: "Healthcare", desc: "Healthcare website with online booking, doctor profiles, and patient portal.", img: p4, tech: ["React", "Booking API", "Node.js"], features: ["Appointment Booking", "Doctor Profiles", "Patient Portal"], type: "demo" },
  { title: "La Bella Cucina", industry: "Restaurant", desc: "Restaurant website with online menu, table reservations, and food ordering.", img: p5, tech: ["React", "Stripe", "Tailwind"], features: ["Online Menu", "Reservations", "Food Ordering"], type: "demo" },
  { title: "StyleHaven", industry: "E-Commerce", desc: "Fashion e-commerce store with 500+ SKUs, Stripe checkout, and loyalty program.", img: p3, tech: ["Next.js", "Shopify", "TypeScript"], features: ["500+ Products", "Stripe Checkout", "Loyalty Program"], type: "demo" },
  { title: "TechVentures", industry: "Technology", desc: "SaaS platform website with interactive demos, pricing table, and AI onboarding.", img: p4, tech: ["React", "Framer Motion", "OpenAI"], features: ["Interactive Demo", "Pricing Table", "AI Onboarding"], type: "demo" },
];

const INDUSTRIES: Industry[] = [
  "All", "Real Estate", "Education", "Healthcare",
  "Restaurant", "E-Commerce", "Technology", "Agency",
];

function Portfolio() {
  const [active, setActive] = useState<Industry>("All");
  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.industry === active);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our Work"
          title="Built for every industry"
          subtitle="Explore our portfolio across different sectors. Every project is custom-designed to convert and impress."
        />

        {/* Horizontally scrollable filter row — no wrap on mobile */}
        <div className="mt-10 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 pb-2 sm:flex-wrap sm:justify-center min-w-max sm:min-w-0">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setActive(ind)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                  active === ind
                    ? "gradient-brand text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]"
                    : "glass text-white/70 hover:text-white"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="group relative glass gradient-border overflow-hidden rounded-3xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full glass px-3 py-1 text-[11px] uppercase tracking-widest">
                    {p.industry}
                  </span>
                  <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${p.type === "live" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-white/10 text-white/50 border border-white/10"}`}>
                    {p.type === "live" ? "● Live" : "Concept"}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{p.desc}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.features.map((f) => (
                      <span
                        key={f}
                        className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-white/60"
                      >
                        <Check className="h-3 w-3 text-[#7C3AED]" />
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-2">
                    <a
                      href="#contact"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full gradient-brand px-4 py-2 text-xs font-semibold"
                    >
                      Build Similar <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-xs font-semibold hover:bg-white/10"
                      >
                        Live Site <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div {...fadeUp} className="mt-16 text-center">
          <p className="text-white/50 text-sm mb-4">
            Don't see your industry? We build websites for every niche.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.02] transition-transform"
          >
            Discuss Your Project <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/15 via-[#7C3AED]/20 to-[#06B6D4]/15" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div {...fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium tracking-wider uppercase text-white/70 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
            Free Consultation
          </span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Your next customer is{" "}
            <span className="gradient-text">searching for you right now.</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            Join 150+ businesses that trust Joat Kenya Craft Smith to grow their online
            presence. Tell us your idea — we'll respond with a detailed proposal within
            24 hours.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.02] transition-transform"
            >
              Get Free Quote <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-8 py-3.5 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/30 transition"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────

const WHY_US = [
  { icon: Zap, title: "Lightning Fast", desc: "Every site ships with 95+ Lighthouse scores and Core Web Vitals optimized for speed." },
  { icon: Search, title: "SEO Ready", desc: "Technical SEO, semantic markup, sitemaps, and schema markup built in from day one." },
  { icon: Shield, title: "Fully Responsive", desc: "Pixel-perfect on every screen — desktop, tablet, and mobile, every time." },
  { icon: ShieldCheck, title: "Secure & Safe", desc: "SSL, security headers, firewalls, and proactive vulnerability monitoring included." },
  { icon: Award, title: "Premium Design", desc: "World-class UI/UX that reflects your brand and instantly impresses your visitors." },
  { icon: TrendingUp, title: "Built to Scale", desc: "Architecture designed to grow with your business — from launch to enterprise." },
  { icon: Cpu, title: "AI Ready", desc: "Optional AI chatbots, smart search, and automation integrations available." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality at fair prices. Fixed quotes, no hidden fees, no surprises." },
  { icon: LifeBuoy, title: "Reliable Support", desc: "Dedicated post-launch support team ready for questions, updates, and emergencies." },
];

function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built to a different standard"
          subtitle="We don't just build websites — we build digital assets that work for your business 24/7."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="group glass gradient-border rounded-3xl p-6 flex gap-4"
            >
              <div className="shrink-0 grid h-12 w-12 place-items-center rounded-2xl gradient-brand shadow-[0_8px_24px_-8px_rgba(124,58,237,0.7)]">
                <item.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

const USD_TO_KES = 130; // update this one number to refresh all KES prices

const PLANS = [
  {
    name: "Starter",
    price: "$800",
    usdAmount: 800,
    note: "starting from",
    desc: "Perfect for small businesses, startups, and personal brands.",
    highlight: false,
    color: "from-[#2563EB] to-[#7C3AED]",
    features: [
      "Up to 5 pages",
      "Mobile-responsive design",
      "SEO optimization",
      "Contact form",
      "Google Analytics setup",
      "SSL certificate",
      "1 month post-launch support",
    ],
  },
  {
    name: "Professional",
    price: "$2,500",
    usdAmount: 2500,
    note: "starting from",
    desc: "For growing businesses that need more power and features.",
    highlight: true,
    color: "from-[#7C3AED] to-[#06B6D4]",
    features: [
      "Up to 15 pages",
      "CMS / admin panel",
      "E-commerce ready",
      "AI chatbot integration",
      "Advanced SEO & schema",
      "WhatsApp integration",
      "Performance optimization",
      "3 months post-launch support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    usdAmount: null,
    note: "tailored to your needs",
    desc: "For large organizations with complex, custom requirements.",
    highlight: false,
    color: "from-[#06B6D4] to-[#2563EB]",
    features: [
      "Unlimited pages",
      "Custom web application",
      "AI-powered features",
      "API & third-party integrations",
      "Multi-language support",
      "Dedicated project manager",
      "Priority 24/7 support",
      "Ongoing retainer option",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Pricing"
          title="Transparent pricing, no surprises"
          subtitle="Choose a plan that fits your project. Every plan includes our quality guarantee and post-launch support."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass gradient-border rounded-3xl p-7 flex flex-col ${
                plan.highlight
                  ? "ring-2 ring-[#7C3AED]/50 shadow-[0_30px_80px_-20px_rgba(124,58,237,0.45)]"
                  : ""
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full gradient-brand px-4 py-1.5 text-xs font-semibold shadow-[0_10px_30px_-10px_rgba(124,58,237,0.8)]">
                    <Star className="h-3 w-3 fill-white" />
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.color} mb-5 shadow-[0_8px_24px_-8px_rgba(124,58,237,0.6)]`}
              >
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <div className="font-display text-xl font-semibold">{plan.name}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold gradient-text">
                  {plan.price}
                </span>
                <span className="text-sm text-white/40">{plan.note}</span>
              </div>
              {plan.usdAmount && (
                <p className="mt-1 text-xs text-white/40">
                  ≈ KES {(plan.usdAmount * USD_TO_KES).toLocaleString()}
                </p>
              )}
              <p className="mt-3 text-sm text-white/55 leading-relaxed">{plan.desc}</p>

              <ul className="mt-6 space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                    <Check className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.02] ${
                  plan.highlight
                    ? "gradient-brand text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]"
                    : "glass hover:bg-white/10 text-white"
                }`}
              >
                {plan.price === "Custom" ? "Contact Us" : "Get Started"}
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/40">
          All prices are starting rates. Final cost depends on your scope and requirements.{" "}
          <a href="#contact" className="text-[#7C3AED] hover:text-white transition">
            Get a free custom quote →
          </a>
        </p>
        <p className="mt-2 text-center text-xs text-white/40">
          Prices in USD. KES and M-Pesa payments accepted.
        </p>
      </div>
    </section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────

const PROCESS = [
  { icon: Compass, title: "Discovery", desc: "We learn your goals, audience, and business context through a detailed project brief." },
  { icon: LayoutGrid, title: "Planning", desc: "Scope, sitemap, timeline, and success metrics defined and agreed upon before work begins." },
  { icon: PenTool, title: "UI/UX Design", desc: "Wireframes and premium visual design tailored to your brand and target audience." },
  { icon: Hammer, title: "Development", desc: "Fast, accessible, SEO-ready implementation using modern, battle-tested technologies." },
  { icon: ShieldCheck, title: "Testing", desc: "Thorough QA across real devices, performance audits, and accessibility reviews." },
  { icon: Rocket, title: "Launch", desc: "Go-live with analytics, monitoring, and performance tracking fully configured." },
  { icon: LifeBuoy, title: "Support", desc: "Ongoing maintenance, SEO growth, content updates, and priority support." },
];

function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our Process"
          title="From idea to launch, done right"
          subtitle="A proven 7-step process that consistently delivers projects on time, on budget, and beyond expectations."
        />
        <div className="relative mt-16">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#2563EB]/60 via-[#7C3AED]/60 to-transparent md:-translate-x-1/2" />
          <ol className="space-y-8">
            {PROCESS.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-10 md:items-center"
              >
                <div
                  className={`${
                    i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"
                  }`}
                >
                  <div className="glass gradient-border rounded-2xl p-6">
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      Step 0{i + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-white/60">{step.desc}</p>
                  </div>
                </div>
                <span className="absolute left-0 md:left-1/2 top-6 grid h-9 w-9 md:-translate-x-1/2 place-items-center rounded-full gradient-brand shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]">
                  <step.icon className="h-4 w-4 text-white" />
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

const FAQS = [
  { q: "How long does it take to build a website?", a: "A typical business website takes 2–4 weeks. E-commerce stores range from 4–6 weeks, and custom web applications from 6–12 weeks. We always provide a clear timeline before starting." },
  { q: "How much does a website cost?", a: "Business websites start from $800, e-commerce from $2,500, and custom apps from $5,000. We provide a free, detailed quote after reviewing your brief — no surprises, no hidden fees." },
  { q: "Do you handle SEO from day one?", a: "Yes. Every project ships with technical SEO, semantic HTML, XML sitemap, Open Graph tags, schema markup, and Core Web Vitals optimized for 95+ Lighthouse scores." },
  { q: "Can you redesign my existing website?", a: "Absolutely. We specialize in website redesigns. We analyze what's not working, propose targeted improvements, and rebuild it into a high-performing asset — without losing your existing SEO equity." },
  { q: "Can you add AI features to my website?", a: "Yes. We integrate AI chatbots, smart on-site search, WhatsApp automations, and AI-powered lead capture forms into both new and existing websites." },
  { q: "Do you offer ongoing maintenance?", a: "Yes. Our monthly plans cover security monitoring, updates, hosting, daily backups, performance optimization, and priority support — so your site stays fast, secure, and current." },
  { q: "What industries do you work with?", a: "We build for every industry — corporate, real estate, healthcare, education, restaurants, hotels, churches, NGOs, law firms, construction, finance, beauty, e-commerce, technology, and more." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="FAQ"
          title="Common questions answered"
          subtitle="Everything you need to know before starting your project."
        />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-white/60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-white/60 text-sm leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <p className="text-white/50 text-sm mb-4">Have a question we didn't answer?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold"
          >
            Ask Us Directly <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

const INDUSTRY_LIST = [
  "Corporate / Business", "Real Estate", "Healthcare / Medical",
  "Education / School", "Restaurant / Food", "Hotel / Hospitality",
  "Church / Religious", "NGO / Non-profit", "E-commerce / Retail",
  "Technology / SaaS", "Finance / Banking", "Beauty / Wellness",
  "Construction", "Law Firm", "Travel / Tourism", "Other",
];
const BUDGET_OPTIONS = ["Under $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "$15,000+", "Custom / Let's Discuss"];
const TIMELINE_OPTIONS = ["ASAP", "Within 1 month", "1–3 months", "3–6 months", "Flexible"];

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setEmailError(false);
    setSendFailed(false);

    const data = new FormData(e.currentTarget);
    const fields = Object.fromEntries(data.entries()) as Record<string, string>;

    // Send email via Web3Forms
    let emailSent = true;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "80bea2f8-16a3-4c0a-97ff-e2f3aecca7b2",
          subject: `New Project Brief from ${fields.name}`,
          from_name: "Joat Kenya Craft Smith",
          ...fields,
        }),
      });
      if (!res.ok) { emailSent = false; setEmailError(true); }
    } catch (_) {
      emailSent = false;
      setEmailError(true);
    }

    // Open WhatsApp with a pre-filled summary
    const msg = [
      `Hi, I'd like to discuss a project!`,
      `*Name:* ${fields.name}`,
      fields.company ? `*Company:* ${fields.company}` : null,
      `*Email:* ${fields.email}`,
      fields.phone ? `*Phone:* ${fields.phone}` : null,
      fields.industry ? `*Industry:* ${fields.industry}` : null,
      fields.budget ? `*Budget:* ${fields.budget}` : null,
      fields.timeline ? `*Timeline:* ${fields.timeline}` : null,
      fields.message ? `*Project:* ${fields.message}` : null,
    ].filter(Boolean).join("\n");

    const waPopup = window.open(
      `https://api.whatsapp.com/send?phone=254748176338&text=${encodeURIComponent(msg)}`,
      "_blank",
    );
    const waBlocked = waPopup === null;

    setLoading(false);

    if (waBlocked && !emailSent) {
      // Both channels failed — show a real error with direct contacts
      setSendFailed(true);
    } else {
      setSent(true);
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's build something remarkable"
          subtitle="Tell us about your project. We respond within 24 hours with a detailed plan and free quote."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-5 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.7)] hover:scale-[1.01] transition"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <div className="font-semibold">Chat on WhatsApp</div>
                <div className="text-sm text-white/80">
                  Fastest way to reach us — we reply instantly
                </div>
              </div>
              <ArrowUpRight className="ml-auto h-5 w-5 shrink-0" />
            </a>

            {[
              { icon: Mail, label: "joatkenya120@gmail.com", href: "mailto:joatkenya120@gmail.com" },
              { icon: Phone, label: "+254 142 378 150", href: "tel:+254142378150" },
              { icon: MapPin, label: "Nairobi, Kenya · Remote-first", href: null },
            ].map((c) =>
              c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 glass rounded-2xl p-4 hover:bg-white/10 transition"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm text-white/80">{c.label}</span>
                </a>
              ) : (
                <div
                  key={c.label}
                  className="flex items-center gap-4 glass rounded-2xl p-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm text-white/80">{c.label}</span>
                </div>
              )
            )}

            <div className="glass rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-white/40 mb-3">
                What happens next?
              </div>
              {[
                "We review your project details",
                "Free strategy call within 24h",
                "Detailed proposal & timeline",
                "Project kickoff on your approval",
              ].map((step, i) => (
                <div key={step} className="flex items-center gap-3 py-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full gradient-brand text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-white/70">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form / Success */}
          <div className="lg:col-span-3 glass gradient-border rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              {sendFailed ? (
                <motion.div
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-20 px-8 text-center h-full"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-red-500/20 border border-red-500/30 mb-6"
                  >
                    <AlertTriangle className="h-10 w-10 text-red-400" strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold">Message Not Sent</h3>
                  <p className="mt-3 text-white/60 max-w-sm">
                    WhatsApp was blocked by your browser and the email backup also failed.
                    Please reach us directly:
                  </p>
                  <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
                    <a
                      href="mailto:joatkenya120@gmail.com"
                      className="inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:bg-white/10 transition"
                    >
                      <Mail className="h-4 w-4" />
                      joatkenya120@gmail.com
                    </a>
                    <a
                      href="https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-6 py-3 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/30 transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open WhatsApp directly
                    </a>
                  </div>
                  <button
                    onClick={() => setSendFailed(false)}
                    className="mt-6 text-xs text-white/30 hover:text-white/60 transition"
                  >
                    Try again
                  </button>
                </motion.div>
              ) : sent ? (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-20 px-8 text-center h-full"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                    className="grid h-20 w-20 place-items-center rounded-full gradient-brand shadow-[0_20px_60px_-10px_rgba(124,58,237,0.7)] mb-6"
                  >
                    <Check className="h-10 w-10 text-white" strokeWidth={2.5} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold">Request Received!</h3>
                  <p className="mt-3 text-white/60 max-w-sm">
                    Thank you! We've received your details and will respond
                    with a detailed proposal and free quote within 24 hours.
                  </p>
                  {emailError && (
                    <p className="mt-2 text-xs text-yellow-400/80 max-w-xs">
                      Note: email confirmation may not have been delivered — we have your details via WhatsApp.
                    </p>
                  )}
                  <a
                    href="https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold hover:bg-emerald-400 transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp for a faster reply
                  </a>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-4 text-xs text-white/30 hover:text-white/60 transition"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-8 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ContactField label="Your Name" type="text" name="name" placeholder="" required autoComplete="name" maxLength={100} />
                    <ContactField label="Company / Business" type="text" name="company" placeholder="" autoComplete="organization" maxLength={100} />
                    <ContactField label="Email Address" type="email" name="email" placeholder="" required autoComplete="email" maxLength={254} />
                    <ContactField label="Phone Number" type="tel" name="phone" placeholder="" autoComplete="tel" maxLength={20} />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <SelectField label="Industry" name="industry" options={INDUSTRY_LIST} />
                    <SelectField label="Budget" name="budget" options={BUDGET_OPTIONS} />
                    <SelectField label="Timeline" name="timeline" options={TIMELINE_OPTIONS} />
                  </div>

                  <div>
                    <label htmlFor="message" className="text-xs uppercase tracking-widest text-white/50">
                      About Your Project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      placeholder="Tell us about your project, goals, and any specific features you need…"
                      className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#7C3AED] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.01] transition disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {loading ? "Sending…" : <> Get My Free Quote <ArrowRight className="h-4 w-4" /> </>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactField({
  label,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = (rest.name as string) ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-widest text-white/50">{label}</label>
      <input
        id={id}
        {...rest}
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-white/50">{label}</label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-white/80"
      >
        <option value="" disabled className="bg-[#0B0F19] text-white/40">Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0B0F19]">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand font-bold text-lg">
                J
              </span>
              <span className="font-display text-lg font-semibold">
                Joat Kenya<span className="text-white/40"> Craft Smith</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-white/50 max-w-xs leading-relaxed">
              Premium web design agency building modern websites for businesses worldwide.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: MessageCircle, href: "https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services", label: "WhatsApp" },
                { Icon: Mail, href: "mailto:joatkenya120@gmail.com", label: "Email" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-xl glass hover:bg-white/10 transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Services"
            links={[
              ["Business Websites", "#services"],
              ["Corporate Websites", "#services"],
              ["E-commerce Stores", "#services"],
              ["AI-Powered Websites", "#services"],
              ["SEO Optimization", "#services"],
              ["Website Redesign", "#services"],
            ]}
          />

          <FooterCol
            title="Industries"
            links={[
              ["Corporate & Finance", "#portfolio"],
              ["Real Estate", "#portfolio"],
              ["Healthcare", "#portfolio"],
              ["Education", "#portfolio"],
              ["Restaurants & Hotels", "#portfolio"],
              ["NGOs & Churches", "#portfolio"],
            ]}
          />

          <FooterCol
            title="Company"
            links={[
              ["About Us", "#about"],
              ["Portfolio", "#portfolio"],
              ["Pricing", "#pricing"],
              ["Our Process", "#process"],
              ["FAQ", "#faq"],
              ["Contact Us", "#contact"],
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Joat Kenya Craft Smith. All rights reserved.</span>
          <span>Crafted with care · Built for performance · Designed to convert</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-white/50">{title}</div>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map(([l, h]) => (
          <li key={l}>
            <a href={h} className="text-white/60 hover:text-white transition">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── WhatsApp Chat Widget ──────────────────────────────────────────────────────

const WA_URL =
  "https://api.whatsapp.com/send?phone=254748176338&text=Hi%2C%20I%27m%20interested%20in%20your%20web%20design%20services";

const CHAT_FAQS = [
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "We design and build business websites, e-commerce stores, landing pages, booking systems, and portfolio sites — plus add-ons like SEO, WhatsApp integration, and AI chatbots. Whatever your industry, we've got you covered.",
  },
  {
    id: "cost",
    question: "How much does a website cost?",
    answer:
      "Projects start from KES 15,000 for a simple landing page and go up to KES 150,000+ for full e-commerce stores with custom features. We offer flexible payment plans and will send you a free detailed quote after a short chat.",
  },
  {
    id: "timeline",
    question: "How long does a project take?",
    answer:
      "Most websites are ready in 1–3 weeks. Complex platforms with custom integrations can take 4–8 weeks. We always share a clear timeline and milestones before we start so there are no surprises.",
  },
  {
    id: "start",
    question: "How do I get started?",
    answer:
      "Easy — tap the WhatsApp button below or fill out the contact form on this page. We'll reply within minutes to learn about your project and send you a free quote.",
  },
] as const;

type FaqId = (typeof CHAT_FAQS)[number]["id"];

function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<FaqId | null>(null);

  const activeFaq = CHAT_FAQS.find((f) => f.id === activeId) ?? null;

  function handleClose() {
    setOpen(false);
    setActiveId(null);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-72 rounded-2xl overflow-hidden shadow-2xl"
            role="dialog"
            aria-label="Chat with Joat Kenya"
          >
            {/* Header */}
            <div className="bg-emerald-500 px-4 py-3 flex items-center gap-3">
              {activeFaq && (
                <button
                  onClick={() => setActiveId(null)}
                  className="text-white/70 hover:text-white transition-colors shrink-0"
                  aria-label="Back to questions"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div className="relative shrink-0">
                <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center text-white font-bold text-lg">
                  J
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-300 border-2 border-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm">Joat Kenya</p>
                <p className="text-emerald-100 text-xs">Typically replies in minutes</p>
              </div>
              <button
                onClick={handleClose}
                className="text-white/70 hover:text-white transition-colors shrink-0"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="bg-[#ECE5DD] px-4 py-4 flex flex-col gap-3">
              <AnimatePresence mode="wait" initial={false}>
                {!activeFaq ? (
                  /* ── View A: greeting + question buttons ── */
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-3"
                  >
                    {/* Greeting bubble */}
                    <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm max-w-[90%]">
                      <p className="text-gray-800 text-sm leading-relaxed">
                        Hi there! 👋 How can we help you today? Pick a question or chat with us directly.
                      </p>
                    </div>

                    {/* Quick-question buttons */}
                    <div className="flex flex-col gap-2" role="list">
                      {CHAT_FAQS.map((faq) => (
                        <button
                          key={faq.id}
                          role="listitem"
                          onClick={() => setActiveId(faq.id)}
                          className="text-left text-sm text-emerald-700 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 shadow-sm transition-colors leading-snug"
                        >
                          {faq.question}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  /* ── View B: question echo + answer ── */
                  <motion.div
                    key={activeFaq.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-3"
                  >
                    {/* Visitor question (right-aligned) */}
                    <div className="self-end bg-emerald-500 text-white rounded-2xl rounded-tr-none px-4 py-3 shadow-sm max-w-[90%]">
                      <p className="text-sm leading-relaxed">{activeFaq.question}</p>
                    </div>

                    {/* Bot answer (left-aligned) */}
                    <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm max-w-[90%]">
                      <p className="text-gray-800 text-sm leading-relaxed">{activeFaq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* WhatsApp CTA — always visible */}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 transition-colors text-white font-semibold text-sm py-3"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with us on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-emerald-500 shadow-[0_20px_50px_-15px_rgba(16,185,129,0.9)] text-white grid place-items-center"
        aria-label={open ? "Close chat" : "Chat on WhatsApp"}
        aria-expanded={open}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

// ─── Sticky Buttons ───────────────────────────────────────────────────────────

function StickyButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(124,58,237,0.8)] hover:scale-[1.02] transition-transform"
        >
          Get Free Quote <ArrowRight className="h-4 w-4" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── Scroll UI ────────────────────────────────────────────────────────────────

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left gradient-brand"
    />
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-50 grid h-10 w-10 place-items-center rounded-full gradient-brand shadow-[0_20px_50px_-15px_rgba(124,58,237,0.8)]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

function AgencyWebsite() {
  return (
    <div className="relative min-h-dvh bg-[#0B0F19] text-white">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <ClientLogos />
        <About />
        <Services />
        <Portfolio />
        <CTABanner />
        <WhyChooseUs />
        <Pricing />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyButtons />
      <WhatsAppWidget />
      <BackToTop />
    </div>
  );
}
