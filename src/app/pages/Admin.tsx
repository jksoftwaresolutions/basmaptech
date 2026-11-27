import { useMemo, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useNavigate, useOutletContext } from "react-router";
import {
  Activity,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  CircleGauge,
  ClipboardList,
  Eye,
  FileText,
  FolderKanban,
  Globe2,
  GripVertical,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Palette,
  PenLine,
  Plus,
  Save,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";
import { Logo, ProjectVisual, StatusPill } from "../components";
import {
  iconMap,
  type Project,
  type ProjectRequest,
  type RequestStatus,
  type Service,
} from "../data";
import { useApp } from "../store";

type AdminContext = { notify: (text: string) => void };
const statuses: RequestStatus[] = [
  "جديد",
  "قيد المراجعة",
  "بانتظار التفاصيل",
  "تم إرسال العرض",
  "مقبول",
  "قيد التنفيذ",
  "مكتمل",
  "مغلق",
];
const adminNav = [
  ["/admin", "نظرة عامة", LayoutDashboard, true],
  ["/admin/requests", "طلبات المشاريع", ClipboardList],
  ["/admin/services", "إدارة الخدمات", BriefcaseBusiness],
  ["/admin/portfolio", "إدارة المشاريع", FolderKanban],
  ["/admin/content", "محتوى الموقع", FileText],
  ["/admin/seo", "إدارة SEO", Globe2],
  ["/admin/settings", "الإعدادات", Settings],
] as const;

export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const notify = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(""), 2600);
  };
  return (
    <div className="admin-shell" dir="rtl">
      <aside className={`admin-sidebar ${open ? "open" : ""}`}>
        <div className="admin-brand">
          <Logo />
          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>
        <div className="demo-badge">
          <Sparkles />
          <span>
            <b>وضع العرض التجريبي</b>
            <small>لا توجد مصادقة إنتاجية</small>
          </span>
        </div>
        <nav>
          {adminNav.map(([to, label, Icon, end]) => (
            <NavLink end={end} onClick={() => setOpen(false)} to={to} key={to}>
              <Icon />
              {label}
              <ChevronLeft />
            </NavLink>
          ))}
        </nav>
        <div className="admin-user">
          <span>BT</span>
          <div>
            <b>مدير النظام</b>
            <small>حساب تجريبي</small>
          </div>
          <MoreHorizontal />
        </div>
      </aside>
      <div className="admin-body">
        <header className="admin-topbar">
          <button className="admin-menu" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <div>
            <span className="live-dot" /> النموذج متصل بالحالة المحلية
          </div>
          <div>
            <Link to="/" target="_blank">
              <Eye /> عرض الموقع
            </Link>
            <button>
              <Bell />
            </button>
          </div>
        </header>
        <main className="admin-main">
          <Outlet context={{ notify }} />
        </main>
      </div>
      {toast && (
        <div className="toast">
          <Check />
          {toast}
        </div>
      )}
    </div>
  );
}

function AdminHeading({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <div className="admin-heading">
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {children}
    </div>
  );
}
function useAdmin() {
  return useOutletContext<AdminContext>();
}

export function Dashboard() {
  const { requests, services } = useApp();
  const counts = [
    ["إجمالي الطلبات", requests.length, ClipboardList, "violet"],
    ["طلبات جديدة", requests.filter((r) => r.status === "جديد").length, MessageSquareText, "cyan"],
    [
      "قيد المراجعة",
      requests.filter((r) => r.status === "قيد المراجعة").length,
      Activity,
      "orange",
    ],
    [
      "مشاريع نشطة",
      requests.filter((r) => r.status === "قيد التنفيذ").length,
      CircleGauge,
      "green",
    ],
  ] as const;
  const types = useMemo(
    () =>
      Object.entries(
        requests
          .flatMap((r) => r.types)
          .reduce((a, x) => ({ ...a, [x]: (a[x] || 0) + 1 }), {} as Record<string, number>),
      )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5),
    [requests],
  );
  return (
    <>
      <AdminHeading title="مرحبًا بك في بصمة تك" text="نظرة سريعة على أداء النموذج والطلبات الأخيرة.">
        <span className="data-label">بيانات تجريبية + طلبات محلية</span>
      </AdminHeading>
      <div className="metric-grid">
        {counts.map(([label, value, Icon, color]) => (
          <div className="metric-card" key={label}>
            <span className={color}>
              <Icon />
            </span>
            <div>
              <small>{label}</small>
              <b>{value}</b>
              <i>محسوب من البيانات الحالية</i>
            </div>
          </div>
        ))}
      </div>
      <div className="dashboard-grid">
        <section className="admin-panel trend-panel">
          <div className="panel-head">
            <div>
              <h2>اتجاه طلبات المشاريع</h2>
              <p>عرض توضيحي لآخر 7 أشهر</p>
            </div>
            <TrendingUp />
          </div>
          <div className="trend-chart">
            {[35, 48, 42, 68, 55, 78, 92].map((h, i) => (
              <div key={i}>
                <span style={{ height: `${h}%` }} />
                <small>{["نوف", "ديس", "ينا", "فبر", "مار", "أبر", "ماي"][i]}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-panel">
          <div className="panel-head">
            <div>
              <h2>الخدمات الأكثر طلبًا</h2>
              <p>حسب الطلبات المسجلة</p>
            </div>
            <BarChart3 />
          </div>
          <div className="service-stats">
            {types.length
              ? types.map(([type, count], i) => (
                  <div key={type}>
                    <span>{i + 1}</span>
                    <p>
                      {type}
                      <i>
                        <b style={{ width: `${Math.max(22, count * 25)}%` }} />
                      </i>
                    </p>
                    <strong>{count}</strong>
                  </div>
                ))
              : services.slice(0, 4).map((s, i) => (
                  <div key={s.id}>
                    <span>{i + 1}</span>
                    <p>
                      {s.title}
                      <i>
                        <b style={{ width: `${70 - i * 12}%` }} />
                      </i>
                    </p>
                    <strong>—</strong>
                  </div>
                ))}
          </div>
        </section>
      </div>
      <section className="admin-panel recent-panel">
        <div className="panel-head">
          <div>
            <h2>أحدث الطلبات</h2>
            <p>آخر الطلبات المضافة إلى النظام</p>
          </div>
          <Link to="/admin/requests">
            عرض الكل <ChevronLeft />
          </Link>
        </div>
        <RequestTable requests={requests.slice(0, 5)} />
      </section>
    </>
  );
}

export function RequestsAdmin() {
  const { requests, setRequests } = useApp();
  const { notify } = useAdmin();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("الكل");
  const [selected, setSelected] = useState<ProjectRequest | null>(null);
  const visible = requests.filter(
    (r) =>
      (status === "الكل" || r.status === status) &&
      `${r.id} ${r.clientName} ${r.types.join(" ")}`.toLowerCase().includes(search.toLowerCase()),
  );
  const update = (id: string, patch: Partial<ProjectRequest>) => {
    setRequests((items) => items.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    setSelected((s) => (s?.id === id ? { ...s, ...patch } : s));
    notify("تم تحديث الطلب بنجاح");
  };
  return (
    <>
      <AdminHeading title="طلبات المشاريع" text="راجع الطلبات، حدّث حالتها، وأضف ملاحظات الفريق.">
        <span className="count-chip">{requests.length} طلب</span>
      </AdminHeading>
      <div className="admin-toolbar">
        <label>
          <Search />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث بالاسم أو رقم الطلب..."
          />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>الكل</option>
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="btn btn-outline">
          <SlidersHorizontal /> تصفية
        </button>
      </div>
      <section className="admin-panel table-panel">
        {visible.length ? (
          <RequestTable requests={visible} onSelect={setSelected} />
        ) : (
          <div className="admin-empty">
            <Search />
            <h3>لا توجد نتائج مطابقة</h3>
            <p>جرّب تغيير كلمات البحث أو عوامل التصفية.</p>
          </div>
        )}
      </section>
      {selected && (
        <div className="drawer-backdrop" onClick={() => setSelected(null)}>
          <aside className="request-drawer" onClick={(e) => e.stopPropagation()}>
            <header>
              <div>
                <span>{selected.id}</span>
                <h2>{selected.name}</h2>
              </div>
              <button onClick={() => setSelected(null)}>
                <X />
              </button>
            </header>
            <div className="drawer-body">
              {selected.demo && <div className="demo-notice">هذا طلب تجريبي مبدئي</div>}
              <div className="drawer-client">
                <span>{selected.clientName.slice(0, 1)}</span>
                <div>
                  <b>{selected.clientName}</b>
                  <small>
                    {selected.company || "بدون شركة"} · {selected.email}
                  </small>
                </div>
              </div>
              <div className="drawer-grid">
                <div>
                  <small>نوع المشروع</small>
                  <b>{selected.types.join("، ")}</b>
                </div>
                <div>
                  <small>الميزانية</small>
                  <b>{selected.budget}</b>
                </div>
                <div>
                  <small>المدة</small>
                  <b>{selected.timeline}</b>
                </div>
                <div>
                  <small>تاريخ الإرسال</small>
                  <b>{selected.createdAt}</b>
                </div>
              </div>
              <div className="drawer-section">
                <h3>وصف المشروع</h3>
                <p>{selected.description}</p>
              </div>
              <div className="drawer-section">
                <h3>الخصائص المطلوبة</h3>
                <p>{selected.features}</p>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>الحالة</span>
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      update(selected.id, { status: e.target.value as RequestStatus })
                    }
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>الأولوية</span>
                  <select
                    value={selected.priority}
                    onChange={(e) =>
                      update(selected.id, {
                        priority: e.target.value as ProjectRequest["priority"],
                      })
                    }
                  >
                    <option>عادي</option>
                    <option>مرتفع</option>
                    <option>عاجل</option>
                  </select>
                </label>
              </div>
              <label className="field">
                <span>ملاحظات داخلية</span>
                <textarea
                  rows={5}
                  value={selected.internalNotes}
                  onChange={(e) => setSelected({ ...selected, internalNotes: e.target.value })}
                />
              </label>
              <button
                className="btn btn-primary"
                onClick={() => update(selected.id, { internalNotes: selected.internalNotes })}
              >
                <Save /> حفظ الملاحظات
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function RequestTable({
  requests,
  onSelect,
}: {
  requests: ProjectRequest[];
  onSelect?: (r: ProjectRequest) => void;
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th>نوع المشروع</th>
            <th>الميزانية</th>
            <th>التاريخ</th>
            <th>الحالة</th>
            <th>الأولوية</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r.id} onClick={() => onSelect?.(r)} className={onSelect ? "clickable" : ""}>
              <td>
                <b>{r.id}</b>
                {r.demo && <small> DEMO</small>}
              </td>
              <td>{r.clientName}</td>
              <td>{r.types[0]}</td>
              <td>{r.budget}</td>
              <td>{r.createdAt}</td>
              <td>
                <StatusPill>{r.status}</StatusPill>
              </td>
              <td>
                <span className={`priority ${r.priority}`}>{r.priority}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ServicesAdmin() {
  const { services, setServices } = useApp();
  const { notify } = useAdmin();
  const [editing, setEditing] = useState<Service | null>(null);
  const save = () => {
    if (!editing) return;
    setServices((items) =>
      items.some((s) => s.id === editing.id)
        ? items.map((s) => (s.id === editing.id ? editing : s))
        : [...items, editing],
    );
    setEditing(null);
    notify("تم حفظ الخدمة وتحديث الموقع العام");
  };
  const add = () =>
    setEditing({
      id: `service-${Date.now()}`,
      title: "خدمة جديدة",
      titleEn: "New Service",
      short: "وصف مختصر للخدمة الجديدة.",
      icon: "Code2",
      category: "ويب",
      active: true,
      features: ["ميزة أولى"],
    });
  return (
    <>
      <AdminHeading
        title="إدارة الخدمات"
        text="عدّل الخدمات وترتيبها وحالتها. التغييرات تظهر مباشرة في الموقع العام."
      >
        <button className="btn btn-primary" onClick={add}>
          <Plus /> إضافة خدمة
        </button>
      </AdminHeading>
      <div className="manage-list">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon] || BriefcaseBusiness;
          return (
            <div className="manage-row" key={s.id}>
              <GripVertical />
              <span className="manage-icon">
                <Icon />
              </span>
              <div>
                <b>{s.title}</b>
                <small>
                  {s.category} · {s.features.length} خصائص
                </small>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={s.active}
                  onChange={() => {
                    setServices((items) =>
                      items.map((x) => (x.id === s.id ? { ...x, active: !x.active } : x)),
                    );
                    notify(s.active ? "تم إخفاء الخدمة" : "تم تفعيل الخدمة");
                  }}
                />
                <i />
              </label>
              <button onClick={() => setEditing({ ...s })}>
                <PenLine /> تعديل
              </button>
            </div>
          );
        })}
      </div>
      {editing && (
        <EditModal title="تعديل الخدمة" onClose={() => setEditing(null)} onSave={save}>
          <label className="field">
            <span>العنوان العربي</span>
            <input
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            />
          </label>
          <label className="field">
            <span>العنوان الإنجليزي</span>
            <input
              value={editing.titleEn}
              onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })}
            />
          </label>
          <label className="field">
            <span>الوصف</span>
            <textarea
              rows={4}
              value={editing.short}
              onChange={(e) => setEditing({ ...editing, short: e.target.value })}
            />
          </label>
          <div className="field-row">
            <label className="field">
              <span>الفئة</span>
              <input
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </label>
            <label className="field">
              <span>الأيقونة</span>
              <select
                value={editing.icon}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              >
                {Object.keys(iconMap).map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="field">
            <span>الخصائص (كل ميزة في سطر)</span>
            <textarea
              rows={4}
              value={editing.features.join("\n")}
              onChange={(e) =>
                setEditing({ ...editing, features: e.target.value.split("\n").filter(Boolean) })
              }
            />
          </label>
        </EditModal>
      )}
    </>
  );
}

export function PortfolioAdmin() {
  const { projects, setProjects } = useApp();
  const { notify } = useAdmin();
  const [editing, setEditing] = useState<Project | null>(null);
  const save = () => {
    if (!editing) return;
    setProjects((items) =>
      items.some((p) => p.id === editing.id)
        ? items.map((p) => (p.id === editing.id ? editing : p))
        : [...items, editing],
    );
    setEditing(null);
    notify("تم حفظ المشروع");
  };
  const add = () =>
    setEditing({
      id: `project-${Date.now()}`,
      title: "New Concept",
      titleAr: "مفهوم جديد",
      category: "المواقع الإلكترونية",
      summary: "وصف المشروع التوضيحي.",
      tech: ["React"],
      accent: "#6d5dfc",
      featured: false,
      published: false,
    });
  return (
    <>
      <AdminHeading
        title="إدارة المشاريع"
        text="أضف المفاهيم، عدّل بياناتها، وتحكم في النشر والتمييز."
      >
        <button className="btn btn-primary" onClick={add}>
          <Plus /> مشروع جديد
        </button>
      </AdminHeading>
      <div className="admin-project-grid">
        {projects.map((p) => (
          <div className="admin-project-card" key={p.id}>
            <ProjectVisual compact accent={p.accent} />
            <div>
              <span>{p.category}</span>
              <h3>{p.titleAr}</h3>
              <p>{p.summary}</p>
              <div>
                <StatusPill>{p.published ? "منشور" : "مسودة"}</StatusPill>
                {p.featured && <StatusPill>مميز</StatusPill>}
              </div>
              <button className="btn btn-outline" onClick={() => setEditing({ ...p })}>
                <PenLine /> تعديل المشروع
              </button>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <EditModal title="بيانات المشروع" onClose={() => setEditing(null)} onSave={save}>
          <div className="field-row">
            <label className="field">
              <span>العنوان العربي</span>
              <input
                value={editing.titleAr}
                onChange={(e) => setEditing({ ...editing, titleAr: e.target.value })}
              />
            </label>
            <label className="field">
              <span>العنوان الإنجليزي</span>
              <input
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </label>
          </div>
          <label className="field">
            <span>الوصف</span>
            <textarea
              rows={4}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
            />
          </label>
          <div className="field-row">
            <label className="field">
              <span>الفئة</span>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              >
                {[
                  "المواقع الإلكترونية",
                  "تطبيقات الجوال",
                  "الأنظمة الإدارية",
                  "الذكاء الاصطناعي",
                  "التجارة الإلكترونية",
                  "SaaS",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>لون الهوية</span>
              <input
                type="color"
                value={editing.accent}
                onChange={(e) => setEditing({ ...editing, accent: e.target.value })}
              />
            </label>
          </div>
          <label className="field">
            <span>التقنيات (مفصولة بفاصلة)</span>
            <input
              value={editing.tech.join(", ")}
              onChange={(e) =>
                setEditing({ ...editing, tech: e.target.value.split(",").map((x) => x.trim()) })
              }
            />
          </label>
          <div className="check-row">
            <label>
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />{" "}
              منشور
            </label>
            <label>
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />{" "}
              مشروع مميز
            </label>
          </div>
        </EditModal>
      )}
    </>
  );
}

export function ContentAdmin() {
  const { content, setContent } = useApp();
  const { notify } = useAdmin();
  const [draft, setDraft] = useState(content);
  const save = () => {
    setContent(draft);
    notify("تم نشر تعديلات المحتوى");
  };
  return (
    <>
      <AdminHeading title="محتوى الموقع" text="تحكم في الرسائل الرئيسية وبيانات التواصل والتذييل.">
        <button className="btn btn-primary" onClick={save}>
          <Save /> نشر التعديلات
        </button>
      </AdminHeading>
      <div className="settings-layout">
        <nav className="settings-nav">
          <a className="active">الصفحة الرئيسية</a>
          <a>من نحن</a>
          <a>التواصل</a>
          <a>الأسئلة الشائعة</a>
          <a>التذييل والهوية</a>
        </nav>
        <section className="admin-panel settings-panel">
          <h2>المحتوى الرئيسي</h2>
          <p>تظهر هذه الحقول مباشرة في الواجهة العامة.</p>
          <label className="field">
            <span>عنوان الواجهة الرئيسية</span>
            <textarea
              rows={2}
              value={draft.heroTitle}
              onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
            />
            <small>{draft.heroTitle.length} حرفًا</small>
          </label>
          <label className="field">
            <span>الوصف الرئيسي</span>
            <textarea
              rows={4}
              value={draft.heroDescription}
              onChange={(e) => setDraft({ ...draft, heroDescription: e.target.value })}
            />
          </label>
          <label className="field">
            <span>نبذة «من نحن»</span>
            <textarea
              rows={4}
              value={draft.about}
              onChange={(e) => setDraft({ ...draft, about: e.target.value })}
            />
          </label>
          <label className="field">
            <span>البريد الظاهر في التواصل</span>
            <input
              value={draft.contactEmail}
              placeholder="اتركه فارغًا حتى اعتماد البريد"
              onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
            />
          </label>
          <label className="field">
            <span>عبارة التذييل</span>
            <input
              value={draft.footer}
              onChange={(e) => setDraft({ ...draft, footer: e.target.value })}
            />
          </label>
        </section>
      </div>
    </>
  );
}

export function SeoAdmin() {
  const { notify } = useAdmin();
  const [saved, setSaved] = useState(false);
  return (
    <>
      <AdminHeading
        title="إدارة SEO"
        text="واجهة نموذجية لإعدادات الظهور في محركات البحث والمشاركة الاجتماعية."
      >
        <button
          className="btn btn-primary"
          onClick={() => {
            setSaved(true);
            notify("تم حفظ إعدادات SEO محليًا");
          }}
        >
          <Save /> حفظ الإعدادات
        </button>
      </AdminHeading>
      <div className="settings-layout">
        <nav className="settings-nav">
          <a className="active">الرئيسية</a>
          <a>من نحن</a>
          <a>الخدمات</a>
          <a>المشاريع</a>
          <a>تواصل معنا</a>
        </nav>
        <section className="admin-panel settings-panel">
          <h2>بيانات الصفحة الرئيسية</h2>
          <div className="search-preview">
            <span>BASMA TECH</span>
            <b>بصمة تك | حلول برمجية ومنتجات رقمية</b>
            <p>نحوّل أفكارك إلى مواقع وتطبيقات وأنظمة برمجية مصممة خصيصًا لأهدافك.</p>
          </div>
          <label className="field">
            <span>عنوان الصفحة</span>
            <input defaultValue="بصمة تك | حلول برمجية ومنتجات رقمية" />
          </label>
          <label className="field">
            <span>وصف Meta</span>
            <textarea
              rows={3}
              defaultValue="نحوّل أفكارك إلى مواقع وتطبيقات وأنظمة برمجية مصممة خصيصًا لأهدافك."
            />
          </label>
          <label className="field">
            <span>رابط الصفحة</span>
            <input defaultValue="/" />
          </label>
          <div className="field-row">
            <label className="field">
              <span>عنوان Open Graph</span>
              <input defaultValue="BASMA TECH — نصنع أثرًا رقميًا" />
            </label>
            <label className="field">
              <span>السماح بالفهرسة</span>
              <select defaultValue="yes">
                <option value="yes">نعم، السماح بالفهرسة</option>
                <option>منع الفهرسة</option>
              </select>
            </label>
          </div>
          <label className="upload-box">
            <Palette />
            <b>صورة المشاركة الاجتماعية</b>
            <span>1200 × 630 — واجهة عنصر نائب</span>
          </label>
          {saved && <small className="save-hint">تم الحفظ في جلسة العرض الحالية.</small>}
        </section>
      </div>
    </>
  );
}

export function SettingsAdmin() {
  const { notify } = useAdmin();
  return (
    <>
      <AdminHeading title="الإعدادات" text="إعدادات الهوية والإشعارات والأمان التجريبي.">
        <button className="btn btn-primary" onClick={() => notify("تم حفظ الإعدادات التجريبية")}>
          <Save /> حفظ
        </button>
      </AdminHeading>
      <div className="setting-cards">
        <section className="admin-panel settings-panel">
          <div className="setting-title">
            <Globe2 />
            <div>
              <h2>إعدادات عامة</h2>
              <p>اسم الموقع واللغة الافتراضية.</p>
            </div>
          </div>
          <label className="field">
            <span>اسم العلامة</span>
            <input defaultValue="BASMA TECH | بصمة تك" />
          </label>
          <label className="field">
            <span>اللغة الافتراضية</span>
            <select defaultValue="ar">
              <option value="ar">العربية — RTL</option>
              <option value="en">English — LTR</option>
            </select>
          </label>
        </section>
        <section className="admin-panel settings-panel">
          <div className="setting-title">
            <Palette />
            <div>
              <h2>الهوية والألوان</h2>
              <p>ألوان العلامة المقترحة.</p>
            </div>
          </div>
          <div className="color-settings">
            {[
              ["Midnight", "#071326"],
              ["Electric blue", "#3366ff"],
              ["Violet", "#7457ff"],
              ["Cyan", "#1dd6d0"],
            ].map(([n, c]) => (
              <label key={n}>
                <input type="color" defaultValue={c} />
                <span>
                  {n}
                  <small>{c}</small>
                </span>
              </label>
            ))}
          </div>
        </section>
        <section className="admin-panel settings-panel">
          <div className="setting-title">
            <Bell />
            <div>
              <h2>الإشعارات</h2>
              <p>محاكاة تفضيلات الإشعار.</p>
            </div>
          </div>
          {["طلب مشروع جديد", "تغيير حالة طلب", "استفسار تواصل جديد"].map((x) => (
            <label className="toggle-line" key={x}>
              <span>{x}</span>
              <span className="switch">
                <input type="checkbox" defaultChecked />
                <i />
              </span>
            </label>
          ))}
        </section>
        <section className="admin-panel settings-panel">
          <div className="setting-title">
            <ShieldCheck />
            <div>
              <h2>الأمان التجريبي</h2>
              <p>المصادقة غير مفعلة في هذا النموذج.</p>
            </div>
          </div>
          <div className="security-callout">
            <ShieldCheck />
            <p>
              <b>بيئة عرض فقط</b>
              <span>يجب ربط نظام مصادقة وصلاحيات وقاعدة بيانات قبل الاستخدام الإنتاجي.</span>
            </p>
          </div>
          <button className="btn btn-outline">
            <UserRound /> ملف المدير التجريبي
          </button>
        </section>
      </div>
    </>
  );
}

function EditModal({
  title,
  onClose,
  onSave,
  children,
}: {
  title: string;
  onClose: () => void;
  onSave: () => void;
  children: ReactNode;
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>{title}</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </header>
        <div className="modal-body">{children}</div>
        <footer>
          <button className="btn btn-outline" onClick={onClose}>
            إلغاء
          </button>
          <button className="btn btn-primary" onClick={onSave}>
            <Save /> حفظ التغييرات
          </button>
        </footer>
      </div>
    </div>
  );
}
