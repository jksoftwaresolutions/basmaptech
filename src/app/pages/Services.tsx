import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Check, CodeXml, FileCheck2, Lightbulb, Rocket, Settings2 } from "lucide-react";
import { BackLink, CtaBand, PageHero, ProjectVisual, SectionHeading } from "../components";
import { iconMap } from "../data";
import { useApp } from "../store";

export function Services() {
  const { services } = useApp();
  const [filter, setFilter] = useState("الكل");
  const categories = ["الكل", ...new Set(services.map((s) => s.category))];
  const visible = services.filter((s) => s.active && (filter === "الكل" || s.category === filter));
  return (
    <>
      <PageHero
        eyebrow="خدماتنا"
        title="خبرات مترابطة لبناء منتج متكامل"
        text="من تعريف الفكرة إلى الإطلاق والتطوير المستمر، اختر الخدمة التي تناسب مرحلتك الحالية."
      />
      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist">
            {categories.map((c) => (
              <button className={filter === c ? "active" : ""} onClick={() => setFilter(c)} key={c}>
                {c}
              </button>
            ))}
          </div>
          <div className="catalog-grid">
            {visible.map((service, index) => {
              const Icon = iconMap[service.icon] || CodeXml;
              return (
                <article className="catalog-card" key={service.id}>
                  <div className="catalog-top">
                    <span>0{index + 1}</span>
                    <Icon />
                  </div>
                  <h2>{service.title}</h2>
                  <p>{service.short}</p>
                  <ul>
                    {service.features.map((f) => (
                      <li key={f}>
                        <Check /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services/${service.id}`} className="btn btn-outline">
                    تفاصيل الخدمة <ArrowLeft />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand
        title="لست متأكدًا أي خدمة تحتاج؟"
        text="أرسل وصفًا بسيطًا لفكرتك وسنساعدك على تحديد المسار المناسب."
      />
    </>
  );
}

export function ServiceDetail() {
  const { id } = useParams();
  const { services, projects } = useApp();
  const service = services.find((s) => s.id === id);
  if (!service)
    return (
      <div className="not-found">
        <h1>الخدمة غير موجودة</h1>
        <Link to="/services">العودة للخدمات</Link>
      </div>
    );
  const Icon = iconMap[service.icon] || CodeXml;
  const process = [
    ["01", "الاكتشاف والتحليل"],
    ["02", "تحديد النطاق والبنية"],
    ["03", "التصميم والنموذج"],
    ["04", "التطوير المرحلي"],
    ["05", "الاختبار والإطلاق"],
  ];
  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <BackLink to="/services">العودة إلى الخدمات</BackLink>
          <div className="detail-hero-grid">
            <div>
              <span className="detail-icon">
                <Icon />
              </span>
              <span className="eyebrow light">خدمة متخصصة</span>
              <h1>{service.title}</h1>
              <p>
                {service.short} نعمل معك لتحديد نطاق واضح وتحويله إلى منتج موثوق سهل الاستخدام
                والصيانة.
              </p>
              <Link className="btn btn-primary btn-lg" to={`/start?service=${service.id}`}>
                اطلب هذه الخدمة <ArrowLeft />
              </Link>
            </div>
            <div className="service-art">
              <div className="service-orbit" />
              <Icon size={84} />
              <span>DISCOVER</span>
              <span>DESIGN</span>
              <span>DELIVER</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container detail-columns">
          <div>
            <SectionHeading eyebrow="ما الذي نقدمه؟" title="قدرات مصممة حول أهداف مشروعك" />
            <div className="feature-blocks">
              {service.features.map((f, i) => (
                <div key={f}>
                  <span>0{i + 1}</span>
                  <h3>{f}</h3>
                  <p>تنفيذ احترافي قابل للتخصيص والتوسع بما ينسجم مع احتياجات المنتج.</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="deliverables">
            <FileCheck2 />
            <h3>المخرجات المتوقعة</h3>
            <ul>
              {[
                "تحليل المتطلبات ونطاق العمل",
                "تصميم تجربة وواجهات الاستخدام",
                "منتج برمجي جاهز للاختبار",
                "الكود المصدري والتوثيق",
                "خطة إطلاق ودعم فني",
              ].map((x) => (
                <li key={x}>
                  <Check /> {x}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading eyebrow="منهجية التنفيذ" title="عملية واضحة، ومراجعات في الوقت الصحيح" />
          <div className="mini-process">
            {process.map(([n, t]) => (
              <div key={n}>
                <span>{n}</span>
                <Settings2 />
                <h3>{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="أمثلة ذات صلة" title="مفاهيم توضيحية لإمكانات الخدمة" />
          <div className="related-projects">
            {projects.slice(0, 3).map((p) => (
              <Link to={`/projects/${p.id}`} key={p.id}>
                <ProjectVisual accent={p.accent} compact />
                <h3>{p.titleAr}</h3>
                <span>نموذج توضيحي</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title={`هل ${service.title} هي خطوتك التالية؟`}
        text="أخبرنا عن أهدافك لنقترح نطاقًا مناسبًا وخطة تنفيذ واضحة."
      />
    </>
  );
}
