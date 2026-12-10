import type { Metadata } from "next";
import Link from "next/link";
import { SocialIcon, type SocialIconName } from "@/components/layout/social-icon";
import "./links.css";

export const metadata: Metadata = {
  title: "Aman Jain — Links",
  description: "All of Aman Jain's important links in one place: social profiles, projects and free resources.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Aman Jain — Links",
    description: "Connect with Aman Jain and explore projects, videos and free resources.",
    url: "https://amanmalu.me/links",
    siteName: "Aman Jain",
    type: "website",
  },
};

type LinkIcon = SocialIconName | "home" | "book" | "mail";

type LinkItem = {
  label: string;
  detail: string;
  href: string;
  icon: LinkIcon;
  internal?: boolean;
  newTab?: boolean;
  featured?: boolean;
  eyebrow?: string;
};

const links: LinkItem[] = [
  {
    label: "Instagram",
    detail: "@aman.ja1n · Reels, ideas and updates",
    href: "https://www.instagram.com/aman.ja1n/",
    icon: "instagram",
    newTab: true,
  },
  {
    label: "YouTube",
    detail: "@AmanJain-4 · Videos and explainers",
    href: "https://www.youtube.com/@AmanJain-4",
    icon: "youtube",
    newTab: true,
  },
  {
    label: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/amanmalu/",
    icon: "linkedin",
    newTab: true,
  },
  {
    label: "GitHub",
    detail: "Projects, experiments and code",
    href: "https://github.com/aman482006-beep",
    icon: "github",
    newTab: true,
  },
  {
    label: "Free Resources",
    detail: "Finance resources, CFA material and AI workflows",
    href: "/resources/",
    icon: "book",
    internal: true,
    featured: true,
    eyebrow: "RESOURCE LIBRARY",
  },
  {
    label: "Portfolio Website",
    detail: "My story, projects and everything I build",
    href: "/",
    icon: "home",
    internal: true,
  },
  {
    label: "Email",
    detail: "jain.aman3789@gmail.com",
    href: "mailto:jain.aman3789@gmail.com",
    icon: "mail",
  },
];

function LinkIconMark({ icon }: { icon: LinkIcon }) {
  if (icon === "instagram" || icon === "youtube" || icon === "linkedin" || icon === "github") {
    return <SocialIcon name={icon} />;
  }

  if (icon === "home") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
      </svg>
    );
  }

  if (icon === "book") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
        <path d="M4 6v15m4-14h8m-8 4h8m-8 4h6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LinkCard({ item }: { item: LinkItem }) {
  const content = (
    <>
      <span className={`aj-links-icon aj-links-icon--${item.icon}`} aria-hidden="true">
        <LinkIconMark icon={item.icon} />
      </span>
      <span className="aj-links-copy">
        {item.eyebrow ? <span className="aj-links-eyebrow">{item.eyebrow}</span> : null}
        <strong>{item.label}</strong>
        <span>{item.detail}</span>
      </span>
      <span className="aj-links-arrow" aria-hidden="true">↗</span>
    </>
  );

  const className = `aj-links-card${item.featured ? " aj-links-card--featured" : ""}`;

  if (item.internal) {
    return <Link className={className} href={item.href}>{content}</Link>;
  }

  return (
    <a
      className={className}
      href={item.href}
      target={item.newTab ? "_blank" : undefined}
      rel={item.newTab ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  );
}

export default function LinksPage() {
  return (
    <main id="main" className="aj-links-page">
      <div className="aj-links-shell">
        <header className="aj-links-profile">
          <div className="aj-links-avatar" aria-hidden="true">AJ<span>.</span></div>
          <p className="aj-links-handle">@aman.ja1n</p>
          <h1>Aman Jain</h1>
          <p className="aj-links-intro">Everything I share, make and recommend — in one place.</p>
        </header>

        <nav className="aj-links-list" aria-label="Aman's links">
          {links.map((item) => <LinkCard key={item.label} item={item} />)}
        </nav>

        <p className="aj-links-signoff">amanmalu.me/links</p>
      </div>
    </main>
  );
}
