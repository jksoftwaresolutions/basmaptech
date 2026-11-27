import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileUp,
  Pencil,
  Rocket,
  Save,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "../components";
import { useApp } from "../store";

const projectTypes = [
  "موقع إلكتروني",
  "تطبيق جوال",
  "متجر إلكتروني",
  "نظام إداري",
  "منصة SaaS",
  "ذكاء اصطناعي",
  "تطوير نظام قائم",
  "مشروع آخر",
];
const budgets = [
  "أقل من 500 دولار",
  "500 – 1,000 دولار",
  "1,000 – 3,000 دولار",
  "3,000 – 5,000 دولار",
  "أكثر من 5,000 دولار",
  "أحتاج إلى تقدير التكلفة",
];
const timelines = ["خلال أسبوع", "خلال شهر", "خلال شهرين", "أكثر من شهرين", "مرن حسب المشروع"];
const emptyDraft = {
  types: [] as string[],
  name: "",
  description: "",
  audience: "",
  features: "",
  existing: "",
  references: "",
  budget: "",
  timeline: "",
  clientName: "",
  company: "",
  email: "",
  phone: "",
  contactMethod: "البريد الإلكتروني",
  notes: "",
};
const steps = [
  "نوع المشروع",
  "تفاصيل المشروع",
  "الميزانية والمدة",
  "معلومات التواصل",
  "المراجعة والإرسال",
];

export default function Wizard() {
  const { submitRequest, services } = useApp();
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");
  const [draft, setDraft] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("basma-request-draft") || "null") || emptyDraft;
    } catch {
      return emptyDraft;
    }
  });
  useEffect(() => localStorage.setItem("basma-request-draft", JSON.stringify(draft)), [draft]);
  useEffect(() => {
    const serviceId = params.get("service");
    const service = services.find((s) => s.id === serviceId);
    if (service && draft.types.length === 0)
      setDraft((d: any) => ({ ...d, types: [service.title] }));
  }, [params, services]);
  const set = (key: string, value: string | string[]) =>
    setDraft((d: any) => ({ ...d, [key]: value }));
  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0 && !draft.types.length) e.types = "اختر نوع مشروع واحدًا على الأقل";
    if (step === 1) {
      if (!draft.name.trim()) e.name = "اسم المشروع مطلوب";
      if (draft.description.trim().length < 20) e.description = "اكتب وصفًا من 20 حرفًا على الأقل";
      if (!draft.features.trim()) e.features = "اذكر الخصائص الأساسية";
    }
    if (step === 2) {
      if (!draft.budget) e.budget = "اختر الميزانية المتوقعة";
      if (!draft.timeline) e.timeline = "اختر المدة المناسبة";
    }
    if (step === 3) {
      if (!draft.clientName.trim()) e.clientName = "الاسم مطلوب";
      if (!/^\S+@\S+\.\S+$/.test(draft.email)) e.email = "أدخل بريدًا صحيحًا";
      if (!draft.phone.trim()) e.phone = "رقم التواصل مطلوب";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };
  const next = () => {
    if (validate()) {
      setStep((s) => Math.min(4, s + 1));
      window.scrollTo(0, 0);
    }
  };
  const submit = () => {
    const id = submitRequest(draft);
    setReference(id);
    localStorage.removeItem("basma-request-draft");
  };
  const progress = ((step + 1) / 5) * 100;
  if (reference)
    return (
      <div className="wizard-shell">
        <div className="wizard-top">
          <Logo />
          <span>طلب مشروع جديد</span>
        </div>
        <main className="wizard-success">
          <div className="success-orbit">
            <CheckCircle2 />
          </div>
          <span className="eyebrow">تم الإرسال</span>
          <h1>تم استلام طلب مشروعك بنجاح.</h1>
          <p>شكرًا لاختيارك بصمة تك، سنراجع تفاصيل مشروعك ونتواصل معك لمناقشة الخطوات التالية.</p>
          <div className="reference-box">
            <span>الرقم المرجعي</span>
            <b>{reference}</b>
            <small>احتفظ بهذا الرقم للمتابعة</small>
          </div>
          <div>
            <Link className="btn btn-primary" to="/">
              العودة للرئيسية
            </Link>
            <Link className="btn btn-outline" to="/admin/requests">
              عرضه في الإدارة التجريبية
            </Link>
          </div>
        </main>
      </div>
    );
  return (
    <div className="wizard-shell">
      <header className="wizard-top">
        <Logo />
        <span>طلب مشروع جديد</span>
        <Link to="/">
          حفظ وخروج <Save size={16} />
        </Link>
      </header>
      <div className="wizard-progress">
        <i style={{ width: `${progress}%` }} />
      </div>
      <main className="wizard-main">
        <aside className="wizard-side">
          <span>الخطوة {step + 1} من 5</span>
          <h1>{steps[step]}</h1>
          <p>أكمل المعلومات المطلوبة. يمكنك الرجوع وتعديل إجاباتك في أي وقت.</p>
          <ol>
            {steps.map((s, i) => (
              <li className={i === step ? "active" : i < step ? "done" : ""} key={s}>
                <b>{i < step ? <Check /> : i + 1}</b>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div>
            <ShieldCheck />
            <span>تُحفظ المسودة محليًا على جهازك</span>
          </div>
        </aside>
        <section className="wizard-card">
          {step === 0 && <StepOne draft={draft} set={set} error={errors.types} />}
          {step === 1 && <StepTwo draft={draft} set={set} errors={errors} />}
          {step === 2 && <StepThree draft={draft} set={set} errors={errors} />}
          {step === 3 && <StepFour draft={draft} set={set} errors={errors} />}
          {step === 4 && <Review draft={draft} edit={setStep} />}
          <div className="wizard-actions">
            {step > 0 ? (
              <button className="btn btn-outline" onClick={() => setStep((s) => s - 1)}>
                <ArrowRight /> السابق
              </button>
            ) : (
              <span />
            )}
            {step < 4 ? (
              <button className="btn btn-primary" onClick={next}>
                التالي <ArrowLeft />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={submit}>
                إرسال الطلب <Send />
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function StepOne({ draft, set, error }: any) {
  return (
    <div>
      <span className="eyebrow">لنبدأ من الأساس</span>
      <h2>ما نوع المنتج الذي تريد بناءه؟</h2>
      <p className="form-intro">يمكنك اختيار أكثر من نوع إذا كان مشروعك يتضمن عدة منتجات.</p>
      <div className="choice-grid">
        {projectTypes.map((x) => (
          <button
            className={draft.types.includes(x) ? "selected" : ""}
            onClick={() =>
              set(
                "types",
                draft.types.includes(x)
                  ? draft.types.filter((y: string) => y !== x)
                  : [...draft.types, x],
              )
            }
            key={x}
          >
            <span>{draft.types.includes(x) && <Check />}</span>
            {x}
          </button>
        ))}
      </div>
      {error && <small className="error block">{error}</small>}
    </div>
  );
}
function TextField({
  label,
  value,
  onChange,
  error,
  required = false,
  placeholder = "",
  area = false,
}: any) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {area ? (
        <textarea
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}{" "}
      {error && <small className="error">{error}</small>}
    </label>
  );
}
function StepTwo({ draft, set, errors }: any) {
  return (
    <div>
      <span className="eyebrow">فهم الفكرة</span>
      <h2>أخبرنا أكثر عن مشروعك</h2>
      <p className="form-intro">كلما كانت الصورة أوضح، استطعنا تقديم توصية أدق.</p>
      <TextField
        label="اسم المشروع"
        value={draft.name}
        onChange={(v: string) => set("name", v)}
        error={errors.name}
        required
        placeholder="مثال: منصة إدارة الحجوزات"
      />
      <TextField
        label="وصف المشروع"
        value={draft.description}
        onChange={(v: string) => set("description", v)}
        error={errors.description}
        required
        area
        placeholder="ما المشكلة التي يحلها المشروع؟ وما الهدف منه؟"
      />
      <div className="field-row">
        <TextField
          label="الجمهور المستهدف"
          value={draft.audience}
          onChange={(v: string) => set("audience", v)}
          placeholder="مثال: الشركات الصغيرة"
        />
        <TextField
          label="موقع أو تطبيق قائم"
          value={draft.existing}
          onChange={(v: string) => set("existing", v)}
          placeholder="رابط اختياري"
        />
      </div>
      <TextField
        label="الخصائص المطلوبة"
        value={draft.features}
        onChange={(v: string) => set("features", v)}
        error={errors.features}
        required
        area
        placeholder="لوحة تحكم، دفع إلكتروني، إشعارات..."
      />
      <TextField
        label="مواقع مرجعية"
        value={draft.references}
        onChange={(v: string) => set("references", v)}
        placeholder="روابط اختيارية"
      />
      <label className="upload-box">
        <FileUp />
        <b>إرفاق ملف اختياري</b>
        <span>واجهة توضيحية — التخزين الفعلي يتطلب ربط Backend</span>
        <input type="file" onChange={() => {}} />
      </label>
    </div>
  );
}
function StepThree({ draft, set, errors }: any) {
  return (
    <div>
      <span className="eyebrow">تحديد النطاق</span>
      <h2>ما الميزانية والمدة المتوقعة؟</h2>
      <p className="form-intro">هذه المعلومات تساعدنا في اقتراح نطاق واقعي ومناسب.</p>
      <ChoiceGroup
        title="الميزانية المتوقعة"
        options={budgets}
        value={draft.budget}
        onChange={(v: string) => set("budget", v)}
        error={errors.budget}
      />
      <ChoiceGroup
        title="المدة المستهدفة"
        options={timelines}
        value={draft.timeline}
        onChange={(v: string) => set("timeline", v)}
        error={errors.timeline}
      />
    </div>
  );
}
function ChoiceGroup({ title, options, value, onChange, error }: any) {
  return (
    <div className="choice-section">
      <h3>{title}</h3>
      <div className="radio-grid">
        {options.map((x: string) => (
          <button className={value === x ? "selected" : ""} onClick={() => onChange(x)} key={x}>
            <i>{value === x && <span />}</i>
            {x}
          </button>
        ))}
      </div>
      {error && <small className="error block">{error}</small>}
    </div>
  );
}
function StepFour({ draft, set, errors }: any) {
  return (
    <div>
      <span className="eyebrow">بيانات التواصل</span>
      <h2>كيف يمكننا التواصل معك؟</h2>
      <p className="form-intro">سنستخدم هذه البيانات لمناقشة الطلب فقط.</p>
      <div className="field-row">
        <TextField
          label="الاسم الكامل"
          value={draft.clientName}
          onChange={(v: string) => set("clientName", v)}
          error={errors.clientName}
          required
        />
        <TextField
          label="اسم الشركة (اختياري)"
          value={draft.company}
          onChange={(v: string) => set("company", v)}
        />
      </div>
      <div className="field-row">
        <TextField
          label="البريد الإلكتروني"
          value={draft.email}
          onChange={(v: string) => set("email", v)}
          error={errors.email}
          required
        />
        <TextField
          label="رقم الهاتف"
          value={draft.phone}
          onChange={(v: string) => set("phone", v)}
          error={errors.phone}
          required
        />
      </div>
      <ChoiceGroup
        title="طريقة التواصل المفضلة"
        options={["البريد الإلكتروني", "اتصال هاتفي", "واتساب"]}
        value={draft.contactMethod}
        onChange={(v: string) => set("contactMethod", v)}
      />
      <TextField
        label="ملاحظات إضافية"
        value={draft.notes}
        onChange={(v: string) => set("notes", v)}
        area
      />
    </div>
  );
}
function Review({ draft, edit }: any) {
  const groups = useMemo(
    () => [
      ["نوع المشروع", draft.types.join("، "), 0],
      ["اسم المشروع", draft.name, 1],
      ["الوصف", draft.description, 1],
      ["الخصائص", draft.features, 1],
      ["الميزانية", draft.budget, 2],
      ["المدة", draft.timeline, 2],
      ["الاسم", draft.clientName, 3],
      ["البريد", draft.email, 3],
      ["الهاتف", draft.phone, 3],
      ["التواصل المفضل", draft.contactMethod, 3],
    ],
    [draft],
  );
  return (
    <div>
      <span className="eyebrow">المراجعة النهائية</span>
      <h2>راجع تفاصيل طلبك قبل الإرسال</h2>
      <p className="form-intro">تأكد من صحة المعلومات، ويمكنك تعديل أي قسم مباشرة.</p>
      <div className="review-list">
        {groups.map(([l, v, s]) => (
          <div key={l as string}>
            <span>{l as string}</span>
            <p>{(v as string) || "—"}</p>
            <button onClick={() => edit(s as number)} aria-label={`تعديل ${l}`}>
              <Pencil />
            </button>
          </div>
        ))}
      </div>
      <div className="submit-note">
        <Rocket />
        <p>
          <b>ماذا يحدث بعد الإرسال؟</b>
          <span>
            سيظهر الطلب فورًا داخل لوحة الإدارة التجريبية. التواصل والإشعارات تحتاج إلى ربط إنتاجي
            لاحقًا.
          </span>
        </p>
      </div>
    </div>
  );
}
