import type { Metadata } from "next";
import Link from "next/link";
import { SocialIcon, type SocialIconName } from "@/components/layout/social-icon";
import "./links.css";

export const metadata: Metadata = {
  title: "Aman Jain — Links",
  description: "Aman Jain's social profiles, personal website and free resources.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Aman Jain — Links",
    description: "Find Aman Jain online and explore free resources.",
    url: "https://amanmalu.me/links",
    siteName: "Aman Jain",
    type: "website",
  },
};

type LinkIcon = SocialIconName | "globe" | "book";

type LinkItem = {
  label: string;
  href: string;
  icon: LinkIcon;
  tone: "instagram" | "youtube" | "linkedin" | "github" | "website" | "resources";
  internal?: boolean;
  newTab?: boolean;
};

const links: LinkItem[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/aman.ja1n/",
    icon: "instagram",
    tone: "instagram",
    newTab: true,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AmanJain-4",
    icon: "youtube",
    tone: "youtube",
    newTab: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amanmalu/",
    icon: "linkedin",
    tone: "linkedin",
    newTab: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/aman482006-beep",
    icon: "github",
    tone: "github",
    newTab: true,
  },
  {
    label: "Personal Website",
    href: "/",
    icon: "globe",
    tone: "website",
    internal: true,
  },
  {
    label: "Free Resources",
    href: "/resources/",
    icon: "book",
    tone: "resources",
    internal: true,
  },
];

function LinkIconMark({ icon }: { icon: LinkIcon }) {
  if (icon === "instagram" || icon === "youtube" || icon === "linkedin" || icon === "github") {
    return <SocialIcon name={icon} />;
  }

  if (icon === "globe") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M4 6v15m4-14h8m-8 4h8m-8 4h6" />
    </svg>
  );
}

function LinkCard({ item }: { item: LinkItem }) {
  const content = (
    <>
      <span className={`aj-links-icon aj-links-icon--${item.tone}`} aria-hidden="true">
        <LinkIconMark icon={item.icon} />
      </span>
      <strong>{item.label}</strong>
      <span className="aj-links-arrow" aria-hidden="true">↗</span>
    </>
  );

  const className = `aj-links-card aj-links-card--${item.tone}`;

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
          <div className="aj-links-avatar" aria-hidden="true">AJ</div>
          <h1>Aman Jain</h1>
        </header>

        <nav className="aj-links-list" aria-label="Aman's links">
          {links.map((item) => <LinkCard key={item.label} item={item} />)}
        </nav>
      </div>
    </main>
  );
}
