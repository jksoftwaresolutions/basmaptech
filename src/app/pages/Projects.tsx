import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, CheckCircle2, Cpu, Layers3, MonitorSmartphone } from "lucide-react";
import { BackLink, CtaBand, PageHero, ProjectVisual, SectionHeading } from "../components";
import { useApp } from "../store";

export function Projects() {
  const { projects } = useApp();
  const [filter, setFilter] = useState("جميع المشاريع");
  const categories = [
    "جميع المشاريع",
    "المواقع الإلكترونية",
    "تطبيقات الجوال",
    "الأنظمة الإدارية",
    "الذكاء الاصطناعي",
    "التجارة الإلكترونية",
    "SaaS",
  ];
  const visible = projects.filter(
    (p) => p.published && (filter === "جميع المشاريع" || p.category === filter),
  );
  return (
    <>
      <PageHero
        eyebrow="مشاريعنا"
        title="تصورات لمنتجات تحل مشكلات حقيقية"
        text="نماذج مفاهيمية توضح طريقة تفكيرنا في المنتج والتجربة والتقنية. جميع الأعمال هنا توضيحية حتى إضافة المشاريع الفعلية."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            <span>بيان توضيحي</span> هذه المشاريع مفاهيم تصميمية وليست ادعاءات بأعمال منفذة أو عملاء
            حقيقيين.
          </div>
          <div className="filter-bar">
            {categories.map((c) => (
              <button className={filter === c ? "active" : ""} onClick={() => setFilter(c)} key={c}>
                {c}
              </button>
            ))}
          </div>
          <div className="portfolio-grid">
            {visible.map((p) => (
              <Link className="portfolio-card" to={`/projects/${p.id}`} key={p.id}>
                <ProjectVisual accent={p.accent} />
                <div>
                  <span>{p.category}</span>
                  <h2>{p.titleAr}</h2>
                  <p>{p.summary}</p>
                  <div className="tech-row">
                    {p.tech.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </div>
                </div>
                <b>CONCEPT</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="هل تريد منتجًا بهوية تناسب فكرتك؟" />
    </>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const { projects, services } = useApp();
  const project = projects.find((p) => p.id === id);
  if (!project)
    return (
      <div className="not-found">
        <h1>المشروع غير موجود</h1>
        <Link to="/projects">العودة للمشاريع</Link>
      </div>
    );
  return (
    <>
      <section className="case-hero">
        <div className="container">
          <BackLink to="/projects">العودة إلى المشاريع</BackLink>
          <div className="case-title">
            <div>
              <span className="concept-label">CONCEPT DEMONSTRATION · نموذج توضيحي</span>
              <h1>{project.titleAr}</h1>
              <p>{project.summary}</p>
              <div className="tech-row">
                {project.tech.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </div>
            </div>
            <span>{project.title}</span>
          </div>
          <ProjectVisual accent={project.accent} />
        </div>
      </section>
      <section className="section">
        <div className="container case-overview">
          <div>
            <span className="eyebrow">نظرة عامة</span>
            <h2>تصور لمنتج رقمي يوازن بين كفاءة الأعمال وسهولة الاستخدام.</h2>
          </div>
          <div>
            <p>
              يستكشف هذا المفهوم كيف يمكن تحويل عمليات متفرقة ومعقدة إلى تجربة واحدة واضحة تمنح
              المستخدم رؤية أفضل وقدرة أسرع على اتخاذ القرار.
            </p>
            <p>
              المحتوى والهوية والبيانات المعروضة تجريبية، والغرض منها توضيح الإمكانات التصميمية
              والتقنية فقط.
            </p>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container challenge-grid">
          <article>
            <Layers3 />
            <span>التحدي</span>
            <h3>تعدد الأدوات وغياب الرؤية الموحدة</h3>
            <p>تحتاج الفرق إلى الوصول للمعلومة الصحيحة دون التنقل بين واجهات متفرقة.</p>
          </article>
          <article>
            <Cpu />
            <span>الحل المقترح</span>
            <h3>نظام مرن قائم على وحدات مترابطة</h3>
            <p>تجربة مركزية مع صلاحيات، تقارير، وتدفقات مخصصة لكل دور.</p>
          </article>
          <article>
            <CheckCircle2 />
            <span>الوظائف الرئيسية</span>
            <h3>لوحات ذكية وتنبيهات وتقارير</h3>
            <p>مؤشرات قابلة للتخصيص وإجراءات واضحة تساعد على الإنجاز.</p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="التجربة" title="واجهة واحدة، متكيفة مع كل شاشة" />
          <div className="device-showcase">
            <div className="desktop-frame">
              <ProjectVisual accent={project.accent} />
            </div>
            <div className="phone-frame">
              <ProjectVisual accent={project.accent} compact />
            </div>
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container related-services">
          <div>
            <MonitorSmartphone />
            <h2>خدمات مرتبطة بهذا المفهوم</h2>
          </div>
          <div>
            {services.slice(0, 4).map((s) => (
              <Link to={`/services/${s.id}`} key={s.id}>
                {s.title}
                <ArrowLeft />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="اطلب مشروعًا مشابهًا، بهوية خاصة بك."
        text="سنستخدم هذا المثال كنقطة حوار فقط، ثم نبني حلًا أصيلًا حول احتياجك."
      />
    </>
  );
}
