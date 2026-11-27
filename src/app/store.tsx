import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  initialDemoRequests,
  initialProjects,
  initialServices,
  type Project,
  type ProjectRequest,
  type Service,
} from "./data";

type Content = {
  heroTitle: string;
  heroDescription: string;
  about: string;
  contactEmail: string;
  footer: string;
};

type Store = {
  language: "ar" | "en";
  setLanguage: (value: "ar" | "en") => void;
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  requests: ProjectRequest[];
  setRequests: React.Dispatch<React.SetStateAction<ProjectRequest[]>>;
  content: Content;
  setContent: React.Dispatch<React.SetStateAction<Content>>;
  submitRequest: (
    request: Omit<ProjectRequest, "id" | "createdAt" | "status" | "priority" | "internalNotes">,
  ) => string;
};

const initialContent: Content = {
  heroTitle: "نحوّل أفكارك إلى حلول رقمية تصنع الفرق",
  heroDescription:
    "في بصمة تك، نساعدك على تحويل فكرتك إلى موقع إلكتروني أو تطبيق أو نظام برمجي متكامل، مصمم خصيصًا لاحتياجاتك وأهدافك.",
  about:
    "بصمة تك علامة متخصصة في تحويل التحديات والأفكار إلى منتجات رقمية مدروسة، تجمع بين وضوح التجربة، جودة الهندسة، وقابلية النمو.",
  contactEmail: "",
  footer: "حلول رقمية مصممة لتترك بصمة.",
};

function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

const AppContext = createContext<Store | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = usePersistentState<"ar" | "en">("basma-language", "ar");
  const [services, setServices] = usePersistentState("basma-services", initialServices);
  const [projects, setProjects] = usePersistentState("basma-projects", initialProjects);
  const [requests, setRequests] = usePersistentState("basma-requests", initialDemoRequests);
  const [content, setContent] = usePersistentState("basma-content", initialContent);

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const submitRequest: Store["submitRequest"] = (draft) => {
    const id = `BT-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setRequests((items) => [
      {
        ...draft,
        id,
        createdAt: new Date().toISOString().slice(0, 10),
        status: "جديد",
        priority: "عادي",
        internalNotes: "",
      },
      ...items,
    ]);
    return id;
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      services,
      setServices,
      projects,
      setProjects,
      requests,
      setRequests,
      content,
      setContent,
      submitRequest,
    }),
    [language, services, projects, requests, content],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
