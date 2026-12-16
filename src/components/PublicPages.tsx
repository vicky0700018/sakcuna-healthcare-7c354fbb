import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { firstItem, images, publishedItems, useContent } from "../content";
import { Icon } from "./Icon";
import { ContactCta, PageHero, Reveal, SectionHeading, Seo, TextLink } from "./PublicUtils";

export function AboutPage() {
  const { content } = useContent();
  const company = firstItem(content, "company");
  const aboutSections = publishedItems(content, "about");
  const visions = publishedItems(content, "vision");
  const leader = firstItem(content, "leadership");
  const intro = aboutSections[0] ?? firstItem(content, "about");
  const commitment = aboutSections[1] ?? intro;
  const details = [
    ["Company name", company.title], ["CIN", company.fields["cin"]], ["Company type", company.fields["type"]],
    ["Industry", company.fields["industry"]], ["Incorporation date", company.fields["incorporation"]], ["Authorized capital", company.fields["capital"]],
    ["Registrar of Companies", company.fields["roc"]], ["Registered location", `${company.fields["city"]}, ${company.fields["state"]}`],
  ];
  return <>
    <Seo path="/about" />
    <PageHero eyebrow="About Us" title="Purpose, responsibility and a clear direction." description="Get to know the company, corporate values and founding vision behind SAKCUNA HEALTHCARE LIMITED." image={images.laboratory} />
    <section className="section"><div className="container story-grid">
      <Reveal><SectionHeading eyebrow="Company overview" title={intro.title} text={intro.summary} /><p className="body-large">{intro.description}</p><p>{company.description}</p></Reveal>
      <Reveal delay={120} className="story-image"><img src={intro.image || images.laboratory} alt="Representative pharmaceutical company research" loading="lazy" /><span>Representative imagery</span><div className="story-year"><small>Established as a public limited company</small><strong>2026</strong></div></Reveal>
    </div></section>
    <section className="section section-soft"><div className="container"><Reveal><SectionHeading align="center" eyebrow="Vision & mission" title="The principles that shape our direction." /></Reveal><div className="vision-grid">{visions.map((entry, index) => <Reveal key={entry.id} delay={index * 100}><article className="vision-card"><div className="vision-icon"><Icon name={entry.fields["icon"] || "target"} size={30} /></div><span>0{index + 1}</span><h3>{entry.title}</h3><h4>{entry.summary}</h4><p>{entry.description}</p></article></Reveal>)}</div></div></section>
    <section className="section commitment-section"><div className="container commitment-grid">
      <Reveal className="commitment-image"><img src={commitment.image || images.innovation} alt="Representative healthcare innovation" loading="lazy" /></Reveal>
      <Reveal delay={100}><SectionHeading eyebrow="Our commitment" title={commitment.title} text={commitment.summary} /><p className="body-large">{commitment.description}</p><div className="commitment-list">{["Careful and transparent communication", "Quality awareness across every workflow", "Responsible, continuous improvement"].map((text) => <div key={text}><Icon name="check" />{text}</div>)}</div></Reveal>
    </div></section>
    <section className="section section-soft"><div className="container"><Reveal><SectionHeading eyebrow="Business activity" title="Three connected areas of pharmaceutical enterprise." text={company.fields["activity"]} /></Reveal><div className="activity-grid">{[
      { icon: "pill", title: "Pharmaceuticals", text: "Product planning, process definition and responsible pharmaceutical manufacturing approaches." },
      { icon: "flask", title: "Medicinal Chemicals", text: "Material understanding, medicinal chemistry and analytical review as connected disciplines." },
      { icon: "leaf", title: "Botanical Products", text: "Botanical ingredient evaluation, controlled handling and consistency-focused process thinking." },
    ].map((entry, index) => <Reveal key={entry.title} delay={index * 80}><article><Icon name={entry.icon} /><span>0{index + 1}</span><h3>{entry.title}</h3><p>{entry.text}</p></article></Reveal>)}</div></div></section>
    <section className="section corporate-section"><div className="container corporate-grid">
      <Reveal><SectionHeading eyebrow="Corporate information" title="Registration details, clearly presented." text="The following details reflect the company information supplied for this website." /><div className="verified-note"><Icon name="shield" /><p>No certifications, licences or government approvals are claimed on this website without verification.</p></div></Reveal>
      <Reveal delay={100} className="corporate-table-wrap"><dl className="corporate-table">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></Reveal>
    </div></section>
    <section className="section leadership-strip"><div className="container leadership-strip-inner"><Reveal><span className="eyebrow eyebrow-light"><span />Leadership overview</span><h2>{leader.title}</h2><p>{leader.fields["vision"]}</p></Reveal><Reveal delay={100}><Link to="/leadership" className="button button-mint">Meet Our Founder<Icon name="arrow-right" /></Link></Reveal></div></section>
    <ContactCta />
  </>;
}

export function ExpertisePage() {
  const { content } = useContent();
  const expertise = publishedItems(content, "expertise");
  return <>
    <Seo path="/expertise" />
    <PageHero eyebrow="Our Expertise" title="Connected expertise across product and process." description="Explore our approach to pharmaceuticals, medicinal chemicals, botanical products, development, manufacturing and quality." image={images.chemistry} />
    <section className="section expertise-intro"><div className="container"><Reveal><SectionHeading align="center" eyebrow="Business expertise" title="Scientific thinking. Practical pathways." text="These sections describe our business focus and operating approach. Specific products, facilities and credentials are published only after verification." /></Reveal></div></section>
    <section className="expertise-detail-list"><div className="container">{expertise.map((entry, index) => <Reveal key={entry.id}><article className={`expertise-detail ${index % 2 ? "expertise-detail-reverse" : ""}`}>
      <div className="expertise-detail-image"><img src={entry.image} alt={`Representative ${entry.title.toLowerCase()} imagery`} loading="lazy" /><span>Representative imagery</span><div className="expertise-detail-number">0{index + 1}</div></div>
      <div className="expertise-detail-copy"><div className="icon-box"><Icon name={entry.fields["icon"] || "flask"} size={26} /></div><span className="eyebrow"><span />{entry.category}</span><h2>{entry.title}</h2><h3>{entry.summary}</h3><p>{entry.description}</p><ul>{[entry.fields["bullet1"], entry.fields["bullet2"], entry.fields["bullet3"]].filter(Boolean).map((bullet) => <li key={bullet}><Icon name="check" size={17} />{bullet}</li>)}</ul><TextLink to="/contact">Discuss an enquiry</TextLink></div>
    </article></Reveal>)}</div></section>
    <section className="section expertise-note"><div className="container"><div><Icon name="file" /><p><strong>A note on claims</strong>This website does not assert a commercial product list, manufacturing licence, facility accreditation or certification. Administrators can add verified details through the content panel.</p></div></div></section>
    <ContactCta />
  </>;
}

export function ManufacturingPage() {
  const { content } = useContent();
  const steps = publishedItems(content, "manufacturing");
  const quality = publishedItems(content, "quality");
  return <>
    <Seo path="/manufacturing-quality" />
    <PageHero eyebrow="Manufacturing & Quality" title="Control at every stage. Clarity in every record." description="Explore the structured manufacturing and quality philosophy that guides SAKCUNA Healthcare’s corporate direction." image={images.production} />
    <section className="section manufacturing-intro"><div className="container split-heading"><Reveal><SectionHeading eyebrow="Manufacturing process" title="A connected workflow, from raw material to disposition." /></Reveal><Reveal delay={100}><p>Our process model brings material review, production, quality evaluation, packaging and documentation into one visible sequence. It communicates our operating philosophy without implying unverified facilities or approvals.</p></Reveal></div></section>
    <section className="process-section"><div className="container process-timeline">{steps.map((entry, index) => <Reveal key={entry.id} delay={(index % 3) * 70}><article className="process-card"><div className="process-card-top"><span>{entry.fields["step"]}</span><Icon name={index === 0 ? "leaf" : index === 1 ? "flask" : index === 2 ? "factory" : index === 3 ? "research" : index === 4 ? "pill" : "file"} /></div><small>{entry.category}</small><h3>{entry.title}</h3><p>{entry.description}</p><div className="process-line" /></article></Reveal>)}</div></section>
    <section className="section workflow-visual"><div className="container"><Reveal><SectionHeading align="center" eyebrow="Visual workflow" title="One thread of material and information." /></Reveal><Reveal><div className="workflow-diagram">{steps.map((entry, index) => <div className="workflow-node" key={entry.id}><div><span>{entry.fields["step"]}</span><Icon name="check" size={18} /></div><strong>{entry.title}</strong>{index < steps.length - 1 && <Icon className="workflow-arrow" name="arrow-right" />}</div>)}</div></Reveal></div></section>
    <section className="section quality-detail-section"><div className="container quality-detail-list">{quality.map((entry, index) => <Reveal key={entry.id}><article className={`quality-detail ${index % 2 ? "quality-detail-reverse" : ""}`}><div className="quality-detail-copy"><div className="icon-box"><Icon name={entry.fields["icon"] || "shield"} /></div><span className="eyebrow"><span />{entry.category}</span><h2>{entry.title}</h2><h3>{entry.summary}</h3><p>{entry.description}</p></div>{entry.image ? <div className="quality-detail-image"><img src={entry.image} alt={`Representative ${entry.category.toLowerCase()} imagery`} loading="lazy" /><span>Representative imagery</span></div> : <div className="credential-placeholder"><Icon name="file" size={42} /><strong>No unverified credentials displayed</strong><p>Verified certificates and approvals can be entered through Admin → Quality & Compliance.</p></div>}</article></Reveal>)}</div></section>
    <section className="section section-soft"><div className="container"><Reveal><SectionHeading align="center" eyebrow="Handling philosophy" title="Care carried through to the final pack." /></Reveal><div className="handling-grid"><Reveal><img src={images.packaging} alt="Representative pharmaceutical packaging and handling" loading="lazy" /></Reveal><Reveal delay={100}><div className="handling-points">{["Packaging material verification", "Product identity and label reconciliation", "Protected storage and careful handling", "Complete production and quality records"].map((text, index) => <div key={text}><span>0{index + 1}</span><p>{text}</p></div>)}</div></Reveal></div></div></section>
    <ContactCta />
  </>;
}

export function LeadershipPage() {
  const { content } = useContent();
  const leaders = publishedItems(content, "leadership");
  const leader = leaders[0] ?? firstItem(content, "leadership");
  return <>
    <Seo path="/leadership" />
    <PageHero eyebrow="Leadership" title="Founder-led. Purpose-driven." description="Meet the leadership guiding SAKCUNA Healthcare’s founding direction and commitment to responsible growth." image={images.innovation} />
    <section className="section leader-profile-section"><div className="container leader-profile-grid">
      <Reveal className="leader-profile-visual">{leader.image ? <img src={leader.image} alt={`Portrait of ${leader.title}`} loading="lazy" width={700} height={824} /> : <div className="leader-portrait-placeholder"><div className="portrait-pattern" /><span>AD</span><Icon name="users" size={30} /><small>Leadership portrait</small></div>}<div className="leader-profile-caption"><strong>{leader.title}</strong><span>{leader.fields["role"]}</span></div></Reveal>
      <Reveal className="leader-profile-copy" delay={120}><SectionHeading eyebrow="Director & Founder" title={leader.title} text={leader.summary} /><p className="body-large">{leader.description}</p><p>{leader.fields["profile"]}</p><a className="text-link" href={`mailto:${leader.fields["email"]}`}><Icon name="mail" size={17} />{leader.fields["email"]}</a></Reveal>
    </div></section>
    <section className="leader-quote-section"><div className="container"><Reveal><Icon name="quote" size={42} /><blockquote>“{leader.fields["quote"]}”</blockquote><p>{leader.title} • {leader.fields["role"]}</p></Reveal></div></section>
    <section className="section"><div className="container founder-vision-grid"><Reveal><SectionHeading eyebrow="Company vision" title="Building trust through deliberate choices." text={leader.fields["vision"]} /></Reveal><Reveal delay={100}><div className="vision-principles">{[
      { icon: "research", title: "Scientific thinking", text: "Encourage questions, observation and evidence-led refinement." },
      { icon: "shield", title: "Quality awareness", text: "Make responsibility and documentation part of everyday work." },
      { icon: "users", title: "Enduring partnerships", text: "Communicate clearly and build relationships around mutual trust." },
    ].map((entry) => <div key={entry.title}><Icon name={entry.icon} /><span><strong>{entry.title}</strong><p>{entry.text}</p></span></div>)}</div></Reveal></div></section>
    <ContactCta />
  </>;
}

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const emptyForm: EnquiryForm = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactPage() {
  const { content, addItem } = useContent();
  const contact = firstItem(content, "contact");
  const [form, setForm] = useState<EnquiryForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      addItem("enquiries", {
        title: form.subject,
        category: "Website enquiry",
        summary: `${form.name} • ${form.email}`,
        description: form.message,
        image: "",
        status: "New",
        order: 1,
        fields: { ...form },
      });
      setSubmitting(false);
      setSuccess(true);
      setForm(emptyForm);
    }, 450);
  }

  const cards = [
    { icon: "phone", label: "Call our team", value: contact.fields["phone"], href: `tel:${contact.fields["phoneRaw"]}` },
    { icon: "mail", label: "Email us", value: contact.fields["email"], href: `mailto:${contact.fields["email"]}` },
    { icon: "map", label: "Registered location", value: contact.fields["location"], href: contact.fields["mapUrl"] },
  ];
  return <>
    <Seo path="/contact" />
    <PageHero eyebrow="Contact Us" title="Let’s start a meaningful conversation." description="For pharmaceutical manufacturing, product development and partnership enquiries, connect with SAKCUNA Healthcare." image={images.packaging} />
    <section className="section contact-cards-section"><div className="container contact-card-grid">{cards.map((card, index) => <Reveal key={card.label} delay={index * 80}><a href={card.href} target={card.icon === "map" ? "_blank" : undefined} rel={card.icon === "map" ? "noreferrer" : undefined} className="contact-info-card"><div className="icon-box"><Icon name={card.icon} /></div><span>{card.label}</span><strong>{card.value}</strong><Icon name="arrow-up-right" /></a></Reveal>)}</div></section>
    <section className="section contact-form-section"><div className="container contact-form-grid">
      <Reveal className="contact-form-copy"><SectionHeading eyebrow="Business enquiries" title="Tell us what you’re looking to achieve." text="Share a few details and your message will appear immediately in this website’s frontend admin demo." /><div className="contact-company-card"><span>Company</span><strong>{contact.fields["company"]}</strong><dl><div><dt>Director</dt><dd>{contact.fields["director"]}</dd></div><div><dt>Location</dt><dd>{contact.fields["location"]}</dd></div><div><dt>Response</dt><dd>Enquiry review by our team</dd></div></dl></div><div className="demo-disclosure"><Icon name="file" /><p>This demonstration stores enquiries only in this browser. It does not send an email or transmit your message to a server.</p></div></Reveal>
      <Reveal delay={120} className="form-panel-wrap">
        {success ? <div className="form-success" role="status"><div><Icon name="check" size={36} /></div><span>Enquiry submitted</span><h2>Thank you for contacting us.</h2><p>Your message has been saved in the local admin dashboard. In this frontend demo, it has not been emailed.</p><button className="button button-primary" onClick={() => setSuccess(false)}>Send Another Enquiry<Icon name="arrow-right" /></button></div> :
        <form className="enquiry-form" onSubmit={submit}>
          <div className="form-heading"><span>ENQUIRY FORM</span><Icon name="message" /></div>
          <div className="form-row"><label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" autoComplete="name" /></label><label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" autoComplete="email" /></label></div>
          <div className="form-row"><label>Phone<input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Your contact number" autoComplete="tel" /></label><label>Subject<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" /></label></div>
          <label>Message<textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your product, manufacturing or partnership requirement." /></label>
          <button className="button button-primary form-submit" disabled={submitting}>{submitting ? <><span className="spinner" />Submitting Enquiry...</> : <>Submit Enquiry<Icon name="arrow-right" /></>}</button>
          <small>By submitting, you acknowledge this is a frontend demonstration using browser storage.</small>
        </form>}
      </Reveal>
    </div></section>
    <section className="section map-section"><div className="container"><Reveal><SectionHeading eyebrow="Find us" title="Thane, Maharashtra" text="A registered street address has not been supplied. The map links to the verified city and state only." /></Reveal><Reveal><a className="map-placeholder" href={contact.fields["mapUrl"]} target="_blank" rel="noreferrer" aria-label="Open Thane Maharashtra in Google Maps"><div className="map-grid" /><div className="map-road map-road-one" /><div className="map-road map-road-two" /><div className="map-marker"><span><Icon name="map" size={30} /></span><strong>SAKCUNA HEALTHCARE LIMITED</strong><small>Thane, Maharashtra</small></div><div className="map-open">Open in Google Maps<Icon name="external" size={17} /></div></a></Reveal></div></section>
  </>;
}
