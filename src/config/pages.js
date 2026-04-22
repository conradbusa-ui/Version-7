export const PAGES = {
  HOME: "home",
  BUSINESS: "business-english",
  EMAIL: "email-writing",
  GRAMMAR: "grammar-checker",
  PROFESSIONAL: "professional-writing",
  ABOUT: "about",
  BLOG: "blog",
};

export const TONES = [
  "Natural",
  "Professional",
  "Formal",
  "Friendly",
  "Confident",
  "Concise",
];

export const TOOLS = [
  {
    id: PAGES.BUSINESS,
    title: "Business English",
    desc: "Fix Business English sentences for meetings, reports, and workplace communication.",
    icon: "🏢",
  },
  {
    id: PAGES.EMAIL,
    title: "Email Writing",
    desc: "Improve your English emails for professional workplace communication.",
    icon: "✉️",
  },
  {
    id: PAGES.GRAMMAR,
    title: "Grammar Checker",
    desc: "Fix grammar mistakes instantly and improve sentence structure.",
    icon: "✓",
  },
  {
    id: PAGES.PROFESSIONAL,
    title: "Professional Writing",
    desc: "Improve reports, proposals, and workplace writing.",
    icon: "📄",
  },
];

export const PAGE_CONFIG = {
  [PAGES.HOME]: {
    heading: "Fix My Sentence Instantly with AI",
    subheading:
      "Improve grammar, clarity, and natural English in seconds. Perfect for ESL learners, professionals, and workplace writing.",
    placeholder: "Type or paste your sentence here...",
    button: "Fix My Sentence",
  },
  [PAGES.BUSINESS]: {
    heading: "Fix Business English Sentences with AI",
    subheading:
      "Improve professional writing for meetings, reports, and workplace communication instantly.",
    placeholder: "Paste your business sentence here...",
    button: "Improve My Business English",
  },
  [PAGES.EMAIL]: {
    heading: "Improve Your English Emails with AI",
    subheading:
      "Write professional, clear, and polished English emails instantly.",
    placeholder: "Paste your email here...",
    button: "Improve My Email",
  },
  [PAGES.GRAMMAR]: {
    heading: "Grammar Checker for ESL Students",
    subheading:
      "Fix grammar mistakes instantly and improve sentence structure with AI.",
    placeholder: "Paste your sentence here...",
    button: "Check My Grammar",
  },
  [PAGES.PROFESSIONAL]: {
    heading: "Professional Writing Assistant",
    subheading:
      "Improve reports, proposals, and workplace documents with polished business English.",
    placeholder: "Paste your writing here...",
    button: "Improve My Writing",
  },
};
