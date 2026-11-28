/**
 * Edit these before you share the site. Every CTA reads from here.
 */
export const site = {
  displayName: "Ashwini Kumar",
  brand: "Ashwini Kumar",
  role: "Freelance AI and automation developer",
  email: "ashwin.17tha@outlook.com",
  emailAlt: "ashwin.17tha@gmail.com",
  /** Digits only, country code included */
  whatsapp: "918792124129",
  linkedin: "https://www.linkedin.com/in/ashwini-kumar-318362148/",
  github: "https://github.com/ashwinikumar95",
  playwrightRepo: "https://github.com/ashwinikumar95/enterprise-playwright",
  playwrightCi: "https://github.com/ashwinikumar95/enterprise-playwright/actions",
  location: "India",
} as const;

export function whatsappHref(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Hi Ashwini, I saw your portfolio. I need help with a chatbot or Playwright automation project.",
  );
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

export const packages = [
  {
    id: "rag",
    name: "RAG chatbot",
    blurb:
      "A chatbot that answers from your PDFs, docs, or website so support and sales stop repeating the same FAQs.",
    price: "From ₹8,000",
    delivery: "3 to 7 days",
    outcomes: [
      "Answers grounded in your own content",
      "Simple web embed or shareable link",
      "One revision round included",
    ],
  },
  {
    id: "playwright",
    name: "Playwright Automation Setup Pilot",
    blurb:
      "Framework setup for 5–10 agreed critical user journeys, with CI execution, Allure reporting, and handover.",
    price: "From ₹5,000",
    delivery: "Scoped after the brief",
    outcomes: [
      "Reusable Playwright + TypeScript framework",
      "Auth/session automation and Page Object Model fixtures",
      "GitHub Actions CI runs plus Allure reports",
      "Source and handover notes your team can extend",
    ],
  },
  {
    id: "web",
    name: "Small web app",
    blurb:
      "Landing pages, forms with a backend, or focused CRUD apps when you need something live fast.",
    price: "From ₹7,000",
    delivery: "3 to 7 days",
    outcomes: [
      "Mobile ready layout",
      "Deployed on Vercel or your host",
      "Source code owned by you",
    ],
  },
] as const;

/**
 * Selected work must only list projects with real, non-placeholder evidence.
 * RAG / workflow packages above are service offers; public visual proof for those
 * is deferred until genuine screenshots exist (see public/work/CAPTURE.md).
 */
export const projects = [
  {
    slug: "playwright",
    name: "Playwright automation framework",
    stack: "Playwright, TypeScript, GitHub Actions, Allure",
    summary:
      "Reusable multi-app framework with auth/storage-state projects, Page Object Model fixtures, CSV-driven cases, and CI.",
    outcome:
      "Verified smoke against local demo apps: Automation Demo 8 passed, Support Desk 7 passed. Public repo with green GitHub Actions; Allure reports captured from those runs.",
    proofLinks: [
      { label: "Public GitHub repo", href: site.playwrightRepo },
      { label: "GitHub Actions CI", href: site.playwrightCi },
    ],
    images: [
      {
        src: "/work/playwright/automation-allure.png",
        alt: "Allure report for Automation Demo: 8 test cases, 100% passed",
      },
      {
        src: "/work/playwright/support-desk-allure.png",
        alt: "Allure report for Support Desk: 7 test cases, 100% passed",
      },
      {
        src: "/work/playwright/github-actions.png",
        alt: "GitHub Actions workflow runs showing green CI for enterprise-playwright",
      },
    ],
  },
] as const;

export const faqItems = [
  {
    q: "How do we start?",
    a: "Message on WhatsApp with your goal and deadline. We agree on scope and price in writing, then you pay 50% advance before work begins.",
  },
  {
    q: "What do you need from me?",
    a: "For a chatbot: PDFs or a site URL. For Playwright automation: the app URL, login approach, and 5–10 critical user journeys. For a web app: a short brief and any brand assets.",
  },
  {
    q: "How fast can you deliver?",
    a: "Most RAG and small web projects ship in 2 to 7 days once scope and advance are clear. A Playwright Automation Setup Pilot is scoped after the brief. Larger apps take longer and we say so upfront.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. Indian clients can pay by UPI or bank transfer. International work can go through Upwork or another agreed method.",
  },
  {
    q: "What if I am not happy with the result?",
    a: "Each package includes one revision round against the written scope. Extra changes are quoted before they start.",
  },
  {
    q: "Will I own the code?",
    a: "Yes. After final payment you own the deliverables for the agreed scope, unless we use a third party license that must stay attributed.",
  },
] as const;
