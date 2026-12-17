export const site = {
  name: "AI Forward Deployed Engineer Program",
  shortName: "FDE Program",
  url: "https://sot.upgrad.com/courses/fde",
  title:
    "AI Forward Deployed Engineer Program | upGrad School of Technology with Vishwa Mohan",
  description:
    "Learn to take AI from prototype to production. The AI Forward Deployed Engineer Program by upGrad School of Technology with Vishwa Mohan covers LLMs, RAG, agents, MCP, deployment, system design and the FDE craft. Free on YouTube; full platform access for ₹99.",
  org: {
    name: "upGrad School of Technology",
    url: "https://sot.upgrad.com",
    logo: "/images/upgrad-sot-logo.webp",
    sameAs: [
      "https://www.youtube.com/@upGradSchoolofTechnology",
      "https://www.linkedin.com/company/upgrad-school-of-technology/",
    ],
  },
  mentor: {
    name: "Vishwa Mohan",
    role: "Founder & CEO, upGrad School of Technology",
    linkedin: "https://www.linkedin.com/in/vishwa-mohan/",
  },
} as const;

export const navLinks = [
  { label: "Why FDE", href: "#why-fde" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Projects", href: "#projects" },
  { label: "Mentor", href: "#mentor" },
  { label: "FAQ", href: "#faq" },
] as const;

export const applyHref = "#apply";

/** Course intro video, hosted on Google Drive (same file the live site embeds). */
export const introVideo = {
  driveId: "1HN10C_eeNBpnXd2XtVwLHVymJGY_mOiG",
  title: "AI Forward Deployed Engineer Program: course intro with Vishwa Mohan",
};

/** Free course on YouTube (FDE Full Course by Vishwa Mohan). */
export const youtube = {
  channel: "https://www.youtube.com/@upGrad_edu",
  lecture1: "https://www.youtube.com/watch?v=OXTF9gkoZnY",
  lecture7: "https://www.youtube.com/watch?v=HRdd7wss1Xg",
};

/** Where the ₹99 platform purchase starts (next section on the page). */
export const unlockHref = "#why-paid";
