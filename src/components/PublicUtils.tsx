import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useContent, firstItem, publishedItems } from "../content";
import { Icon } from "./Icon";

export { useContent, firstItem, publishedItems };

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset["visible"] = "true";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        node.dataset["visible"] = "true";
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -40px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} data-reveal data-visible="false" className={className} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, align = "left", light = false }: { eyebrow: string; title: string; text?: string | undefined; align?: "left" | "center"; light?: boolean }) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading-center" : ""} ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link to={to} className={`text-link ${light ? "text-link-light" : ""}`}>{children}<Icon name="arrow-right" size={17} /></Link>;
}

export function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return (
    <section className="page-hero">
      <img src={image} alt="Representative pharmaceutical setting" fetchPriority="high" width={1600} height={700} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <span className="eyebrow eyebrow-light"><span />{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-hero-index">SAKCUNA / {eyebrow.toUpperCase()}</div>
    </section>
  );
}

export function Seo({ path }: { path: string }) {
  const { content } = useContent();
  useEffect(() => {
    const record = publishedItems(content, "seo").find((entry) => entry.fields["path"] === path);
    if (!record) return;
    const title = record.fields["metaTitle"];
    const description = record.fields["metaDescription"];
    if (title) document.title = title;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [content, path]);
  return null;
}

export function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: string; prefix?: string; suffix?: string }) {
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (reduce) {
        setDisplay(target);
        return;
      }
      const started = performance.now();
      const tick = (time: number) => {
        const progress = Math.min((time - started) / 1200, 1);
        setDisplay(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="contact-cta-orb contact-cta-orb-one" />
      <div className="contact-cta-orb contact-cta-orb-two" />
      <div className="container contact-cta-inner">
        <Reveal>
          <span className="eyebrow eyebrow-light"><span />Start a conversation</span>
          <h2>Let’s explore what we can build for healthcare, together.</h2>
        </Reveal>
        <Reveal delay={120} className="contact-cta-action">
          <p>Tell us about your product, manufacturing or partnership enquiry.</p>
          <Link to="/contact" className="button button-mint">Contact Our Team<Icon name="arrow-up-right" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
