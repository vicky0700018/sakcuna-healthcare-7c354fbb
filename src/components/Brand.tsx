import { Link } from "@tanstack/react-router";
import { firstItem, useContent } from "./PublicUtils";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark ${compact ? "brand-mark-compact" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M24 13v22M13 24h22" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="5" fill="currentColor"/>
      </svg>
    </span>
  );
}

export function Brand({ light = false }: { light?: boolean }) {
  const { content } = useContent();
  const settings = firstItem(content, "settings");
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="SAKCUNA Healthcare home">
      <BrandMark />
      <span className="brand-copy">
        <strong>{settings.fields["shortName"] || "SAKCUNA"}</strong>
        <small>HEALTHCARE LIMITED</small>
      </span>
    </Link>
  );
}
