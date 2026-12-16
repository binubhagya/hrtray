export const site = {
  name: "HRTray",
  title: "HRTray – Intelligent Hiring",
  description:
    "HRTray uses AI to understand your roles, screen candidates and surface the people who best match, so your team spends less time reviewing resumes and more time making great hires.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hrtray.com",
  twitterHandle: "@HRTrayTool",
  legalName: "HRTray AI Inc.",
  poweredBy: "Calpine I & T Solutions",
  social: {
    facebook: "https://www.facebook.com/hrtraytool",
    linkedin: "https://in.linkedin.com/company/hrtraytool/",
    x: "https://twitter.com/HRTrayTool/",
    instagram: "https://www.instagram.com/hrtraytool?igsh=Z2xna2t6OWZmc20w",
  },
} as const;
