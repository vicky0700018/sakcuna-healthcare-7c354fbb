import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { firstItem, useContent } from "../content";
import { Brand } from "./Brand";
import { Icon } from "./Icon";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Expertise", to: "/expertise" },
  { label: "Manufacturing & Quality", to: "/manufacturing-quality" },
  { label: "Leadership", to: "/leadership" },
  { label: "Contact Us", to: "/contact" },
];

export function PublicShell({ children }: { children: ReactNode }) {
  const { content } = useContent();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const contact = firstItem(content, "contact");
  const social = firstItem(content, "social");
  const settings = firstItem(content, "settings");
  const instagram = social.fields["instagram"]?.trim() ?? "";

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const socialLinks = [
    { key: "instagram", label: "Instagram", icon: "instagram" },
    { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
    { key: "facebook", label: "Facebook", icon: "facebook" },
    { key: "x", label: "X", icon: "x" },
  ].filter((entry) => Boolean(social.fields[entry.key]));

  return (
    <div className="public-site">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>{settings.fields["tagline"] || "Science. Quality. Care."}</span>
          <div>
            <a href={`mailto:${contact.fields["email"]}`}><Icon name="mail" size={14} />{contact.fields["email"]}</a>
            <a href={`tel:${contact.fields["phoneRaw"]}`}><Icon name="phone" size={14} />{contact.fields["phone"]}</a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((entry) => (
              <Link key={entry.to} to={entry.to} className="nav-link" activeProps={{ "data-active": "true" }} activeOptions={{ exact: entry.to === "/" }}>{entry.label}</Link>
            ))}
          </nav>
          <Link to="/contact" className="button button-primary header-cta">Enquire Now<Icon name="arrow-up-right" size={17} /></Link>
          <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><Icon name={menuOpen ? "close" : "menu"} size={25} /></button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav container" aria-label="Mobile navigation">
            {navigation.map((entry, index) => (
              <Link key={entry.to} to={entry.to} className="mobile-nav-link" activeProps={{ "data-active": "true" }} activeOptions={{ exact: entry.to === "/" }}><span>0{index + 1}</span>{entry.label}<Icon name="arrow-right" size={18} /></Link>
            ))}
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-intro">
            <Brand light />
            <p>A pharmaceutical manufacturing company with a corporate focus on pharmaceuticals, medicinal chemicals and botanical products.</p>
            <div className="footer-registration"><span>CIN</span>{firstItem(content, "company").fields["cin"]}</div>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {navigation.map((entry) => <li key={entry.to}><Link to={entry.to}>{entry.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3>Our Expertise</h3>
            <ul className="footer-links">
              <li><Link to="/expertise">Pharmaceutical Products</Link></li>
              <li><Link to="/expertise">Medicinal Chemicals</Link></li>
              <li><Link to="/expertise">Botanical Products</Link></li>
              <li><Link to="/manufacturing-quality">Manufacturing Approach</Link></li>
              <li><Link to="/manufacturing-quality">Quality Philosophy</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contact Information</h3>
            <ul className="footer-contact">
              <li><Icon name="map" /><span>{contact.fields["location"]}<small>Registered city and state</small></span></li>
              <li><Icon name="phone" /><a href={`tel:${contact.fields["phoneRaw"]}`}>{contact.fields["phone"]}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${contact.fields["email"]}`}>{contact.fields["email"]}</a></li>
            </ul>
            {socialLinks.length > 0 && <div className="footer-socials">{socialLinks.map((entry) => <a key={entry.key} href={social.fields[entry.key]} target="_blank" rel="noreferrer" aria-label={entry.label}><Icon name={entry.icon} size={18} /></a>)}</div>}
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 {settings.fields["siteName"]}. All rights reserved.</p>
          <Link to="/admin" className="admin-link"><Icon name="settings" size={15} />Admin Login</Link>
          <p className="footer-credit">{settings.fields["footerCredit"]}</p>
        </div>
      </footer>

      <div className="floating-contact" aria-label="Quick contact">
        {instagram ? (
          <a className="floating-button floating-instagram" href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
        ) : (
          <button className="floating-button floating-instagram" aria-label="Instagram" onClick={() => setNotice(settings.fields["instagramNotice"] || "Our verified Instagram link will be available soon.")}><Icon name="instagram" /></button>
        )}
        <a className="floating-button floating-whatsapp" href={`https://wa.me/${contact.fields["whatsapp"] || "917268018664"}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
        <a className="floating-button floating-call" href={`tel:${contact.fields["phoneRaw"] || "+917268018664"}`} aria-label="Call SAKCUNA Healthcare"><Icon name="phone" /></a>
      </div>
      {notice && <div className="site-notice" role="status"><Icon name="instagram" />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notification"><Icon name="close" size={16} /></button></div>}
    </div>
  );
}
