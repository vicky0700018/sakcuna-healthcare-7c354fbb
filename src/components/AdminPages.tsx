import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { firstItem, images, moduleConfigs, moduleKeys, publishedItems, useAuth, useContent } from "../content";
import type { ContentItem, ContentStatus, ModuleKey } from "../content";
import { BrandMark } from "./Brand";
import { Icon } from "./Icon";
import { AdminGate, AdminShell } from "./AdminShell";

export function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (login(email, password)) {
      void navigate({ to: "/admin/dashboard" });
    } else {
      setError("The email or password does not match the demo credentials below.");
    }
  }

  return <main className="login-page">
    <section className="login-visual">
      <img src={images.hero} alt="Representative pharmaceutical manufacturing cleanroom" fetchPriority="high" width={1200} height={1400} />
      <div className="login-visual-overlay" />
      <Link to="/" className="login-brand"><BrandMark /><span><strong>SAKCUNA</strong><small>HEALTHCARE LIMITED</small></span></Link>
      <div className="login-visual-copy"><span className="eyebrow eyebrow-light"><span />Content Studio</span><h1>One place to shape the company story.</h1><p>Manage corporate content, expertise, imagery, leadership and enquiries through a simple frontend dashboard.</p></div>
      <div className="login-visual-foot"><span>React-powered demo</span><span>No backend connected</span></div>
    </section>
    <section className="login-form-side">
      <div className="login-mobile-brand"><Link to="/"><BrandMark /><strong>SAKCUNA</strong></Link></div>
      <div className="login-form-wrap">
        <span className="login-overline">ADMINISTRATOR ACCESS</span><h2>Welcome back.</h2><p>Sign in to manage the website’s local content.</p>
        <div className="demo-credentials"><div><Icon name="shield" /><span><strong>Demo credentials</strong><small>For this frontend demonstration only</small></span></div><dl><div><dt>Email</dt><dd>admin@sakcunahealthcare.com</dd></div><div><dt>Password</dt><dd>Sakcuna@2026</dd></div></dl><button type="button" onClick={() => { setEmail("admin@sakcunahealthcare.com"); setPassword("Sakcuna@2026"); setError(""); }}><Icon name="pencil" size={16} />Auto Fill Credentials</button></div>
        <form className="login-form" onSubmit={submit}>
          <label>Email address<div className="login-input"><Icon name="mail" size={18} /><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@company.com" autoComplete="username" /></div></label>
          <label>Password<div className="login-input"><Icon name="shield" size={18} /><input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" /><button type="button" onClick={() => setShowPassword((show) => !show)} aria-label={showPassword ? "Hide password" : "Show password"}><Icon name={showPassword ? "eye-off" : "eye"} size={18} /></button></div></label>
          {error && <div className="login-error" role="alert">{error}</div>}
          <button className="button button-primary login-submit">Login to Dashboard<Icon name="arrow-right" /></button>
        </form>
        <Link to="/" className="back-to-site"><Icon name="arrow-right" className="reverse-icon" size={16} />Back to public website</Link>
        <p className="login-security-note"><Icon name="file" size={14} />Demo authentication is stored only for this browser tab. It is not production security.</p>
      </div>
    </section>
  </main>;
}

function AdminPageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="admin-page-heading"><div><span>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

export function AdminDashboardPage() {
  const { content } = useContent();
  const enquiries = content.enquiries;
  const allContent = moduleKeys.filter((key) => key !== "enquiries").flatMap((key) => content[key]);
  const published = allContent.filter((entry) => entry.status === "Published").length;
  const drafts = allContent.filter((entry) => entry.status === "Draft").length;
  const newEnquiries = enquiries.filter((entry) => entry.status === "New").length;
  const cards = [
    { label: "Published entries", value: published, icon: "file", note: "Visible public content", to: "company" },
    { label: "Total enquiries", value: enquiries.length, icon: "message", note: `${newEnquiries} awaiting review`, to: "enquiries" },
    { label: "Draft entries", value: drafts, icon: "pencil", note: "Not shown publicly", to: "about" },
    { label: "Gallery images", value: content.gallery.length, icon: "image", note: "Managed visual assets", to: "gallery" },
  ];
  const quickModules: ModuleKey[] = ["hero", "company", "expertise", "leadership", "gallery", "seo"];
  return <AdminGate><AdminShell>
    <AdminPageHeading eyebrow="OVERVIEW" title="Good morning, Administrator." description="Here is what’s happening across your website’s local content." action={<Link to="/" className="button button-primary"><Icon name="external" size={17} />View Website</Link>} />
    <div className="admin-stat-grid">{cards.map((card) => <Link to="/admin/$module" params={{ module: card.to }} className="admin-stat-card" key={card.label}><div><span>{card.label}</span><strong>{card.value}</strong><small>{card.note}</small></div><div className="admin-stat-icon"><Icon name={card.icon} /></div></Link>)}</div>
    <div className="admin-dashboard-grid">
      <section className="admin-panel recent-enquiries"><div className="admin-panel-heading"><div><h2>Recent enquiries</h2><p>Latest messages from the public contact form</p></div><Link to="/admin/$module" params={{ module: "enquiries" }}>View all<Icon name="arrow-right" size={16} /></Link></div>
        {enquiries.length === 0 ? <div className="admin-empty"><Icon name="message" size={30} /><strong>No enquiries yet</strong><p>Submit the public contact form to see a message here.</p><Link to="/contact">Open contact page</Link></div> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Contact</th><th>Subject</th><th>Status</th><th>Received</th></tr></thead><tbody>{[...enquiries].reverse().slice(0, 5).map((entry) => <tr key={entry.id}><td><strong>{entry.fields["name"]}</strong><small>{entry.fields["email"]}</small></td><td>{entry.title}</td><td><StatusBadge status={entry.status} /></td><td>{new Date(entry.createdAt).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table></div>}
      </section>
      <section className="admin-panel quick-edit"><div className="admin-panel-heading"><div><h2>Quick edit</h2><p>Jump to frequently updated content</p></div></div><div className="quick-edit-grid">{quickModules.map((key) => <Link key={key} to="/admin/$module" params={{ module: key }}><Icon name={key === "hero" || key === "gallery" ? "image" : key === "company" ? "building" : key === "expertise" ? "flask" : key === "leadership" ? "users" : "globe"} /><span>{moduleConfigs[key].label}</span><Icon name="chevron-right" size={16} /></Link>)}</div></section>
    </div>
    <div className="admin-info-banner"><Icon name="shield" /><div><strong>Frontend demonstration</strong><p>Changes are stored in this browser with localStorage and update the public website instantly. No backend, database or live email delivery is connected.</p></div></div>
  </AdminShell></AdminGate>;
}

function StatusBadge({ status }: { status: ContentStatus }) {
  return <span className={`status-badge status-${status.toLowerCase().replace(" ", "-")}`}><i />{status}</span>;
}

type ModalMode = "view" | "edit" | "create" | "delete" | null;

function blankItem(module: ModuleKey, order: number): Omit<ContentItem, "id" | "createdAt"> {
  return { title: "", category: module === "enquiries" ? "Website enquiry" : "Corporate", summary: "", description: "", image: "", status: module === "enquiries" ? "New" : "Published", order, fields: {} };
}

export function AdminModulePage({ module }: { module: ModuleKey }) {
  const { content, addItem, updateItem, deleteItem } = useContent();
  const config = moduleConfigs[module];
  const entries = content[module];
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [mode, setMode] = useState<ModalMode>(null);
  const [selected, setSelected] = useState<ContentItem | null>(null);
  const [draft, setDraft] = useState<Omit<ContentItem, "id" | "createdAt">>(() => blankItem(module, entries.length + 1));
  const statuses: ContentStatus[] = module === "enquiries" ? ["New", "In progress", "Closed"] : ["Published", "Draft"];
  const filtered = entries.filter((entry) => {
    const haystack = `${entry.title} ${entry.category} ${entry.summary} ${entry.description} ${Object.values(entry.fields).join(" ")}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) && (statusFilter === "All" || entry.status === statusFilter);
  }).sort((a, b) => a.order - b.order);

  function openCreate() {
    setSelected(null);
    setDraft(blankItem(module, entries.length + 1));
    setMode("create");
  }
  function openEdit(entry: ContentItem) {
    setSelected(entry);
    const { id: _id, createdAt: _createdAt, ...editable } = entry;
    setDraft({ ...editable, fields: { ...entry.fields } });
    setMode("edit");
  }
  function save(event: FormEvent) {
    event.preventDefault();
    if (mode === "create") addItem(module, draft);
    if (mode === "edit" && selected) updateItem(module, selected.id, draft);
    setMode(null);
  }

  return <AdminGate><AdminShell>
    <AdminPageHeading eyebrow="CONTENT MANAGEMENT" title={config.label} description={config.description} action={<button className="button button-primary" onClick={openCreate}><Icon name="plus" size={18} />Add {config.singular}</button>} />
    <section className="admin-panel module-panel">
      <div className="module-toolbar"><label className="admin-search"><Icon name="search" size={18} /><input aria-label={`Search ${config.label}`} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${config.label.toLowerCase()}...`} /></label><div className="module-filters"><Icon name="filter" size={17} /><select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><span>{filtered.length} {filtered.length === 1 ? "record" : "records"}</span></div></div>
      {filtered.length === 0 ? <div className="admin-empty module-empty"><Icon name={module === "testimonials" ? "quote" : module === "enquiries" ? "message" : "file"} size={34} /><strong>{entries.length === 0 ? `No ${config.label.toLowerCase()} yet` : "No matching records"}</strong><p>{entries.length === 0 ? `Create the first ${config.singular} or submit a public enquiry.` : "Try another search term or status filter."}</p>{entries.length === 0 && module !== "enquiries" && <button onClick={openCreate}>Add {config.singular}</button>}</div> :
      <div className="admin-table-wrap"><table className="admin-table module-table"><thead><tr><th>Record</th><th>Category</th><th>Order</th><th>Status</th><th>Updated</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filtered.map((entry) => <tr key={entry.id}><td><div className="record-cell">{entry.image ? <img src={entry.image} alt="" /> : <span><Icon name={module === "enquiries" ? "message" : "file"} /></span>}<div><strong>{entry.title || "Untitled record"}</strong><small>{entry.summary || entry.fields["email"] || entry.fields["name"] || entry.description || "No summary"}</small></div></div></td><td>{entry.category || "—"}</td><td>{entry.order}</td><td><select className="status-select" aria-label={`Status for ${entry.title}`} value={entry.status} onChange={(e) => updateItem(module, entry.id, { status: e.target.value as ContentStatus })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td><td>{new Date(entry.createdAt).toLocaleDateString("en-IN")}</td><td><div className="record-actions"><button aria-label={`View ${entry.title}`} onClick={() => { setSelected(entry); setMode("view"); }}><Icon name="eye" size={17} /></button><button aria-label={`Edit ${entry.title}`} onClick={() => openEdit(entry)}><Icon name="pencil" size={17} /></button><button className="delete-action" aria-label={`Delete ${entry.title}`} onClick={() => { setSelected(entry); setMode("delete"); }}><Icon name="trash" size={17} /></button></div></td></tr>)}</tbody></table></div>}
    </section>

    {mode && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) setMode(null); }}><div className={`admin-modal ${mode === "view" ? "admin-view-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
      <div className="admin-modal-header"><div><span>{mode === "create" ? "NEW RECORD" : mode === "delete" ? "CONFIRM ACTION" : config.label.toUpperCase()}</span><h2 id="admin-modal-title">{mode === "view" ? selected?.title : mode === "delete" ? `Delete ${config.singular}?` : mode === "create" ? `Add ${config.singular}` : `Edit ${config.singular}`}</h2></div><button onClick={() => setMode(null)} aria-label="Close dialog"><Icon name="close" /></button></div>
      {mode === "view" && selected && <div className="record-view">{selected.image && <img src={selected.image} alt={selected.title} />}<div className="record-view-meta"><StatusBadge status={selected.status} /><span>{selected.category}</span><span>Order {selected.order}</span></div>{selected.summary && <div><label>Summary</label><p>{selected.summary}</p></div>}{selected.description && <div><label>Description</label><p>{selected.description}</p></div>}<dl>{Object.entries(selected.fields).filter(([, value]) => value).map(([key, value]) => <div key={key}><dt>{config.fields.find((field) => field.key === key)?.label || key}</dt><dd>{value}</dd></div>)}</dl><button className="button button-primary" onClick={() => openEdit(selected)}><Icon name="pencil" size={17} />Edit this record</button></div>}
      {(mode === "create" || mode === "edit") && <form className="admin-edit-form" onSubmit={save}>
        <div className="admin-edit-grid"><label>Title<input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label><label>Category<input value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /></label></div>
        <label>Summary<textarea rows={2} value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} /></label>
        <label>Description<textarea rows={4} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
        {module !== "enquiries" && module !== "seo" && module !== "settings" && <label>Image URL<input type="text" value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} placeholder="Paste a verified image URL or leave empty" /></label>}
        {config.fields.map((field) => <label key={field.key}>{field.label}{field.type === "textarea" ? <textarea rows={3} value={draft.fields[field.key] ?? ""} onChange={(e) => setDraft({ ...draft, fields: { ...draft.fields, [field.key]: e.target.value } })} placeholder={field.placeholder} /> : <input type={field.type || "text"} value={draft.fields[field.key] ?? ""} onChange={(e) => setDraft({ ...draft, fields: { ...draft.fields, [field.key]: e.target.value } })} placeholder={field.placeholder} />}</label>)}
        <div className="admin-edit-grid"><label>Status<select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as ContentStatus })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label><label>Display order<input type="number" min={1} value={draft.order} onChange={(e) => setDraft({ ...draft, order: Number(e.target.value) })} /></label></div>
        <div className="admin-modal-actions"><button type="button" className="button button-outline" onClick={() => setMode(null)}>Cancel</button><button className="button button-primary"><Icon name="check" size={17} />{mode === "create" ? "Create record" : "Save changes"}</button></div>
      </form>}
      {mode === "delete" && selected && <div className="delete-confirm"><div className="delete-icon"><Icon name="trash" size={28} /></div><p>Are you sure you want to delete <strong>{selected.title}</strong>? This removes it from the public website and cannot be undone.</p><div className="admin-modal-actions"><button className="button button-outline" onClick={() => setMode(null)}>Cancel</button><button className="button button-danger" onClick={() => { deleteItem(module, selected.id); setMode(null); }}><Icon name="trash" size={17} />Delete record</button></div></div>}
    </div></div>}
  </AdminShell></AdminGate>;
}
