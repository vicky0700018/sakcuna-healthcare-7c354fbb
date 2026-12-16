import { Link } from "@tanstack/react-router";
import { images, publishedItems, firstItem, useContent } from "../content";
import { Icon } from "./Icon";
import { AnimatedNumber, ContactCta, Reveal, SectionHeading, Seo, TextLink } from "./PublicUtils";

export function HomePage() {
  const { content } = useContent();
  const hero = firstItem(content, "hero");
  const company = firstItem(content, "company");
  const about = firstItem(content, "about");
  const leader = firstItem(content, "leadership");
  const expertise = publishedItems(content, "expertise").slice(0, 3);
  const stats = publishedItems(content, "stats");
  const testimonials = publishedItems(content, "testimonials");

  return (
    <>
      <Seo path="/" />
      <section className="home-hero">
        <img className="home-hero-image" src={hero.image || images.hero} alt="Representative pharmaceutical cleanroom and manufacturing line" fetchPriority="high" width={1920} height={1080} />
        <div className="home-hero-overlay" />
        <div className="hero-grid-overlay" />
        <div className="container home-hero-content">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" />{hero.fields["eyebrow"]}</div>
            <h1>{hero.title}</h1>
            <p>{hero.description}</p>
            <div className="hero-actions">
              <Link to="/expertise" className="button button-mint">{hero.fields["primaryCta"] || "Explore Our Expertise"}<Icon name="arrow-right" /></Link>
              <Link to="/contact" className="button button-glass">{hero.fields["secondaryCta"] || "Contact Our Team"}<Icon name="arrow-up-right" /></Link>
            </div>
            <div className="hero-note"><Icon name="check" size={17} />{hero.fields["note"]}</div>
          </div>
        </div>
        <div className="hero-side-label">PHARMACEUTICALS <span /> CHEMISTRY <span /> BOTANICALS</div>
        <a className="hero-scroll" href="#introduction" aria-label="Scroll to company introduction"><span>Discover</span><Icon name="chevron-down" /></a>
      </section>

      <section className="expertise-ribbon" aria-label="Business domains">
        <div className="container ribbon-inner">
          <span><Icon name="pill" />Pharmaceuticals</span><i />
          <span><Icon name="flask" />Medicinal Chemistry</span><i />
          <span><Icon name="leaf" />Botanical Products</span><i />
          <span><Icon name="shield" />Quality-first Thinking</span>
        </div>
      </section>

      <section className="section" id="introduction">
        <div className="container split-intro">
          <Reveal className="intro-visual">
            <div className="image-frame">
              <img src={about.image || images.laboratory} alt="Representative pharmaceutical research laboratory" loading="lazy" />
              <div className="image-corner" />
            </div>
            <div className="incorporation-card">
              <span>Incorporated</span>
              <strong>11 AUG</strong>
              <small>2026 • Maharashtra</small>
            </div>
            <span className="representative-label">Representative imagery</span>
          </Reveal>
          <Reveal className="intro-copy" delay={120}>
            <SectionHeading eyebrow="About SAKCUNA Healthcare" title={about.title} text={about.summary} />
            <p className="body-large">{about.description}</p>
            <div className="company-mini-grid">
              <div><Icon name="building" /><span>Company type<strong>{company.fields["type"]}</strong></span></div>
              <div><Icon name="map" /><span>Registered location<strong>{company.fields["city"]}, {company.fields["state"]}</strong></span></div>
            </div>
            <TextLink to="/about">Discover our company</TextLink>
          </Reveal>
        </div>
      </section>

      <section className="section section-soft expertise-home">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Our business expertise" title="Three domains. One quality-focused direction." text="A considered approach to pharmaceutical products, medicinal chemicals and botanical ingredients." /></Reveal>
          <div className="expertise-card-grid">
            {expertise.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 100} className="expertise-card-wrap">
                <article className="expertise-card">
                  <div className="expertise-card-image"><img src={entry.image} alt={`Representative ${entry.title.toLowerCase()} imagery`} loading="lazy" /><span>0{index + 1}</span></div>
                  <div className="expertise-card-body">
                    <div className="icon-box"><Icon name={entry.fields["icon"] || "flask"} size={25} /></div>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                    <TextLink to="/expertise">Explore capability</TextLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-action"><Link to="/expertise" className="button button-outline">View All Expertise<Icon name="arrow-right" /></Link></Reveal>
        </div>
      </section>

      <section className="innovation-section">
        <div className="container innovation-grid">
          <Reveal className="innovation-copy">
            <SectionHeading light eyebrow="Research & innovation" title="Curiosity guided by scientific discipline." text="Our innovation outlook connects careful observation, product understanding and practical process improvement." />
            <div className="innovation-points">
              <div><span>01</span><p><strong>Understand</strong>Define product needs, materials and process questions.</p></div>
              <div><span>02</span><p><strong>Evaluate</strong>Review evidence, observations and opportunities for refinement.</p></div>
              <div><span>03</span><p><strong>Advance</strong>Translate learning into clear, repeatable development pathways.</p></div>
            </div>
            <TextLink to="/expertise" light>Our development approach</TextLink>
          </Reveal>
          <Reveal className="innovation-visual" delay={140}>
            <img src={images.innovation} alt="Representative healthcare research and molecular innovation" loading="lazy" />
            <div className="innovation-caption"><Icon name="research" /><span>Research-led outlook<small>Responsible innovation</small></span></div>
          </Reveal>
        </div>
      </section>

      <section className="section quality-home">
        <div className="container quality-home-grid">
          <Reveal className="quality-home-visual">
            <img src={images.quality} alt="Representative pharmaceutical quality control testing" loading="lazy" />
            <div className="quality-stamp"><Icon name="shield" size={30} /><span>Quality is a process<strong>Not a final checkpoint</strong></span></div>
          </Reveal>
          <Reveal className="quality-home-copy" delay={120}>
            <SectionHeading eyebrow="Manufacturing & quality" title="A structured approach from material to record review." text="We view manufacturing as a connected system of defined stages, clear responsibilities and documented observations." />
            <ol className="mini-process">
              {publishedItems(content, "manufacturing").slice(0, 4).map((entry) => <li key={entry.id}><span>{entry.fields["step"]}</span><div><strong>{entry.title}</strong><p>{entry.summary}</p></div></li>)}
            </ol>
            <TextLink to="/manufacturing-quality">Explore our quality approach</TextLink>
          </Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal><SectionHeading align="center" eyebrow="Why choose us" title="A corporate mindset built around trust." text="Clear thinking and responsible practices guide the way we plan to work with people, products and partners." /></Reveal>
          <div className="why-grid">
            {[
              { icon: "target", title: "Purpose-led Direction", text: "A focused business activity across three connected healthcare product domains." },
              { icon: "shield", title: "Quality Awareness", text: "Quality considered at each decision point, not treated as a final inspection alone." },
              { icon: "research", title: "Scientific Curiosity", text: "Questions, evidence and learning shape our product development outlook." },
              { icon: "users", title: "Transparent Partnerships", text: "Clear communication and responsible relationships guide every business enquiry." },
            ].map((entry, index) => <Reveal key={entry.title} delay={index * 80}><article className="why-card"><span className="why-number">0{index + 1}</span><Icon name={entry.icon} size={28} /><h3>{entry.title}</h3><p>{entry.text}</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((stat, index) => <Reveal key={stat.id} delay={index * 80} className="stat-item"><span className="stat-category">{stat.category}</span><strong><AnimatedNumber value={stat.fields["value"] || "0"} prefix={stat.fields["prefix"] ?? ""} suffix={stat.fields["suffix"] ?? ""} /></strong><p>{stat.title}</p></Reveal>)}
        </div>
      </section>

      {testimonials.length > 0 && <section className="section section-soft"><div className="container"><SectionHeading align="center" eyebrow="Testimonials" title="Words from our partners." /><div className="testimonial-grid">{testimonials.map((entry) => <article className="testimonial-card" key={entry.id}><Icon name="quote" /><p>{entry.fields["quote"] || entry.description}</p><strong>{entry.fields["author"] || entry.title}</strong><span>{entry.fields["role"]}</span></article>)}</div></div></section>}

      <section className="section leadership-home">
        <div className="container leadership-home-grid">
          <Reveal className="leader-monogram-wrap">
            {leader.image ? <img className="leader-photo" src={leader.image} alt={leader.title} loading="lazy" /> : <div className="leader-monogram"><span>AD</span><div className="monogram-ring" /><small>Director & Founder</small></div>}
          </Reveal>
          <Reveal className="leader-home-copy" delay={120}>
            <SectionHeading eyebrow="Leadership" title="A founder-led vision for responsible healthcare." text={leader.summary} />
            <blockquote>“{leader.fields["quote"]}”</blockquote>
            <div className="leader-name"><strong>{leader.title}</strong><span>{leader.fields["role"]}</span></div>
            <TextLink to="/leadership">Meet our leadership</TextLink>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
