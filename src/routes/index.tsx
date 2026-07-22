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
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Star,
  ChevronDown,
  ChevronUp,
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
} from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import profile from "@/assets/profile.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nova Ryder — Web Developer, SEO Specialist & AI Solutions" },
      {
        name: "description",
        content:
          "I build modern, fast, SEO-optimized websites and AI-powered solutions that turn visitors into customers.",
      },
    ],
  }),
  component: Portfolio,
});

/* ---------------- helpers ---------------- */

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

/* ---------------- Navigation ---------------- */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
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
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white font-bold shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]">
              N
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Nova<span className="text-white/40">.dev</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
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
              Hire Me <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <button
            className="md:hidden grid h-10 w-10 place-items-center rounded-xl glass"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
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
                  Hire Me <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0B0F19]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects · 2026
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            <span className="gradient-text">I Build Modern Websites</span>
            <br />
            <span className="text-white">That Help Businesses </span>
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-brand)" }}
            >
              Grow
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl">
            I create fast, SEO-optimized websites, AI-powered solutions, and modern
            digital experiences that convert visitors into customers.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.02] transition-transform"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              ["120+", "Websites"],
              ["80+", "Clients"],
              ["6+", "Years"],
              ["200+", "Projects"],
            ].map(([v, l]) => (
              <div
                key={l}
                className="glass gradient-border rounded-2xl px-4 py-4"
              >
                <div className="font-display text-2xl font-semibold text-white">{v}</div>
                <div className="text-xs uppercase tracking-widest text-white/50">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const stats = [
    { label: "Websites Built", value: 120 },
    { label: "Happy Clients", value: 85 },
    { label: "Years Experience", value: 6 },
    { label: "Projects Completed", value: 210 },
  ];
  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-center">
          <motion.div {...fadeUp} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] gradient-brand opacity-30 blur-2xl" />
            <div className="relative glass gradient-border overflow-hidden rounded-[2rem] p-2">
              <img
                src={profile}
                alt="Portrait of Nova Ryder, freelance web developer"
                width={800}
                height={800}
                loading="lazy"
                className="w-full rounded-[1.75rem] object-cover aspect-square"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Shipping since 2019</div>
                  <div className="text-xs text-white/50">Global remote studio</div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-widest text-[#06B6D4]">About Me</span>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              A senior developer for{" "}
              <span className="gradient-text">people who care about details</span>.
            </h2>
            <p className="mt-6 text-white/60 text-lg leading-relaxed">
              I'm a passionate Web Developer, SEO Specialist, and AI Developer who helps
              businesses establish a strong online presence through beautiful websites,
              search engine optimization, and AI automation.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <StatCard key={s.label} label={s.label} value={s.value} inView={inView} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  inView,
}: {
  label: string;
  value: number;
  inView: boolean;
}) {
  const n = useCountUp(value, inView);
  return (
    <div className="glass gradient-border rounded-2xl p-5">
      <div className="font-display text-3xl font-semibold gradient-text">
        {n}
        <span className="text-white/60">+</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-widest text-white/50">{label}</div>
    </div>
  );
}

/* ---------------- Services ---------------- */

const SERVICES = [
  {
    icon: Code2,
    title: "Website Development",
    color: "from-[#2563EB] to-[#7C3AED]",
    items: [
      "Business Websites",
      "Company Websites",
      "Landing Pages",
      "Portfolio Websites",
      "E-commerce Stores",
    ],
  },
  {
    icon: Search,
    title: "SEO Services",
    color: "from-[#7C3AED] to-[#06B6D4]",
    items: [
      "Technical SEO",
      "On-page SEO",
      "Website Speed Optimization",
      "Google Search Console Setup",
      "Analytics Integration",
    ],
  },
  {
    icon: Bot,
    title: "AI Solutions",
    color: "from-[#06B6D4] to-[#2563EB]",
    items: [
      "AI Chatbots",
      "WhatsApp Automation",
      "Business AI Assistants",
      "Workflow Automation",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance",
    color: "from-[#2563EB] to-[#06B6D4]",
    items: [
      "Website Updates",
      "Security",
      "Hosting",
      "Performance Optimization",
    ],
  },
];

function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Services"
          title="Everything you need to grow online"
          subtitle="From pixel-perfect websites to AI-powered automations — a full-stack partner for your digital growth."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative glass gradient-border rounded-3xl p-6 overflow-hidden"
            >
              <div
                className={`absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-3xl transition group-hover:opacity-40`}
              />
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]`}
              >
                <s.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/60">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Portfolio ---------------- */

type Cat = "All" | "Websites" | "SEO" | "AI Projects";
const PROJECTS: {
  title: string;
  desc: string;
  img: string;
  tech: string[];
  cat: Exclude<Cat, "All">;
  demo: string;
  repo: string;
}[] = [
  {
    title: "Nimbus SaaS",
    desc: "High-converting SaaS landing page and dashboard with a full CMS-backed marketing site.",
    img: p1,
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    cat: "Websites",
    demo: "#",
    repo: "#",
  },
  {
    title: "Aurora Store",
    desc: "Boutique e-commerce with headless CMS, Stripe checkout and lightning-fast product pages.",
    img: p2,
    tech: ["React", "Shopify", "TypeScript"],
    cat: "Websites",
    demo: "#",
    repo: "#",
  },
  {
    title: "Copilot Assistant",
    desc: "Custom AI assistant with OpenAI + retrieval, deployed as an embeddable web widget.",
    img: p3,
    tech: ["OpenAI", "Node.js", "Vector DB"],
    cat: "AI Projects",
    demo: "#",
    repo: "#",
  },
  {
    title: "RankLab SEO",
    desc: "Technical SEO overhaul: +180% organic traffic and top-3 rankings on 40 keywords.",
    img: p4,
    tech: ["SEO", "Analytics", "Core Web Vitals"],
    cat: "SEO",
    demo: "#",
    repo: "#",
  },
  {
    title: "Atelier Portfolio",
    desc: "Editorial-grade portfolio for a design studio with motion-driven storytelling.",
    img: p5,
    tech: ["Next.js", "GSAP", "MDX"],
    cat: "Websites",
    demo: "#",
    repo: "#",
  },
  {
    title: "WhatsApp Flow",
    desc: "AI-powered WhatsApp automation handling lead intake, FAQs and CRM sync 24/7.",
    img: p6,
    tech: ["WhatsApp API", "Python", "OpenAI"],
    cat: "AI Projects",
    demo: "#",
    repo: "#",
  },
];

function Portfolio2() {
  const [cat, setCat] = useState<Cat>("All");
  const filtered = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
  const cats: Cat[] = ["All", "Websites", "SEO", "AI Projects"];
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects that shipped and scaled"
          subtitle="A handpicked selection of recent client work across web, SEO and AI."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                cat === c
                  ? "gradient-brand text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]"
                  : "glass text-white/70 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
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
                className="group relative glass gradient-border overflow-hidden rounded-3xl p-3"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full glass px-3 py-1 text-[11px] uppercase tracking-widest">
                    {p.cat}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={p.demo}
                      className="inline-flex items-center gap-1.5 rounded-full gradient-brand px-4 py-2 text-xs font-semibold"
                    >
                      Live Demo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={p.repo}
                      className="inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-xs font-semibold hover:bg-white/10"
                    >
                      GitHub <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

const SKILLS = [
  { name: "HTML", v: 98 },
  { name: "CSS", v: 96 },
  { name: "JavaScript", v: 95 },
  { name: "TypeScript", v: 92 },
  { name: "React", v: 95 },
  { name: "Next.js", v: 93 },
  { name: "Tailwind CSS", v: 96 },
  { name: "Node.js", v: 88 },
  { name: "Python", v: 82 },
  { name: "SEO", v: 94 },
  { name: "Google Analytics", v: 90 },
  { name: "GitHub", v: 92 },
  { name: "Cloudflare", v: 85 },
  { name: "AI Automation", v: 90 },
  { name: "OpenAI APIs", v: 92 },
  { name: "WhatsApp API", v: 86 },
];

function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Skills"
          title="A modern, battle-tested stack"
          subtitle="The tools I reach for daily to design, build and grow digital products."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-2xl px-5 py-4"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{s.name}</span>
                <span className="text-white/50">{s.v}%</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.v}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full rounded-full gradient-brand"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

const PROCESS = [
  { icon: Compass, title: "Discovery", desc: "Understand goals, users and business context." },
  { icon: LayoutGrid, title: "Planning", desc: "Scope, sitemap, timeline and success metrics." },
  { icon: PenTool, title: "UI/UX Design", desc: "Wireframes and premium visual design in Figma." },
  { icon: Hammer, title: "Development", desc: "Fast, accessible, SEO-ready implementation." },
  { icon: ShieldCheck, title: "Testing", desc: "QA on real devices, performance and a11y audits." },
  { icon: Rocket, title: "Launch", desc: "Go-live with analytics and monitoring baked in." },
  { icon: LifeBuoy, title: "Support", desc: "Ongoing improvements, SEO growth and iteration." },
];

function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Process"
          title="How we ship, from idea to launch"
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
                className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-10 md:items-center`}
              >
                <div className={`${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}>
                  <div className="glass gradient-border rounded-2xl p-6">
                    <div className="flex items-center gap-3 md:gap-3 md:justify-start">
                      <span className="text-xs uppercase tracking-widest text-white/40">
                        Step 0{i + 1}
                      </span>
                    </div>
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

/* ---------------- Testimonials ---------------- */

const TESTIMONIALS = [
  {
    name: "Sofia Alvarez",
    role: "CEO, Northlight Studio",
    quote:
      "Nova rebuilt our marketing site and organic traffic doubled in three months. The design feels premium and the team loved the DX.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Founder, Loop Analytics",
    quote:
      "The AI chatbot Nova shipped now handles 60% of our support tickets. Genuinely one of the best freelance hires we've made.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Head of Growth, Vela",
    quote:
      "Fast, strategic, and detail obsessed. Our new landing pages doubled conversion in the first quarter after launch.",
    rating: 5,
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeader eyebrow="Testimonials" title="Loved by founders and teams" />
        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass gradient-border rounded-3xl p-8 sm:p-12 text-center"
            >
              <div className="flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-5 w-5 fill-[#7C3AED] text-[#7C3AED]" />
                ))}
              </div>
              <p className="mt-6 font-display text-xl sm:text-2xl leading-relaxed text-white/90">
                “{t.quote}”
              </p>
              <div className="mt-8">
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-white/50">{t.role}</div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-8 gradient-brand" : "w-3 bg-white/20"
                }`}
                aria-label={`Testimonial ${k + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "A marketing website ships in 3–5 weeks. E-commerce or custom platforms range from 6 to 12 weeks depending on scope.",
  },
  {
    q: "Do you handle SEO from day one?",
    a: "Yes. Every project ships with technical SEO, semantic markup, sitemap, and Core Web Vitals tuned for a 95+ Lighthouse score.",
  },
  {
    q: "Can you integrate AI into my current website?",
    a: "Absolutely. I add AI chat, on-site search, WhatsApp automations and internal AI copilots on top of your existing stack.",
  },
  {
    q: "Do you offer ongoing maintenance?",
    a: "Yes — retainer plans cover updates, hosting, security, performance, backups and continuous improvements.",
  },
  {
    q: "What is your pricing model?",
    a: "Fixed price per project, based on scope. You get a detailed proposal after our discovery call, no surprises.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium">{f.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-white/60" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-white/60" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-white/60 text-sm leading-relaxed">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Blog Preview ---------------- */

const POSTS = [
  {
    tag: "SEO",
    title: "Core Web Vitals in 2026: the metrics that still matter",
    date: "Mar 12, 2026",
  },
  {
    tag: "Web Development",
    title: "The modern React stack I ship every client site on",
    date: "Feb 24, 2026",
  },
  {
    tag: "Artificial Intelligence",
    title: "Turning your website into an AI-first support channel",
    date: "Feb 06, 2026",
  },
  {
    tag: "Digital Marketing",
    title: "Landing pages that actually convert: 8 patterns that work",
    date: "Jan 18, 2026",
  },
];

function Blog() {
  return (
    <section id="blog" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Journal"
          title="Insights on SEO, web and AI"
          subtitle="Notes, playbooks and case studies from client work."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {POSTS.map((post, i) => (
            <motion.a
              key={post.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group glass gradient-border rounded-3xl p-6 flex flex-col"
            >
              <span className="inline-flex w-fit rounded-full bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-white/60">
                {post.tag}
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold leading-snug group-hover:gradient-text transition">
                {post.title}
              </h3>
              <div className="mt-auto pt-6 flex items-center justify-between text-xs text-white/40">
                <span>{post.date}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something remarkable"
          subtitle="Tell me about your project. I'll get back within 24 hours."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <a
              href="https://wa.me/10000000000"
              className="group flex items-center gap-4 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-5 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.7)] hover:scale-[1.01] transition"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <div className="font-semibold">Chat on WhatsApp</div>
                <div className="text-sm text-white/80">Fastest way to reach me</div>
              </div>
              <ArrowUpRight className="ml-auto h-5 w-5" />
            </a>
            {[
              { icon: Mail, label: "hello@novaryder.dev", href: "mailto:hello@novaryder.dev" },
              { icon: Github, label: "github.com/novaryder", href: "#" },
              { icon: Linkedin, label: "linkedin.com/in/novaryder", href: "#" },
            ].map((c) => (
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
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-3 glass gradient-border rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" type="text" name="name" placeholder="Your name" required />
              <Field label="Email" type="email" name="email" placeholder="you@company.com" required />
              <Field label="Phone" type="tel" name="phone" placeholder="+1 (555) 000-0000" />
              <div>
                <label className="text-xs uppercase tracking-widest text-white/50">
                  Project Budget
                </label>
                <select
                  name="budget"
                  className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                >
                  <option className="bg-[#0B0F19]">$1k – $5k</option>
                  <option className="bg-[#0B0F19]">$5k – $15k</option>
                  <option className="bg-[#0B0F19]">$15k – $40k</option>
                  <option className="bg-[#0B0F19]">$40k+</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50">
                Project Description
              </label>
              <input
                name="project"
                placeholder="What are you building?"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50">Message</label>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me more…"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)] hover:scale-[1.01] transition"
            >
              {sent ? "Thanks — I'll reply within 24h" : "Send message"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  ...rest
}: {
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-white/50">{label}</label>
      <input
        {...rest}
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
      />
    </div>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand font-bold">
                N
              </span>
              <span className="font-display text-lg font-semibold">
                Nova<span className="text-white/40">.dev</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-white/50 max-w-xs">
              Modern websites, SEO, and AI solutions for growing businesses.
            </p>
          </div>
          <FooterCol
            title="Quick Links"
            links={[
              ["About", "#about"],
              ["Services", "#services"],
              ["Portfolio", "#work"],
              ["Contact", "#contact"],
            ]}
          />
          <FooterCol
            title="Services"
            links={[
              ["Website Development", "#services"],
              ["SEO Optimization", "#services"],
              ["AI Solutions", "#services"],
              ["Maintenance", "#services"],
            ]}
          />
          <div>
            <div className="text-xs uppercase tracking-widest text-white/50">Follow</div>
            <div className="mt-4 flex gap-3">
              {[Github, Linkedin, Mail, MessageCircle].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-xl glass hover:bg-white/10 transition"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Nova Ryder. All rights reserved.</span>
          <span>Crafted with care · Built for speed</span>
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
            <a href={h} className="text-white/70 hover:text-white transition">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Scroll UI ---------------- */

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
    window.addEventListener("scroll", onScroll);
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
          className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full gradient-brand shadow-[0_20px_50px_-15px_rgba(124,58,237,0.8)]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Root ---------------- */

function Portfolio() {
  return (
    <div className="relative min-h-dvh bg-[#0B0F19] text-white">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio2 />
        <Skills />
        <Process />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
