import {
  ArrowLeft,
  Compass,
  Gem,
  Layers3,
  ScanLine,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router";
import { CtaBand, PageHero, SectionHeading } from "../components";
import { useApp } from "../store";

export default function About() {
  const { content } = useApp();
  return (
    <>
      <PageHero
        eyebrow="عن بصمة تك"
        title="نضع بصمة واضحة في كل منتج رقمي"
        text="نساعد أصحاب الأفكار والشركات على بناء حلول تقنية عملية، جميلة، وقابلة للنمو."
      />
      <section className="section">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">من نحن</span>
            <h2>{content.about}</h2>
          </div>
          <div className="editorial-copy">
            <p>
              نبدأ من فهم المشكلة لا من اختيار التقنية. نبحث عن أبسط حل يحقق أثرًا حقيقيًا، ثم نصممه
              ونبنيه بعناية ليكون واضحًا للمستخدم وقابلًا للتطور.
            </p>
            <p>
              نعمل بشراكة وشفافية؛ نشارك القرارات، نختبر مبكرًا، ونحوّل التعقيد إلى خطوات يمكن قياسها
              ومراجعتها.
            </p>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container vision-grid">
          <div className="vision-card purple">
            <Compass />
            <span>رؤيتنا</span>
            <h2>أن تصبح التقنية مساحة لتمكين الأفكار، لا عائقًا أمامها.</h2>
            <p>منتجات رقمية مفهومة، مسؤولة، وقادرة على صنع قيمة مستدامة.</p>
          </div>
          <div className="vision-card cyan">
            <Target />
            <span>رسالتنا</span>
            <h2>تحويل الاحتياجات الحقيقية إلى تجارب برمجية متقنة.</h2>
            <p>عبر مزيج متوازن من التفكير الاستراتيجي، التصميم، والهندسة.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="قيمنا" title="مبادئ تقود كل قرار نصنعه" />
          <div className="about-values">
            {[
              [ScanLine, "الوضوح", "نشرح الخيارات والتحديات بلغة مباشرة."],
              [Gem, "الإتقان", "نهتم بالتفاصيل التي تصنع تجربة أفضل."],
              [Users, "الشراكة", "نبني مع العميل لا بعيدًا عنه."],
              [ShieldCheck, "المسؤولية", "نحمي البيانات ونصمم للنمو الآمن."],
            ].map(([Icon, t, d]) => (
              <div key={t as string}>
                <Icon />
                <h3>{t as string}</h3>
                <p>{d as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container capability-layout">
          <div>
            <span className="eyebrow light">قدرات تقنية</span>
            <h2>فريق منتج متكامل لمشروع واحد متماسك</h2>
            <p>
              من البحث والنمذجة إلى البنية السحابية والتكاملات والذكاء الاصطناعي، نختار الأدوات
              المناسبة بدل فرض حزمة واحدة على كل مشروع.
            </p>
            <Link to="/services" className="btn btn-white">
              استكشف الخدمات <ArrowLeft />
            </Link>
          </div>
          <div className="capability-stack">
            {[
              "استراتيجية المنتج والتحليل",
              "تصميم UI/UX والنماذج التفاعلية",
              "تطبيقات الويب والجوال",
              "البنية السحابية وواجهات API",
              "الذكاء الاصطناعي والأتمتة",
              "الاختبار والإطلاق والدعم",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                {x}
                <Layers3 />
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="ابنِ منتجك على أساس واضح."
        text="ابدأ بمحادثة تساعدك على تحديد النطاق والخطوة التالية."
      />
    </>
  );
}
