import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { Project } from '../data';
import type { Plugin } from '../data-plugins';

const ADMIN_PASSWORD = 'naveen2026';

type AdminState = {
  isAdmin: boolean;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;

  customProjects: Project[];
  customPlugins: Plugin[];

  addProject: (p: Project) => void;
  updateProject: (id: string, p: Project) => void;
  deleteProject: (id: string) => void;

  addPlugin: (p: Plugin) => void;
  updatePlugin: (id: string, p: Plugin) => void;
  deletePlugin: (id: string) => void;
};

const AdminContext = createContext<AdminState | null>(null);
const KEY = 'naveen-admin-data';

type Persisted = {
  projects: Project[];
  plugins: Plugin[];
};

const load = (): Persisted => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { projects: [], plugins: [] };
};

const save = (data: Persisted) => {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [customProjects, setCustomProjects] = useState<Project[]>([]);
  const [customPlugins, setCustomPlugins] = useState<Plugin[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const d = load();
    setCustomProjects(d.projects);
    setCustomPlugins(d.plugins);
    setHydrated(true);
    // Check if admin session exists
    const sess = sessionStorage.getItem('naveen-admin-session');
    if (sess === 'true') setIsAdmin(true);
  }, []);

  useEffect(() => {
    if (hydrated) save({ projects: customProjects, plugins: customPlugins });
  }, [customProjects, customPlugins, hydrated]);

  const loginAdmin = useCallback((password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem('naveen-admin-session', 'true');
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
    sessionStorage.removeItem('naveen-admin-session');
  }, []);

  const addProject = useCallback((p: Project) => setCustomProjects((prev) => [p, ...prev]), []);
  const updateProject = useCallback((id: string, p: Project) => setCustomProjects((prev) => prev.map((x) => (x.id === id ? p : x))), []);
  const deleteProject = useCallback((id: string) => setCustomProjects((prev) => prev.filter((x) => x.id !== id)), []);

  const addPlugin = useCallback((p: Plugin) => setCustomPlugins((prev) => [p, ...prev]), []);
  const updatePlugin = useCallback((id: string, p: Plugin) => setCustomPlugins((prev) => prev.map((x) => (x.id === id ? p : x))), []);
  const deletePlugin = useCallback((id: string) => setCustomPlugins((prev) => prev.filter((x) => x.id !== id)), []);

  if (!hydrated) return null;

  return (
    <AdminContext.Provider value={{ isAdmin, loginAdmin, logoutAdmin, customProjects, customPlugins, addProject, updateProject, deleteProject, addPlugin, updatePlugin, deletePlugin }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
