import { createBrowserRouter, Link } from "react-router";
import { PublicLayout } from "./components";
import Home from "./pages/Home";
import About from "./pages/About";
import { Services, ServiceDetail } from "./pages/Services";
import { Projects, ProjectDetail } from "./pages/Projects";
import Contact from "./pages/Contact";
import Wizard from "./pages/Wizard";
import {
  AdminLayout,
  ContentAdmin,
  Dashboard,
  PortfolioAdmin,
  RequestsAdmin,
  SeoAdmin,
  ServicesAdmin,
  SettingsAdmin,
} from "./pages/Admin";

function NotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>الصفحة غير موجودة</h1>
      <Link to="/">العودة إلى الرئيسية</Link>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: PublicLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "services/:id", Component: ServiceDetail },
      { path: "projects", Component: Projects },
      { path: "projects/:id", Component: ProjectDetail },
      { path: "contact", Component: Contact },
    ],
  },
  { path: "/start", Component: Wizard },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "requests", Component: RequestsAdmin },
      { path: "services", Component: ServicesAdmin },
      { path: "portfolio", Component: PortfolioAdmin },
      { path: "content", Component: ContentAdmin },
      { path: "seo", Component: SeoAdmin },
      { path: "settings", Component: SettingsAdmin },
    ],
  },
  { path: "*", Component: NotFound },
], { basename: import.meta.env.BASE_URL });
