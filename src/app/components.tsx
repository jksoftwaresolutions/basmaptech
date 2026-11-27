import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Fingerprint,
  Languages,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "./store";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="BASMA TECH home">
      <span className="brand-mark" aria-hidden="true">
        <Fingerprint size={compact ? 24 : 29} strokeWidth={1.8} />
        <i />
      </span>
      {!compact && (
        <span className="brand-copy">
          <b>BASMA TECH</b>
          <small>بصمة تك</small>
        </span>
      )}
    </Link>
  );
}

const nav = [
  ["/", "الرئيسية", "Home"],
  ["/about", "من نحن", "About"],
  ["/services", "خدماتنا", "Services"],
  ["/projects", "مشاريعنا", "Projects"],
  ["/contact", "تواصل معنا", "Contact"],
];

export function PublicLayout() {
  const { language, setLanguage } = useApp();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => setMenu(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isAr = language === "ar";
  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {nav.map(([to, ar, en]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {isAr ? ar : en}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="lang-btn"
              onClick={() => setLanguage(isAr ? "en" : "ar")}
              aria-label="Switch language"
            >
              <Languages size={17} /> {isAr ? "EN" : "عربي"}
            </button>
            <Link className="btn btn-primary header-cta" to="/start">
              {isAr ? "ابدأ مشروعك" : "Start a project"} <ArrowLeft size={17} />
            </Link>
            <button
              className="menu-btn"
              onClick={() => setMenu(!menu)}
              aria-label="Open navigation"
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="mobile-nav">
            {nav.map(([to, ar, en]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {isAr ? ar : en}
              </NavLink>
            ))}
            <Link className="btn btn-primary" to="/start">
              {isAr ? "ابدأ مشروعك" : "Start a project"}
            </Link>
          </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  const { content, language } = useApp();
  const isAr = language === "ar";
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>{isAr ? content.footer : "Digital solutions designed to leave a mark."}</p>
        </div>
        <div>
          <h4>{isAr ? "استكشف" : "Explore"}</h4>
          <Link to="/services">{isAr ? "الخدمات" : "Services"}</Link>
          <Link to="/projects">{isAr ? "المشاريع" : "Projects"}</Link>
          <Link to="/about">{isAr ? "من نحن" : "About"}</Link>
        </div>
        <div>
          <h4>{isAr ? "ابدأ" : "Start"}</h4>
          <Link to="/start">{isAr ? "طلب مشروع" : "Project request"}</Link>
          <Link to="/contact">{isAr ? "تواصل معنا" : "Contact us"}</Link>
          <Link to="/admin">{isAr ? "دخول الإدارة التجريبي" : "Demo admin"}</Link>
        </div>
        <div className="footer-note">
          <ShieldCheck size={20} />
          <span>
            {isAr
              ? "هذا نموذج تفاعلي. بيانات التواصل والمشاريع المعروضة توضيحية."
              : "Interactive prototype. Contact details and showcased projects are illustrative."}
          </span>
        </div>
      </div>
      <div className="container copyright">
        © {new Date().getFullYear()} BASMA TECH —{" "}
        {isAr ? "هوية مقترحة لأغراض العرض" : "Proposed identity for demonstration"}
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="hero-grid-pattern" />
      <div className="container page-hero-inner">
        <span className="eyebrow light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}

export function ProjectVisual({ accent, compact = false }: { accent: string; compact?: boolean }) {
  return (
    <div
      className={`project-visual ${compact ? "compact" : ""}`}
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <div className="mock-window">
        <div className="mock-top">
          <i />
          <i />
          <i />
          <span />
        </div>
        <div className="mock-body">
          <div className="mock-side">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-main">
            <div className="mock-stats">
              <i />
              <i />
              <i />
            </div>
            <div className="mock-chart">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
      <div className="mock-phone">
        <div />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map(([q, a], index) => (
        <div className={`faq-item ${open === index ? "open" : ""}`} key={q}>
          <button
            onClick={() => setOpen(open === index ? -1 : index)}
            aria-expanded={open === index}
          >
            <span>{q}</span>
            <ChevronDown size={20} />
          </button>
          {open === index && (
            <div className="faq-answer">
              <p>{a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "لديك فكرة؟ دعنا نحوّلها إلى واقع رقمي.",
  text = "شاركنا فكرتك وسنساعدك في تحديد أفضل نقطة بداية.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-band">
          <div>
            <span className="eyebrow light">
              <Sparkles size={15} /> الخطوة التالية
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link className="btn btn-white" to="/start">
            ابدأ طلبك الآن <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="back-link" to={to}>
      <ArrowRight size={16} />
      {children}
    </Link>
  );
}

export function StatusPill({ children }: { children: ReactNode }) {
  return <span className="status-pill">{children}</span>;
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <ExternalLink size={28} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
