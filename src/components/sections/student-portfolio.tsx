import Image from "next/image";
import Link from "next/link";
import { StoryPreview } from "@/components/sections/story-experience";
import { ResumeDownload } from "@/components/sections/resume-download";
import { SocialIcon, type SocialIconName } from "@/components/layout/social-icon";
import { studentProfile } from "@/data/student-profile";

const profileImageSrc = process.env.GITHUB_ACTIONS === "true" ? "/MY-WEBSITE/aman-profile-4k.avif" : "/aman-profile.webp";
const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amanmalu/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/aman482006-beep", icon: "github" },
  { label: "YouTube", href: "https://www.youtube.com/@AmanJain-4", icon: "youtube" },
  { label: "Instagram", href: "https://www.instagram.com/aman.ja1n/", icon: "instagram" },
];
const projects = [
  { number: "01", name: "Finance Roast Room", category: "Finance × AI · Open source", description: "An AI-powered debate room that brings different investing perspectives into a structured discussion and produces a decision report.", tags: ["AI agents", "Finance", "Node.js"], image: "/finance-roast-room.webp", imageAlt: "Finance Roast Room project interface", href: "https://github.com/aman482006-beep/Finance-Roast-Room", action: "View project" },
  { number: "02", name: "Fokus", category: "Productivity · Available", description: "A productivity app built around focus sessions, task management, screen-time insights and practical tools.", tags: ["Flutter", "Dart", "Product design"], image: "/fokus/fokus-focus.svg", imageAlt: "Fokus focus timer interface", href: "/work", action: "Explore the case study" },
] as const;

export function StudentPortfolioHome() {
  return (
    <main id="main" className="aj-home aj-student-home">
      <section className="aj-hero aj-student-hero">
        <div className="aj-container aj-hero-grid">
          <div className="aj-hero-copy">
            <p className="aj-eyebrow"><span /> STUDENT PORTFOLIO · FINANCE · ANALYTICS · TECHNOLOGY</p>
            <h1>I’m Aman Jain.<br /><em>Learning by doing.</em><br />Building as I go.</h1>
            <p className="aj-lede">{studentProfile.introduction} I’m currently studying {studentProfile.programme} at {studentProfile.institution}.</p>
            <div className="aj-student-hero-meta" aria-label="Student details">
              <span>{studentProfile.studyPeriod}</span><span>{studentProfile.location}</span><span>Finance &amp; Analytics</span>
            </div>
            <div className="aj-hero-actions">
              <Link href="#experience" className="aj-button aj-button-primary">View my experience <span aria-hidden="true">↓</span></Link>
              <Link href="/projects" className="aj-button aj-button-outline">Explore projects <span aria-hidden="true">↗</span></Link>
              <ResumeDownload compact />
            </div>
            <div className="aj-socials" aria-label="Social links">
              {socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"><span className="aj-social-mark"><SocialIcon name={social.icon} /></span><span>{social.label}</span></a>)}
            </div>
          </div>
          <div className="aj-hero-visual" aria-label="A portrait of Aman Jain">
            <div className="aj-orbit aj-orbit-one" /><div className="aj-orbit aj-orbit-two" />
            <div className="aj-note aj-note-left">Finance<br />Analytics<br />Technology<br />Curiosity…<span aria-hidden="true">↘</span></div>
            <div className="aj-note aj-note-right">Learn it.<br />Try it.<br />Share it. ✳</div>
            <div className="aj-photo-backdrop" />
            <div className="aj-photo-frame"><Image src={profileImageSrc} alt="Portrait of Aman Jain" fill priority sizes="(max-width: 900px) 78vw, 440px" className="aj-profile-image" /></div>
            <div className="aj-note aj-currently-note" aria-label="Student portfolio snapshot"><strong>RIGHT NOW</strong><span>Undergraduate student</span><span>Finance + analytics</span><span>Building practical work</span></div>
            <span className="aj-spark aj-spark-one" aria-hidden="true">〰</span><span className="aj-spark aj-spark-two" aria-hidden="true">✳</span>
          </div>
        </div>
      </section>

      <section className="aj-section aj-student-snapshot" aria-labelledby="snapshot-heading">
        <div className="aj-container">
          <div className="aj-section-topline"><p className="aj-eyebrow" id="snapshot-heading">AT A GLANCE</p><p className="aj-topline-aside">A quick introduction, without the long résumé scroll.</p></div>
          <div className="aj-student-fact-grid">
            <article className="aj-student-fact aj-student-fact-yellow"><span>PROGRAMME</span><strong>{studentProfile.programme}</strong></article>
            <article className="aj-student-fact aj-student-fact-blue"><span>INSTITUTION</span><strong>{studentProfile.institution}</strong></article>
            <article className="aj-student-fact aj-student-fact-pink"><span>GRADUATION</span><strong>{studentProfile.studyPeriod}</strong></article>
            <article className="aj-student-fact aj-student-fact-white"><span>BASED IN</span><strong>{studentProfile.location}</strong></article>
          </div>
        </div>
      </section>

      <section className="aj-section aj-student-experience" id="experience" aria-labelledby="experience-heading">
        <div className="aj-container">
          <div className="aj-section-heading aj-section-heading-inline">
            <div><p className="aj-eyebrow aj-eyebrow-accent">EDUCATION &amp; EXPERIENCE</p><h2 id="experience-heading">Learning in class. Learning on the job.</h2><p className="aj-heading-subtitle">The academic foundation and practical experience behind my interests.</p></div>
            <Link className="aj-text-link" href="/recruiters">Full student profile <span aria-hidden="true">→</span></Link>
          </div>
          <div className="aj-student-experience-grid">
            <article className="aj-student-education-card">
              <span className="aj-student-card-kicker">EDUCATION · 01</span><span className="aj-student-education-icon" aria-hidden="true">✳</span>
              <h3>{studentProfile.education[0].qualification}</h3><p className="aj-student-organisation">{studentProfile.education[0].institution}</p>
              <div className="aj-student-card-meta"><span>{studentProfile.education[0].period}</span><span>{studentProfile.education[0].location}</span></div>
              <p className="aj-student-education-note">{studentProfile.education[0].note}</p>
            </article>
            <div className="aj-student-timeline" aria-label="Internship experience">
              <div className="aj-student-timeline-heading"><span className="aj-student-card-kicker">INTERNSHIPS &amp; EARLIER EXPERIENCE</span><span className="aj-student-timeline-count">04 ENTRIES</span></div>
              {studentProfile.experience.map((item, index) => (
                <article className="aj-student-timeline-item" key={item.organisation}>
                  <span className="aj-student-timeline-dot" aria-hidden="true" />
                  <div className="aj-student-timeline-main">
                    <div className="aj-student-timeline-top"><h3>{item.organisation}</h3><span>{item.period}</span></div>
                    <p className="aj-student-role">{item.role}{item.location ? " · " + item.location : ""}</p><p>{item.note}</p>
                  </div>
                  <span className="aj-student-entry-number">0{index + 1}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="aj-section aj-student-projects" id="selected-work" aria-labelledby="selected-work-heading">
        <div className="aj-container">
          <div className="aj-section-heading aj-section-heading-inline">
            <div><p className="aj-eyebrow aj-eyebrow-accent">SELECTED PROJECTS</p><h2 id="selected-work-heading">A few things I’ve worked on.</h2><p className="aj-heading-subtitle">Practical work gives classroom concepts somewhere to go. Project status is labelled honestly.</p></div>
            <Link className="aj-text-link" href="/projects">View all projects <span aria-hidden="true">→</span></Link>
          </div>
          <div className="aj-student-project-grid">
            {projects.map((project) => (
              <article className="aj-student-project-card" key={project.name}>
                <div className="aj-student-project-art">
                  <Image src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 90vw, 42vw" unoptimized={project.image.endsWith(".svg")} />
                  <span>{project.category}</span>
                </div>
                <div className="aj-student-project-copy">
                  <div className="aj-student-project-top"><span>PROJECT {project.number}</span><span>SELECTED WORK</span></div>
                  <h3>{project.name}</h3><p>{project.description}</p>
                  <div className="aj-project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {project.href.startsWith("http") ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">{project.action} <span aria-hidden="true">↗</span></a>
                  ) : (
                    <Link href={project.href}>{project.action} <span aria-hidden="true">↗</span></Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aj-section aj-student-skills" id="skills" aria-labelledby="skills-heading">
        <div className="aj-container">
          <div className="aj-section-heading"><p className="aj-eyebrow aj-eyebrow-accent">SKILLS &amp; CONTINUOUS LEARNING</p><h2 id="skills-heading">What I’m learning to do well.</h2><p className="aj-heading-subtitle">A mix of finance foundations, practical tools and communication skills.</p></div>
          <div className="aj-student-skills-grid">
            {studentProfile.skills.map((group, index) => (
              <article className="aj-student-skill-card" key={group.title}><span className="aj-student-card-kicker">0{index + 1} / {group.title.toUpperCase()}</span><div className="aj-student-skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></article>
            ))}
            <article className="aj-student-credentials-card">
              <span className="aj-student-card-kicker">CREDENTIALS</span>
              <div className="aj-student-credential-list">
                {studentProfile.credentials.map((credential) => <div className="aj-student-credential" key={credential.name}><span aria-hidden="true">✓</span><div><strong>{credential.name}</strong><small>{credential.detail}</small></div></div>)}
              </div>
            </article>
          </div>
          <p className="aj-student-accuracy-note">Skills describe areas I’ve studied or used; project and experience pages distinguish active builds from finished work.</p>
        </div>
      </section>

      <section className="aj-section aj-student-interests" aria-labelledby="interests-heading">
        <div className="aj-container">
          <div className="aj-section-heading"><p className="aj-eyebrow aj-eyebrow-accent">BEYOND COURSEWORK</p><h2 id="interests-heading">I like to learn in public, too.</h2><p className="aj-heading-subtitle">Creating explainers and exploring ideas are two ways I make learning more practical.</p></div>
          <div className="aj-student-interest-grid">
            <article className="aj-student-interest-card aj-student-interest-peach"><span className="aj-student-card-kicker">CONTENT &amp; COMMUNICATION</span><h3>Finance, explained for people who are still learning.</h3><p>I create finance and AI content, with a focus on making useful ideas easier for students and beginners to understand.</p><Link href="/creator">Explore my content <span aria-hidden="true">↗</span></Link></article>
            <article className="aj-student-interest-card aj-student-interest-blue"><span className="aj-student-card-kicker">INTERACTIVE EXPERIMENTS</span><h3>Questions are a good place to start.</h3><p>The Curiosity Lab is an interactive space for connecting interests, testing ideas and documenting the way I explore a problem.</p><Link href="/lab">Open the Curiosity Lab <span aria-hidden="true">↗</span></Link></article>
          </div>
        </div>
      </section>

      <StoryPreview />

      <section className="aj-section aj-contact-section aj-student-contact" id="contact">
        <div className="aj-container aj-contact-grid">
          <div className="aj-contact-intro"><p className="aj-eyebrow aj-eyebrow-accent">CONTACT</p><h2>Have an opportunity or an interesting problem?</h2><p>I’m open to conversations about internships, projects, collaborations and ideas worth exploring.</p></div>
          <div className="aj-contact-action aj-contact-action-home"><span className="aj-paper-plane" aria-hidden="true">↗</span><a href="mailto:jain.aman3789@gmail.com?subject=Hello%20Aman%20%E2%80%94%20from%20your%20portfolio" className="aj-button aj-button-primary">Get in touch <span aria-hidden="true">→</span></a></div>
          <div className="aj-contact-details"><a href="mailto:jain.aman3789@gmail.com" className="aj-contact-detail"><span aria-hidden="true">✉</span> jain.aman3789@gmail.com</a><p className="aj-contact-detail"><span aria-hidden="true">⌖</span> {studentProfile.location}</p><p className="aj-contact-note">{studentProfile.currentFocus}</p></div>
        </div>
      </section>
    </main>
  );
}
