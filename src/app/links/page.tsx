import type { Metadata } from "next";
import Link from "next/link";
import "./links.css";

export const metadata: Metadata = {
  title: { absolute: "Aman Jain — Find Me Online" },
  description: "Find Aman Jain online, explore his projects and book personalised 1:1 guidance for finance careers, resumes and CHRIST admission prep.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Aman Jain — Find Me Online",
    description: "Socials, projects and personalised 1:1 guidance — explore sessions and book with Aman Jain.",
    url: "https://amanmalu.me/links",
    siteName: "Aman Jain",
    type: "website",
  },
};

type Social = {
  label: string;
  handle: string;
  href: string;
  kind: "instagram" | "youtube" | "linkedin" | "github";
};

const socials: Social[] = [
  { label: "Instagram", handle: "@aman.ja1n", href: "https://www.instagram.com/aman.ja1n/", kind: "instagram" },
  { label: "YouTube", handle: "@AmanJain-4", href: "https://www.youtube.com/@AmanJain-4", kind: "youtube" },
  { label: "LinkedIn", handle: "Let's connect", href: "https://www.linkedin.com/in/amanmalu/", kind: "linkedin" },
  { label: "GitHub", handle: "Projects & experiments", href: "https://github.com/aman482006-beep", kind: "github" },
];

function BrandIcon({ kind }: { kind: Social["kind"] }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="aj-ig-gradient" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB000" />
            <stop offset=".48" stopColor="#F04467" />
            <stop offset="1" stopColor="#8A3FFC" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5.1" fill="none" stroke="url(#aj-ig-gradient)" strokeWidth="2.15" />
        <circle cx="12" cy="12" r="4.15" fill="none" stroke="url(#aj-ig-gradient)" strokeWidth="2.15" />
        <circle cx="17.55" cy="6.55" r="1.35" fill="#F04467" />
      </svg>
    );
  }

  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="#FF0033" d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.53 3.56 12 3.56 12 3.56s-7.53 0-9.39.52A3 3 0 0 0 .5 6.2C0 8.07 0 12 0 12s0 3.93.5 5.8a3 3 0 0 0 2.11 2.12c1.86.52 9.39.52 9.39.52s7.53 0 9.39-.52a3 3 0 0 0 2.11-2.12C24 15.93 24 12 24 12s0-3.93-.5-5.8Z" />
        <path fill="#fff" d="m9.55 15.55 6.27-3.55-6.27-3.55v7.1Z" />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="#0A66C2" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52Z" />
        <path fill="#fff" d="M7.93 18.73H4.98V9.22h2.95v9.51ZM6.45 7.92a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42Zm12.3 10.81H15.8V14.1c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.71H9.56V9.22h2.83v1.3h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.56 1.97 3.56 4.54v5.2Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#171717" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.7 2.62 1.2 3.26.91.1-.73.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function ExploreIcon({ kind }: { kind: "website" | "resources" }) {
  if (kind === "website") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#FFE34F" stroke="#171717" strokeWidth="3" />
        <path d="M12 47 25 17h6l13 30h-7l-3-7H22l-3 7zm12.5-13h6L27.5 25zM39 18h7v29h-7z" fill="#171717" />
        <circle cx="52" cy="46" r="4" fill="#F15B37" stroke="#171717" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#45DCA3" stroke="#171717" strokeWidth="3" />
      <path d="M15 17h15a7 7 0 0 1 7 7v25H22a7 7 0 0 0-7 7V17Z" fill="#fff" stroke="#171717" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M49 17H34a7 7 0 0 0-7 7v25h15a7 7 0 0 1 7 7V17Z" fill="#fff" stroke="#171717" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 25v22" stroke="#171717" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M20 28h8m8 0h8M20 35h8m8 0h8" stroke="#2854E8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SocialCard({ item }: { item: Social }) {
  return (
    <a
      className={`aj-links-social aj-links-social--${item.kind}`}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.label} — ${item.handle}`}
    >
      <span className="aj-links-social-logo"><BrandIcon kind={item.kind} /></span>
      <span className="aj-links-link-copy">
        <strong>{item.label}</strong>
        <span>{item.handle}</span>
      </span>
      <span className="aj-links-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function ExploreCard({ href, label, detail, kind }: { href: string; label: string; detail: string; kind: "website" | "resources" }) {
  return (
    <Link className={`aj-links-explore aj-links-explore--${kind}`} href={href}>
      <span className="aj-links-explore-logo"><ExploreIcon kind={kind} /></span>
      <span className="aj-links-link-copy">
        <strong>{label}</strong>
        <span>{detail}</span>
      </span>
      <span className="aj-links-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

export default function LinksPage() {
  return (
    <main id="main" className="aj-links-page">
      <div className="aj-links-shell">
        <div className="aj-links-topline">
          <span className="aj-links-wordmark"><span>AJ</span><i>.</i></span>
          <span className="aj-links-topline-label">ONE PLACE. ALL MY LINKS.</span>
          <span className="aj-links-live"><i /> ONLINE</span>
        </div>

        <header className="aj-links-hero">
          <div className="aj-links-hero-copy">
            <span className="aj-links-kicker"><i /> GOOD TO SEE YOU HERE</span>
            <h1>Aman Jain<span>.</span></h1>
            <p>Find me around the internet.</p>
          </div>
          <div className="aj-links-hero-art" aria-hidden="true">
            <div className="aj-links-orbit aj-links-orbit--one" />
            <div className="aj-links-orbit aj-links-orbit--two" />
            <div className="aj-links-sun"><span>AJ</span></div>
            <div className="aj-links-spark aj-links-spark--one">✦</div>
            <div className="aj-links-spark aj-links-spark--two">✦</div>
            <div className="aj-links-spark aj-links-spark--three">✧</div>
          </div>
          <span className="aj-links-hero-corner" aria-hidden="true">↗</span>
        </header>

        <section className="aj-links-booking" aria-labelledby="aj-links-booking-heading">
          <div className="aj-links-booking-top">
            <div className="aj-links-booking-copy">
              <span className="aj-links-section-kicker">YOUR NEXT STEP STARTS WITH A CONVERSATION</span>
              <h2 id="aj-links-booking-heading">Let’s figure out<br /><em>what’s next for you.</em></h2>
              <p>Confused about finance careers, your resume or the CHRIST selection process? Get practical, one-to-one guidance based on real student experience — focused on your questions and your next move.</p>
              <a className="aj-links-booking-cta" href="https://topmate.io/aman.ja1n" target="_blank" rel="noopener noreferrer">
                Find your session <span aria-hidden="true">↗</span>
              </a>
              <span className="aj-links-booking-note">Personalised 1:1 calls · Clear next steps · Student-friendly</span>
            </div>
            <div className="aj-links-booking-stamp" aria-hidden="true">
              <span>LET'S</span><strong>TALK</strong><i>✳</i>
            </div>
          </div>
          <div className="aj-links-booking-services" aria-label="Available consultation sessions">
            <a href="https://topmate.io/aman.ja1n/2452350" target="_blank" rel="noopener noreferrer" className="aj-links-service">
              <span className="aj-links-service-number">01</span>
              <span className="aj-links-service-copy"><strong>Resume & LinkedIn Audit</strong><small>Make your profile clearer, sharper and more relevant for finance roles.</small><span className="aj-links-service-duration">30-minute 1:1 session</span></span>
              <span className="aj-links-service-price">₹299 ↗</span>
            </a>
            <a href="https://topmate.io/aman.ja1n/2452358" target="_blank" rel="noopener noreferrer" className="aj-links-service">
              <span className="aj-links-service-number">02</span>
              <span className="aj-links-service-copy"><strong>CHRIST Admission Prep</strong><small>Understand the process, prepare your answers and walk in with a plan.</small><span className="aj-links-service-duration">45-minute 1:1 session</span></span>
              <span className="aj-links-service-price">₹499 ↗</span>
            </a>
            <a href="https://topmate.io/aman.ja1n/2452268" target="_blank" rel="noopener noreferrer" className="aj-links-service">
              <span className="aj-links-service-number">03</span>
              <span className="aj-links-service-copy"><strong>Finance Career Roadmap</strong><small>Map out skills, certifications and practical steps towards your target role.</small><span className="aj-links-service-duration">45-minute 1:1 session</span></span>
              <span className="aj-links-service-price">₹499 ↗</span>
            </a>
          </div>
        </section>

        <section className="aj-links-section" aria-labelledby="aj-links-social-heading">
          <div className="aj-links-section-heading">
            <div>
              <span className="aj-links-section-kicker">STAY IN THE LOOP</span>
              <h2 id="aj-links-social-heading">Socials<span>.</span></h2>
            </div>
            <span className="aj-links-section-count">01 — 04</span>
          </div>
          <nav className="aj-links-social-grid" aria-label="Social media links">
            {socials.map((item) => <SocialCard key={item.kind} item={item} />)}
          </nav>
        </section>


        <section className="aj-links-section aj-links-section--explore" aria-labelledby="aj-links-explore-heading">
          <div className="aj-links-section-heading aj-links-section-heading--compact">
            <div>
              <span className="aj-links-section-kicker">MORE TO EXPLORE</span>
              <h2 id="aj-links-explore-heading">Explore<span>.</span></h2>
            </div>
            <span className="aj-links-section-count">06 — 07</span>
          </div>
          <div className="aj-links-explore-grid">
            <ExploreCard href="/" label="Personal Website" detail="My corner of the internet" kind="website" />
            <ExploreCard href="/resources/" label="Free Resources" detail="Tools, templates & useful finds" kind="resources" />
          </div>
        </section>

        <footer className="aj-links-footer">
          <span>MADE WITH CURIOSITY</span>
          <span className="aj-links-footer-mark">AJ<i>.</i></span>
          <span>AMANMALU.ME/LINKS</span>
        </footer>
      </div>
    </main>
  );
}
