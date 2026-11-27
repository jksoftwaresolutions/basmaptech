import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  CircleCheck,
  CodeXml,
  Database,
  Gauge,
  Layers3,
  LockKeyhole,
  MousePointer2,
  Play,
  ScanLine,
  Sparkles,
  Zap,
} from "lucide-react";
import { CtaBand, FaqList, ProjectVisual, SectionHeading } from "../components";
import { faqs, iconMap } from "../data";
import { useApp } from "../store";

const values = [
  ["حلول برمجية مخصصة", "لا قوالب جاهزة؛ كل حل يُبنى حول احتياجك.", Layers3],
  ["جودة التصميم والتنفيذ", "تجربة متقنة وهندسة نظيفة من أول تفصيل.", CircleCheck],
  ["تقنيات حديثة وقابلة للتوسع", "بنية مدروسة تنمو مع مشروعك.", Zap],
  ["شفافية في مراحل العمل", "رؤية واضحة للتقدم والقرارات والتسليمات.", ScanLine],
  ["حماية وأمان البيانات", "ممارسات أمنية ترافق دورة التطوير.", LockKeyhole],
  ["دعم فني مستمر", "متابعة حقيقية بعد الإطلاق.", Gauge],
  ["تسليم الأكواد المصدرية", "ملكية واضحة لمخرجات مشروعك.", CodeXml],
  ["أسعار تناسب حجم المشروع", "نطاق مرن وتقدير واضح قبل البدء.", Database],
];

const steps = [
  ["01", "فهم الفكرة والمتطلبات", "نستمع للأهداف ونفهم المستخدم والسياق."],
  ["02", "التحليل والتخطيط", "نحوّل المتطلبات إلى نطاق وخارطة تنفيذ."],
  ["03", "تصميم تجربة المستخدم", "نبني تدفقات ونماذج تفاعلية واضحة."],
  ["04", "البرمجة والتطوير", "ننفّذ المنتج على مراحل قابلة للمراجعة."],
  ["05", "الاختبار وضمان الجودة", "نختبر الأداء والأمان وسهولة الاستخدام."],
  ["06", "الإطلاق والدعم الفني", "نطلق بثقة ونبقى معك بعد التسليم."],
];

export default function Home() {
  const { services, projects, content, language } = useApp();
  const isAr = language === "ar";
  return (
    <>
      <section className="hero">
        <div className="hero-grid-pattern" />
        <div className="hero-glow one" />
        <div className="hero-glow two" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>
                <Sparkles size={14} />
              </span>
              {isAr ? "نبني التقنية حول طموحك" : "Technology built around your ambition"}
            </div>
            <h1>
              {isAr
                ? content.heroTitle
                : "We turn ideas into digital products that make a difference"}
            </h1>
            <p>
              {isAr
                ? content.heroDescription
                : "BASMA TECH helps you transform your idea into a custom website, application, or integrated software product."}
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" to="/start">
                {isAr ? "ابدأ مشروعك الآن" : "Start your project"} <ArrowLeft size={19} />
              </Link>
              <Link className="btn btn-ghost-light btn-lg" to="/services">
                {isAr ? "استكشف خدماتنا" : "Explore services"} <ArrowUpLeft size={18} />
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <Check /> نطاق واضح
              </span>
              <span>
                <Check /> تنفيذ مرحلي
              </span>
              <span>
                <Check /> أكواد مصدرية
              </span>
            </div>
          </div>
          <HeroSystem />
        </div>
        <div className="container hero-bottom">
          <span>PRODUCT STRATEGY</span>
          <i />
          <span>UI/UX DESIGN</span>
          <i />
          <span>SOFTWARE ENGINEERING</span>
          <i />
          <span>AI & AUTOMATION</span>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="خبرات متكاملة"
            title="من الفكرة إلى منتج رقمي جاهز للنمو"
            text="فريق واحد يغطي الاستراتيجية، التصميم، التطوير، والإطلاق ضمن تجربة عمل واضحة."
            action={
              <Link className="text-link" to="/services">
                عرض كل الخدمات <ArrowLeft size={17} />
              </Link>
            }
          />
          <div className="services-grid">
            {services
              .filter((s) => s.active)
              .map((service, index) => {
                const Icon = iconMap[service.icon] || CodeXml;
                return (
                  <Link to={`/services/${service.id}`} className="service-card" key={service.id}>
                    <span className="service-num">0{index + 1}</span>
                    <div className="service-icon">
                      <Icon size={23} />
                    </div>
                    <h3>{isAr ? service.title : service.titleEn}</h3>
                    <p>{service.short}</p>
                    <span className="card-link">
                      اكتشف الخدمة <ArrowLeft size={16} />
                    </span>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHeading
            light
            eyebrow="لماذا بصمة تك؟"
            title="شريك تقني يفكر معك، لا مجرد منفّذ"
            text="نوازن بين أهداف الأعمال، احتياجات المستخدم، والقرار التقني الصحيح."
          />
          <div className="values-grid">
            {values.map(([title, text, Icon]) => (
              <div className="value-item" key={title as string}>
                <Icon size={21} />
                <div>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section">
        <div className="container">
          <SectionHeading
            eyebrow="نماذج توضيحية"
            title="منتجات رقمية بهويات مختلفة"
            text="مفاهيم تصميمية توضح نطاق قدراتنا وليست مشاريع منفذة لعملاء حقيقيين."
            action={
              <Link className="text-link" to="/projects">
                استكشف المشاريع <ArrowLeft size={17} />
              </Link>
            }
          />
          <div className="featured-grid">
            {projects
              .filter((p) => p.published && p.featured)
              .slice(0, 4)
              .map((project, index) => (
                <Link
                  to={`/projects/${project.id}`}
                  className={`project-card ${index === 0 ? "wide" : ""}`}
                  key={project.id}
                >
                  <ProjectVisual accent={project.accent} />
                  <div className="project-info">
                    <div>
                      <span>{project.category}</span>
                      <h3>{project.titleAr}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <ArrowUpLeft />
                  </div>
                  <b className="concept-label">CONCEPT / نموذج توضيحي</b>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHeading
            eyebrow="كيف نعمل"
            title="رحلة واضحة من أول حوار إلى الإطلاق"
            text="كل مرحلة لها هدف ومخرجات واضحة، مع مساحة مستمرة للمراجعة واتخاذ القرار."
          />
          <div className="process-list">
            {steps.map(([num, title, text], i) => (
              <div className="process-step" key={num}>
                <span className="step-num">{num}</span>
                <div className="step-line">
                  <i />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <span className="step-index">{i + 1}/6</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <SectionHeading
            eyebrow="أسئلة شائعة"
            title="إجابات واضحة قبل أن تبدأ"
            text="إن لم تجد إجابتك، تواصل معنا وسنساعدك في تقييم فكرتك."
          />
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function HeroSystem() {
  return (
    <div className="hero-system" aria-label="Software product interface illustration">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="dash-card main-dash">
        <div className="dash-head">
          <span>
            <i />
            <i />
            <i />
          </span>
          <b>PRODUCT OS</b>
          <MousePointer2 size={14} />
        </div>
        <div className="dash-content">
          <div className="dash-nav">
            <i className="active" />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="dash-work">
            <div className="mini-title">
              <span />
              <i />
            </div>
            <div className="dash-kpis">
              <b>82%</b>
              <b>24.8k</b>
              <b>+36%</b>
            </div>
            <div className="dash-chart">
              {[35, 54, 42, 70, 58, 88, 76, 94].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="float-card code-card">
        <div>
          <CodeXml />
          <span>
            API CONNECTED<small>All systems operational</small>
          </span>
        </div>
        <pre>{`const idea = {\n  design: "clear",\n  scale: true\n}`}</pre>
      </div>
      <div className="float-card mobile-card">
        <div className="mobile-notch" />
        <span>Good morning</span>
        <h4>Your workspace</h4>
        <div className="mobile-ring">
          <b>78%</b>
        </div>
        <div className="mobile-row">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="float-card ai-card">
        <span>
          <Sparkles /> AI AUTOMATION
        </span>
        <div>
          <i />
          <p>
            Workflow optimized<strong>12 hours saved</strong>
          </p>
        </div>
      </div>
      <button className="play-chip" aria-label="View product process">
        <Play fill="currentColor" size={13} /> BUILD. TEST. SCALE.
      </button>
    </div>
  );
}
