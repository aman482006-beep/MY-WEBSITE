import { hasResumePdf, resumePdfPath } from "@/data/profile";

const resumeRequestHref = "mailto:jain.aman3789@gmail.com?subject=Request%20for%20Aman%20Jain%27s%20resume&body=Hi%20Aman%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20request%20your%20latest%20resume.%0A%0AThanks.";

export function ResumeDownload({ compact = false }: { compact?: boolean }) {
  const available = hasResumePdf();
  const resumeHref = (process.env.NEXT_PUBLIC_BASE_PATH || "") + resumePdfPath;
  return (
    <div className={compact ? "aj-resume-cta aj-resume-cta-compact" : "aj-resume-cta"}>
      {available ? (
        <a className="aj-button aj-button-primary" href={resumeHref} download>Download résumé (PDF) <span aria-hidden="true">↓</span></a>
      ) : (
        <a className="aj-button aj-button-primary" href={resumeRequestHref}>Request résumé <span aria-hidden="true">↗</span></a>
      )}
    </div>
  );
}
