import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultContent } from "./defaults";
import { moduleKeys, type ContentItem, type ContentState, type ModuleKey } from "./types";

const STORAGE_KEY = "sakcuna-healthcare-content-v1";
const AUTH_KEY = "sakcuna-demo-admin";

interface ContentContextValue {
  content: ContentState;
  hydrated: boolean;
  addItem: (module: ModuleKey, value: Omit<ContentItem, "id" | "createdAt">) => string;
  updateItem: (module: ModuleKey, id: string, value: Partial<ContentItem>) => void;
  deleteItem: (module: ModuleKey, id: string) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(defaultContent);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ContentState>;
        const merged = { ...defaultContent };
        for (const key of moduleKeys) {
          if (Array.isArray(parsed[key])) merged[key] = parsed[key];
        }
        setContent(merged);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content, hydrated]);

  const value = useMemo<ContentContextValue>(() => ({
    content,
    hydrated,
    addItem: (module, value) => {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      setContent((current) => ({ ...current, [module]: [...current[module], { ...value, id, createdAt }] }));
      return id;
    },
    updateItem: (module, id, value) => {
      setContent((current) => ({
        ...current,
        [module]: current[module].map((entry) => entry.id === id ? { ...entry, ...value } : entry),
      }));
    },
    deleteItem: (module, id) => {
      setContent((current) => ({ ...current, [module]: current[module].filter((entry) => entry.id !== id) }));
    },
    resetContent: () => setContent(defaultContent),
  }), [content, hydrated]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used inside ContentProvider");
  return context;
}

interface AuthContextValue {
  authenticated: boolean;
  ready: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuthenticated(window.sessionStorage.getItem(AUTH_KEY) === "true");
    setReady(true);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    authenticated,
    ready,
    login: (email, password) => {
      const valid = email.trim().toLowerCase() === "admin@sakcunahealthcare.com" && password === "Sakcuna@2026";
      if (valid) {
        window.sessionStorage.setItem(AUTH_KEY, "true");
        setAuthenticated(true);
      }
      return valid;
    },
    logout: () => {
      window.sessionStorage.removeItem(AUTH_KEY);
      setAuthenticated(false);
    },
  }), [authenticated, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
