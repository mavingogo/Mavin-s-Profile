// data/profileData.ts
// Single source of truth for the Profile module. Edit here, not in JSX.
//
// `source` marks where each fact comes from:
//   "linkedin" = appears in LinkedIn_Profile.pdf
//   "self"     = you stated it in your brief but it is NOT on LinkedIn yet
// Set `showSelfReported: false` to hide every "self" item until you've
// verified it or added it to LinkedIn.

export type Source = "linkedin" | "self";
export type ViewId = "software" | "data" | "founder";

export interface ProofItem {
  title: string;
  kind: "Role" | "Project" | "Tool";
  detail?: string; // leave empty rather than inventing detail
  href?: string;
  source: Source;
}

export interface ViewConfig {
  id: ViewId;
  label: string;
  headline: string;
  bio: string;
  focus: string[];
  proof: ProofItem[];
}

export interface TimelineItem {
  role: string;
  org: string;
  period?: string;
  location?: string;
  points?: string[];
  source: Source;
}

export interface EducationItem {
  title: string;
  institution: string;
  period?: string;
  note?: string;
  source: Source;
}

export interface CertItem {
  name: string;
  source: Source;
}

export const profile = {
  showSelfReported: true,

  name: "Mavin Opiyo Gogo",
  alias: "Marvin", // shown as "also written Marvin"; set "" to hide
  monogram: "MG",
  location: "Nairobi, Kenya",
  standing: "Year 2 BSc Information Technology, Multimedia University of Kenya",
  status: "Open to Software, AI & Cloud Internships / Consulting",
  vcardTitle: "Data Science Lead | Software Developer",
  vcardOrg: "Multimedia University of Kenya",

  contact: {
    email: "mavingogo065@gmail.com",
    phone: "+254746781552",
  },

  // Empty string = button is hidden. Fill these in.
  links: {
    linkedin: "https://www.linkedin.com/in/mavin-opiyo-gogo-62bbb2346",
    github: "https://github.com/mavingogo", // TODO: https://github.com/<your-username>
    portfolio: "", // TODO: your deployed portfolio URL (used in the vCard)
    resume: "", // TODO: e.g. "/Mavin_Gogo_CV.pdf" placed in /public
  },

  // Word counts: speaker bio = 60, recruiter summary = 150.
  // Third person uses "he"; change if you prefer otherwise.
  bios: {
    speaker:
      "Mavin Opiyo Gogo is a Year 2 BSc Information Technology student at Multimedia University of Kenya, based in Nairobi. He leads data science students at the university and is completing a Cloud and DevOps Engineering internship with Elevvo Pathways. A former PACEmaker International research fellow, he builds scalable web solutions with Python and Django and cares deeply about AI governance.",
    recruiter:
      "I'm Mavin Opiyo Gogo, a Year 2 BSc Information Technology student at Multimedia University of Kenya in Nairobi, specialising in Computer Software Engineering and Data Science. I'm looking for software, AI and cloud internships or consulting work. I currently lead a team of data science students at the university and am a Cloud and DevOps Engineering intern at Elevvo Pathways. I completed a web development boot camp at eMobilis Technology Training Institute and built websites as a self-employed developer, working mainly in Python and Django. Earlier, as a PACEmaker International research fellow in Kisumu County, I partnered with teachers to collect data on students' academic and social lives, identified challenges, and presented them to the organisation. I also completed the Aspire Institute leadership programme and hold certifications including Internet for All and Enterprise AI and Data Architecture for Electoral Processes and Civic Transformation. CV and GitHub are available on request.",
  },

  views: [
    {
      id: "software",
      label: "Software & Cloud Engineer",
      headline: "Web builder moving into cloud and DevOps",
      bio: "Builds web solutions with Python and Django, completed a web development boot camp at eMobilis, and is now an intern in Cloud and DevOps Engineering at Elevvo Pathways.",
      focus: ["Python", "Django", "FastAPI", "Next.js", "React", "Ubuntu Linux", "Docker", "Nginx"],
      proof: [
        { title: "Cloud & DevOps Engineering Intern, Elevvo Pathways", kind: "Role", source: "linkedin" },
        { title: "Website Developer (self-employed)", kind: "Role", detail: "Nov 2025 to Nov 2026", source: "linkedin" },
        { title: "Gogo Enterprise", kind: "Project", source: "self" },
      ],
    },
    {
      id: "data",
      label: "Data Science & AI Lead",
      headline: "Leads data science students at MMU",
      bio: "Leads a team of data science students at Multimedia University of Kenya, with AI policy, governance and regulation among the topics listed as top skills.",
      focus: ["NumPy", "Pandas", "Scikit-learn", "Streamlit", "AI Governance"],
      proof: [
        { title: "Data Science Lead, MMU Tech Community", kind: "Role", detail: "Since Aug 2026", source: "linkedin" },
        { title: "EcoAura", kind: "Project", source: "self" },
        { title: "Urban Accident Predictor", kind: "Project", source: "self" },
      ],
    },
    {
      id: "founder",
      label: "Founder & Builder",
      headline: "Ships web products on his own",
      bio: "Self-employed website developer since November 2025, building and launching web projects end to end.",
      focus: ["M-Pesa Daraja", "WhatsApp business automation", "Web products"],
      proof: [
        { title: "RahisiBiz", kind: "Project", source: "self" },
        { title: "Onyx Tuitions", kind: "Project", source: "self" },
        { title: "EduForAll", kind: "Project", source: "self" },
        { title: "M-Pesa Daraja integrations", kind: "Tool", source: "self" },
        { title: "WhatsApp business automation", kind: "Tool", source: "self" },
      ],
    },
  ] as ViewConfig[],

  experience: [
    {
      role: "Data Science Lead",
      org: "Multimedia University of Kenya (MMU Tech Community)",
      period: "Aug 2026 to present",
      location: "Nairobi County, Kenya",
      points: ["Leading a team of data science students."],
      source: "linkedin",
    },
    {
      role: "Cloud & DevOps Engineering Intern",
      org: "Elevvo Pathways",
      period: "Oct 2026 to present",
      location: "Cairo, Egypt",
      source: "linkedin",
    },
    {
      role: "Campus Ambassador",
      org: "Commonwealth Students' Association",
      source: "self",
    },
    {
      // LinkedIn titles this "Research Fellowship". Align the wording on both.
      role: "Research Fellow",
      org: "PACEmaker International (Nyamasaria Primary School)",
      period: "Mar 2025 to Nov 2025",
      location: "Kisumu County, Kenya",
      points: [
        "Coordinated with teachers during school hours.",
        "Tracked students' exam and schoolwork progress and reported to the manager.",
        "Collected data on students' academic and social lives as a team of two, identified challenges, and presented them for guidance.",
      ],
      source: "linkedin",
    },
  ] as TimelineItem[],

  education: [
    {
      title: "BSc Information Technology, Computer Software Engineering",
      institution: "Multimedia University of Kenya",
      period: "From Aug 2025",
      source: "linkedin",
    },
    {
      title: "Web Development (frontend, backend, web design)",
      institution: "eMobilis Technology Training Institute",
      period: "Oct 2025 to Nov 2026",
      note: "Scholarship",
      source: "linkedin",
    },
    {
      title: "Leadership Program, Educational Leadership and Administration",
      institution: "Aspire Institute",
      period: "Oct 2025 to Jan 2026",
      source: "linkedin",
    },
    {
      title: "Standard Chartered Foundation RISE Programme",
      institution: "Standard Chartered Foundation",
      source: "self",
    },
  ] as EducationItem[],

  certifications: [
    { name: "Internet for All", source: "linkedin" },
    { name: "Employment Ready Certifications", source: "linkedin" },
    {
      name: "Enterprise AI and Data Architecture for Electoral Processes and Civic Transformation",
      source: "linkedin",
    },
    { name: "AWS Cloud Engineering (CLAIM ZERO9)", source: "self" },
    { name: "Universal Acceptance", source: "self" },
    { name: "Cybersecurity", source: "self" },
  ] as CertItem[],
};

export type Profile = typeof profile;
