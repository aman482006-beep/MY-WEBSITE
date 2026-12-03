import type { Metadata } from "next";
import Link from "next/link";
import { ResumeDownload } from "@/components/sections/resume-download";
import { studentProfile } from "@/data/student-profile";

export const metadata: Metadata = {
  title: "Student Profile & Résumé",
  description: "Education, internships, selected credentials and skills for Aman Jain, BBA Finance & Marketing Analytics student.",
  alternates: { canonical: "/recruiters" },
};

export default function RecruitersPage() {
  return (
    <main id="main" className="aj-inner-page aj-student-resume-page">
      <div className="aj-container">
        <header className="aj-inner-heading aj-student-resume-hero">
          <p className="aj-eyebrow aj-eyebrow-accent">STUDENT PROFILE · RÉSUMÉ</p>
          <h1>Aman Jain</h1>
          <p>{studentProfile.programme} student at {studentProfile.institution}, graduating in {studentProfile.studyPeriod.slice(-4)}. I’m interested in finance, analytics and technology, and enjoy applying what I learn through internships, practical projects and communication.</p>
          <p className="aj-currently-line"><strong>Current focus:</strong> {studentProfile.currentFocus}</p>
          <div className="aj-student-resume-actions">
            <ResumeDownload />
            <a className="aj-button aj-button-outline" href="https://www.linkedin.com/in/amanmalu/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="aj-button aj-button-outline" href="https://github.com/aman482006-beep" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="aj-button aj-button-outline" href="mailto:jain.aman3789@gmail.com">Email <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <div className="aj-student-resume-grid">
          <section className="aj-student-resume-panel" aria-labelledby="resume-education-heading">
            <h2 id="resume-education-heading">Education</h2>
            {studentProfile.education.map((item) => (
              <article className="aj-student-timeline-item" key={item.qualification}>
                <span className="aj-student-timeline-dot" aria-hidden="true" />
                <div className="aj-student-timeline-main">
                  <div className="aj-student-timeline-top"><h3>{item.qualification}</h3><span>{item.period}</span></div>
                  <p className="aj-student-role">{item.institution}</p><p>{item.location} · {item.note}</p>
                </div>
              </article>
            ))}
          </section>
          <section className="aj-student-resume-panel" aria-labelledby="resume-experience-heading">
            <h2 id="resume-experience-heading">Experience</h2>
            {studentProfile.experience.map((item) => (
              <article className="aj-student-timeline-item" key={item.organisation}>
                <span className="aj-student-timeline-dot" aria-hidden="true" />
                <div className="aj-student-timeline-main">
                  <div className="aj-student-timeline-top"><h3>{item.organisation}</h3><span>{item.period}</span></div>
                  <p className="aj-student-role">{item.role}{item.location ? " · " + item.location : ""}</p><p>{item.note}</p>
                </div>
              </article>
            ))}
          </section>
          <section className="aj-student-resume-panel" aria-labelledby="resume-credentials-heading">
            <h2 id="resume-credentials-heading">Credentials &amp; learning</h2>
            <div className="aj-student-credential-list">
              {studentProfile.credentials.map((item) => <div className="aj-student-credential" key={item.name}><span aria-hidden="true">✓</span><div><strong>{item.name}</strong><small>{item.detail}</small></div></div>)}
            </div>
          </section>
          <section className="aj-student-resume-panel" aria-labelledby="resume-skills-heading">
            <h2 id="resume-skills-heading">Skills &amp; tools</h2>
            <div className="aj-student-resume-skill-columns">
              {studentProfile.skills.map((group) => <article key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></article>)}
            </div>
          </section>
          <section className="aj-student-resume-panel aj-student-resume-fullwidth" aria-labelledby="resume-work-heading">
            <h2 id="resume-work-heading">Selected work</h2>
            <p className="aj-heading-subtitle">Explore the projects and work-in-progress labels before drawing conclusions about their status.</p>
            <div className="aj-student-resume-actions">
              <Link className="aj-button aj-button-primary" href="/projects">View projects <span aria-hidden="true">→</span></Link>
              <Link className="aj-button aj-button-outline" href="/creator">Content &amp; communication <span aria-hidden="true">↗</span></Link>
              <Link className="aj-button aj-button-outline" href="/story">More about me <span aria-hidden="true">↗</span></Link>
            </div>
          </section>
        </div>
        <p className="aj-student-resume-footnote">This page is a concise public profile. Detailed responsibilities and confidential work products are not published here.</p>
      </div>
    </main>
  );
}
