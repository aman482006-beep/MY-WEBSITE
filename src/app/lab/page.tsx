import type { Metadata } from "next";
import { CuriosityEngine } from "@/components/sections/curiosity-engine";

export const metadata: Metadata = {
  title: "Curiosity Lab",
  description: "An interactive space for connecting interests, testing ideas and exploring questions across finance, technology and creativity.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <main id="main" className="aj-inner-page aj-lab-page">
      <div className="aj-container">
        <header className="aj-inner-heading">
          <p className="aj-eyebrow aj-eyebrow-accent">INTERACTIVE SIDE PROJECT</p>
          <h1>The Curiosity Lab.</h1>
          <p>A place to connect interests, test combinations and turn a question into a small experiment. It now has its own space so the portfolio can stay focused on education, experience and work.</p>
        </header>
      </div>
      <CuriosityEngine />
    </main>
  );
}
