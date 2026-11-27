import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Mail, MessageSquareText, Send, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { CtaBand, FaqList, PageHero } from "../components";
import { faqs } from "../data";
import { useApp } from "../store";

export default function Contact() {
  const { services, content } = useApp();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(form.get("name") || "").trim()) next.name = "يرجى إدخال الاسم";
    if (!/^\S+@\S+\.\S+$/.test(String(form.get("email") || "")))
      next.email = "أدخل بريدًا إلكترونيًا صحيحًا";
    if (!String(form.get("message") || "").trim()) next.message = "اكتب رسالتك باختصار";
    setErrors(next);
    if (!Object.keys(next).length) setSent(true);
  };
  return (
    <>
      <PageHero
        eyebrow="تواصل معنا"
        title="محادثة واحدة قد تكون بداية منتج استثنائي"
        text="أرسل استفسارك العام أو ابدأ طلب مشروع مفصل. سنساعدك على اختيار الخطوة المناسبة."
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-copy">
            <span className="eyebrow">نحن هنا للمساعدة</span>
            <h2>أخبرنا بما تفكر فيه.</h2>
            <p>لا تحتاج إلى وثيقة تقنية كاملة. ابدأ بالمشكلة أو الهدف، وسنطرح الأسئلة الصحيحة.</p>
            <div className="contact-method">
              <Mail />
              <div>
                <b>البريد الإلكتروني</b>
                <span>{content.contactEmail || "يُضاف لاحقًا من لوحة الإدارة"}</span>
              </div>
            </div>
            <div className="contact-method">
              <MessageSquareText />
              <div>
                <b>طلب مشروع مفصل</b>
                <span>استخدم المعالج التفاعلي لإرسال متطلبات أكثر دقة.</span>
              </div>
            </div>
            <div className="prototype-note">
              <Sparkles />
              <p>
                <b>تنبيه النموذج:</b> لا يتم إرسال بريد فعلي. نموذج التواصل يحاكي تجربة الإرسال لأغراض
                العرض.
              </p>
            </div>
          </div>
          <div className="form-card">
            {sent ? (
              <div className="success-box">
                <CheckCircle2 />
                <h2>تم استلام رسالتك</h2>
                <p>شكرًا لتواصلك. هذه رسالة تأكيد تجريبية ولن يتم إرسال بريد فعلي.</p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field-row">
                  <Field label="الاسم الكامل" name="name" required error={errors.name} />
                  <Field
                    label="البريد الإلكتروني"
                    name="email"
                    type="email"
                    required
                    error={errors.email}
                  />
                </div>
                <div className="field-row">
                  <Field label="رقم الهاتف (اختياري)" name="phone" />
                  <label className="field">
                    <span>الخدمة</span>
                    <select name="service">
                      <option value="">اختر خدمة</option>
                      {services
                        .filter((s) => s.active)
                        .map((s) => (
                          <option key={s.id}>{s.title}</option>
                        ))}
                    </select>
                  </label>
                </div>
                <label className="field">
                  <span>رسالتك</span>
                  <textarea name="message" rows={6} placeholder="كيف يمكننا مساعدتك؟" />
                  {errors.message && <small className="error">{errors.message}</small>}
                </label>
                <button className="btn btn-primary btn-lg" type="submit">
                  إرسال الاستفسار <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">قبل التواصل</span>
            <h2>قد تجد إجابتك هنا</h2>
            <p>إجابات مختصرة عن أكثر الأسئلة شيوعًا حول بدء المشروع.</p>
          </div>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>
      <CtaBand
        title="جاهز لإرسال تفاصيل مشروعك؟"
        text="المعالج التفصيلي يساعدنا على فهم طلبك بدقة أكبر."
      />
    </>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      <input name={name} type={type} placeholder={placeholder} />
      {error && <small className="error">{error}</small>}
    </label>
  );
}
