export const studentProfile = {
  name: "Rahul Dua",
  programme: "BBA (Finance & Marketing Analytics)",
  institution: "CHRIST (Deemed to be University)",
  studyPeriod: "2024–2027",
  location: "Bengaluru, India",
  introduction: "I’m an undergraduate student interested in finance, analytics and technology. I like connecting what I learn in class to practical questions through internships, projects and clear communication.",
  currentFocus: "Exploring opportunities across finance, fintech, wealth management, valuation and business analysis.",
  education: [{ qualification: "BBA (Finance & Marketing Analytics)", institution: "CHRIST (Deemed to be University)", period: "2024–2027", location: "Bengaluru, India", note: "Undergraduate programme" }],
  experience: [
    { organisation: "Nuvama Wealth", role: "Finance Intern", period: "Jul 2026 – Aug 2026", location: "Bengaluru", note: "Finance internship experience in a wealth-management environment." },
    { organisation: "DAGAS", role: "Finance Intern", period: "Apr 2026 – Jul 2026", location: "Bengaluru", note: "Finance internship experience with a tyre business." },
    { organisation: "D. E. Shaw FinRes", role: "Internship", period: "Earlier experience", location: "", note: "Additional exposure to financial research." },
    { organisation: "Unified Mentor", role: "Data Analyst Intern", period: "Earlier experience", location: "Remote", note: "Earlier remote data-analysis internship." }
  ],
  credentials: [
    { name: "CFA Program", detail: "Passed Level I · Level II candidate" },
    { name: "NISM Series VIII", detail: "Equity Derivatives Certification" },
    { name: "NISM Series XV", detail: "Research Analyst Certification" }
  ],
  skills: [
    { title: "Finance & analysis", items: ["Financial analysis", "Valuation fundamentals", "Financial modelling", "Financial markets"] },
    { title: "Tools", items: ["Microsoft Excel", "Canva", "DaVinci Resolve"] },
    { title: "Communication & making", items: ["Research-led content", "Video editing", "Explaining complex ideas"] }
  ]
} as const;
