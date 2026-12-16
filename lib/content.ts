import type { BlogPost, FaqItem, Feature, NavLink, SegmentTile, Stat, Step } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Features", id: "features", href: "/#features" },
  { label: "How it Works", id: "how", href: "/#how" },
  { label: "Pricing", id: "pricing", href: "/#pricing" },
  { label: "Blog", id: "blog", href: "/#blog" },
  { label: "FAQ", id: "faq", href: "/#faq" },
  { label: "Contact", id: "contact", href: "/#contact", opensContact: true },
];

export const features: Feature[] = [
  {
    id: "resume-match",
    audience: "For recruiters",
    title: "AI Resume Match",
    description: "Screens and grades every resume in real time, so you see the strongest candidates first.",
    tags: ["Real-time screening", "Learns from feedback", "Fewer manual errors"],
  },
  {
    id: "career-plugin",
    audience: "For talent operations",
    title: "Career-page Plug-in",
    description: "Connects to your careers page so only qualified resumes reach your inbox.",
    tags: ["Instant candidate feedback", "HR alerts", "No duplicate applications"],
  },
  {
    id: "pipeline",
    audience: "For hiring managers",
    title: "Hiring Pipeline",
    description: "From job description to offer letter, manage every stage in one place.",
    tags: ["Job descriptions", "Custom hiring stages", "Interview scheduling", "Offer letters"],
  },
  {
    id: "portals",
    audience: "For the whole hiring team",
    title: "Candidate & Interviewer Portals",
    description: "Candidates and interviewers get their own logins, with notifications at every step.",
    tags: ["Candidate portal", "Interviewer portal", "Notifications"],
  },
];

export const poweredBy = ["Artificial Intelligence", "Machine Learning", "Natural Language Processing"];

export const steps: Step[] = [
  {
    title: "Define the Role",
    description:
      "Turn your hiring requirements into a clear candidate profile. Set the skills, experience and qualifications that matter for the role.",
    note: "Supported: PDF, DOCX, GH, LinkedIn",
  },
  {
    title: "Let AI Evaluate",
    description:
      "HRTray analyzes resumes against your role requirements to identify relevant skills, experience and career fit.",
    note: "48 dimensions analyzed per candidate",
  },
  {
    title: "Shortlist with Confidence",
    description:
      "Review AI-powered match scores and candidate insights to focus your time on the strongest prospects.",
    note: "Zero keyword fluff. 100% Signal.",
  },
];

export const stats: Stat[] = [
  { value: 70, suffix: "%", label: "Less screening effort" },
  { value: 6, suffix: "×", label: "Faster candidate shortlisting" },
  { value: 94, suffix: "%", label: "Match accuracy" },
];

export const segmentSlides: [SegmentTile, SegmentTile][] = [
  [
    {
      media: { type: "photo", src: "/images/story-1.webp", label: "Hiring Managers", width: 720, height: 525 },
      mediaFirst: true,
      title: "Hiring Managers",
      body: "Review graded resumes and ready shortlists instead of raw applications.",
      tags: ["Fit scores", "Shortlists", "Scheduling"],
    },
    {
      media: { type: "logo" },
      mediaFirst: false,
      title: "◎ See the candidates who fit",
      body: "Spend your time with the strongest matches, with interviews scheduled and notifications sent automatically.",
    },
  ],
  [
    {
      media: { type: "logo" },
      mediaFirst: true,
      title: "Technical Recruiters",
      body: "Let AI screen and grade resumes in real time, so you talk to the right candidates.",
      tags: ["Real-time screening", "No duplicates"],
    },
    {
      media: { type: "photo", src: "/images/story-2.webp", label: "AI Resume Match", width: 720, height: 525 },
      mediaFirst: false,
      title: "◎ Spend less time screening",
      body: "Only qualified resumes reach your inbox from your career page, with no duplicate applications.",
    },
  ],
  [
    {
      media: { type: "photo", src: "/images/card-1.webp", label: "Engineering Leaders", width: 720, height: 525 },
      mediaFirst: true,
      title: "Engineering Leaders",
      body: "Keep every hire consistent, with clear hiring stages and your interview panel in the loop.",
      tags: ["Custom stages", "Interviewer portal"],
    },
    {
      media: { type: "logo" },
      mediaFirst: false,
      title: "◎ Build teams with confidence",
      body: "Candidates are graded against role requirements, so your panel meets the right people.",
    },
  ],
];

export const basicPlan = {
  name: "Basic",
  currency: "₹",
  currencyLabel: "Indian rupees",
  amount: "999",
  suffix: "/-",
  billing: "Billed annually",
  description: "Everything lean teams need to start screening smarter.",
  cta: "Get Started with Basic",
  note: "14-day free trial · No credit card required",
  includedHeading: "What’s included",
  included: [
    "Up to 2 recruiter seats",
    "500 resume passings / month",
    "Standard ATS CSV & PDF parsing",
    "3 active job pipelines concurrently",
    "AI-powered candidate match scores",
    "Shortlisting & candidate insights",
  ],
};

const withBody = (posts: Omit<BlogPost, "body">[]): BlogPost[] => posts.map((p) => ({ ...p, body: p.excerpt }));

/** Fallback posts used when Strapi is not configured. Real article text lives in the CMS. */
export const blogPosts: BlogPost[] = withBody([
  {
    slug: "cut-resume-screening-time",
    image: "/images/blog-screening.svg",
    imageAlt: "Illustration: resume screening time drops from 10 hours to 3 hours, a 70% saving",
    tag: "Screening",
    title: "How to cut resume screening time by 70% without losing signal",
    excerpt:
      "A practical look at replacing keyword filters with role-based scoring, so recruiters review fewer resumes and still find the strongest engineers.",
    date: "2026-11-06",
    dateLabel: "Nov 6, 2026",
    readTime: "6 min read",
  },
  {
    slug: "keyword-vs-semantic-matching",
    image: "/images/blog-semantic.svg",
    imageAlt:
      "Illustration: keyword matching scores two candidates the same, semantic matching ranks real production experience higher",
    tag: "AI Hiring",
    title: "Keyword matching vs. semantic matching: what recruiters should know",
    excerpt:
      "Why “Python” on a resume is not the same as production experience, and how semantic matching reads skills in context.",
    date: "2026-10-29",
    dateLabel: "Oct 29, 2026",
    readTime: "5 min read",
  },
  {
    slug: "fair-explainable-ai-hiring",
    image: "/images/blog-responsible.svg",
    imageAlt: "Illustration: an explainable match score with structured criteria and a human making the final decision",
    tag: "Responsible AI",
    title: "Building a fair, explainable AI-assisted hiring process",
    excerpt:
      "How structured evaluation, transparent match scores and human oversight keep hiring decisions accountable.",
    date: "2026-10-21",
    dateLabel: "Oct 21, 2026",
    readTime: "7 min read",
  },
]);

export const faqs: FaqItem[] = [
  {
    question: "How does HRTray help with candidate screening?",
    answer:
      "HRTray reads each resume against your role profile and scores skills, experience and career fit across dozens of dimensions, so you start with a ranked, explainable shortlist.",
  },
  {
    question: "Does HRTray make hiring decisions for recruiters?",
    answer: "No. HRTray surfaces and explains matches; recruiters and hiring managers always make the final call.",
  },
  {
    question: "Can HRTray handle a large number of applications?",
    answer: "Yes. Teams routinely screen over a thousand applicants within 24 hours of posting a role.",
  },
  {
    question: "How quickly can my team start using HRTray?",
    answer:
      "Most teams are up and running the same day — connect your ATS, define a role, and the first shortlist appears in minutes.",
  },
];

export const bannerHighlights = ["Data Security", "Transparent Matching", "Human Oversight", "Responsible AI"];

export const heroSlides = [
  { src: "/images/slide-1.png", alt: "HRTray interview pipeline: customize hiring flow templates" },
  { src: "/images/slide-2.png", alt: "HRTray job descriptions list with build and upload options" },
  { src: "/images/slide-3.png", alt: "HRTray careers portal: candidate applications and status" },
] as const;
