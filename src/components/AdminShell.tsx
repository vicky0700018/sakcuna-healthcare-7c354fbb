import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { moduleConfigs, moduleKeys, useAuth } from "../content";
import type { ModuleKey } from "../content";
import { BrandMark } from "./Brand";
import { Icon } from "./Icon";

const iconByModule: Record<ModuleKey, string> = {
  stats: "dashboard", company: "building", about: "file", vision: "eye", expertise: "flask", manufacturing: "factory",
  quality: "shield", leadership: "users", hero: "image", gallery: "image", contact: "phone", social: "link",
  enquiries: "message", testimonials: "quote", seo: "globe", settings: "settings",
};

export function AdminGate({ children }: { children: ReactNode }) {
  const { authenticated, ready } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (ready && !authenticated) void navigate({ to: "/admin" });
  }, [authenticated, ready, navigate]);
  if (!ready || !authenticated) return <div className="admin-loading"><span className="spinner" /><p>Opening secure demo workspace…</p></div>;
  return children;
}

export function AdminShell({ children }: { children: ReactNode }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => setSidebarOpen(false), [location.pathname]);

  function signOut() {
    logout();
    void navigate({ to: "/admin" });
  }

  return (
    <div className="admin-app">
      {sidebarOpen && <button className="admin-sidebar-backdrop" aria-label="Close admin menu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>
        <div className="admin-brand"><BrandMark compact /><div><strong>SAKCUNA</strong><span>Content Studio</span></div><button onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><Icon name="close" /></button></div>
        <div className="admin-workspace-label">ADMIN WORKSPACE</div>
        <nav className="admin-nav" aria-label="Admin navigation">
          <span className="admin-nav-section">Overview</span>
          <Link to="/admin/dashboard" className="admin-nav-link" activeProps={{ "data-active": "true" }}><Icon name="dashboard" /><span>Dashboard</span></Link>
          <span className="admin-nav-section">Content management</span>
          {moduleKeys.map((key) => <Link key={key} to="/admin/$module" params={{ module: key }} className="admin-nav-link" activeProps={{ "data-active": "true" }}><Icon name={iconByModule[key]} /><span>{moduleConfigs[key].label}</span></Link>)}
        </nav>
        <div className="admin-sidebar-footer"><Link to="/"><Icon name="external" /><span>View public website</span></Link><button onClick={signOut}><Icon name="logout" /><span>Log out</span></button></div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open admin menu"><Icon name="menu" /></button>
          <div className="admin-breadcrumb"><span>SAKCUNA</span><Icon name="chevron-right" size={14} /><strong>{location.pathname === "/admin/dashboard" ? "Dashboard" : "Content Management"}</strong></div>
          <div className="admin-top-actions"><span className="demo-badge"><i />Local demo</span><Link to="/" className="admin-view-site" aria-label="View public website"><Icon name="external" size={18} /></Link><div className="admin-avatar">AD</div></div>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
