export const site = {
  name: "JobSeeker",
  tagline: "Apply with proof.",
  description:
    "A private desktop app that finds roles, scores them against your verified resume, tailors the application, and fills the form in a visible browser. It stops before Submit.",
  repo: "https://github.com/AryanSingh2k4/Job-Seeker",
  releases: "https://github.com/AryanSingh2k4/Job-Seeker/releases/latest",
  version: "0.1.0",
};

export const nav = [
  { label: "How it works", href: "#how" },
  { label: "Product", href: "#product" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
];

export const sources = [
  "Greenhouse",
  "Lever",
  "Ashby",
  "Workday",
  "LinkedIn",
  "JobSpy",
];

export const steps = [
  {
    number: "01",
    kicker: "Discover",
    title: "Wake up to a finished first pass.",
    body: "JobSeeker sweeps the boards you already trust on the schedule you set. Every role is deduped, sanitised, and filed into one quiet inbox — not a firehose.",
    detail: "50 companies a day, max. Quality over volume, by design.",
    accent: "#e3a55f",
  },
  {
    number: "02",
    kicker: "Score",
    title: "A number you can argue with.",
    body: "Each role is scored against your verified experience, not a keyword soup. Skills, seniority, location, and the posting's own language — with the full breakdown attached.",
    detail: "Five components. No black box. Every score opens up.",
    accent: "#cbb79a",
  },
  {
    number: "03",
    kicker: "Tailor",
    title: "Your resume, told straighter.",
    body: "A resume and cover letter assembled only from what you've actually done. Every line is fact-checked against your profile before you ever see it.",
    detail: "Nothing invented. Nothing exaggerated. Nothing to walk back in an interview.",
    accent: "#74c493",
  },
  {
    number: "04",
    kicker: "Apply",
    title: "The browser fills. You decide.",
    body: "JobSeeker opens a real, visible browser and fills the application. Then it stops at the review screen and waits. No silent submissions. No spray and pray.",
    detail: "Submit is yours. That's not a setting — it's the product.",
    accent: "#e3a55f",
  },
];

export const sampleJobs = [
  {
    id: "frontend",
    role: "Senior Frontend Engineer",
    company: "Northwind",
    location: "Remote · US",
    salary: "$165–195k",
    score: 91,
    band: "Strong match",
    breakdown: [
      { label: "Skills overlap", value: 96 },
      { label: "Seniority", value: 94 },
      { label: "Domain fit", value: 88 },
      { label: "Location", value: 100 },
    ],
    matched: ["TypeScript", "React", "Design systems", "Next.js"],
    missing: ["GraphQL federation"],
    note: "You've shipped two design systems and led a Next.js migration. The gap is one line of infrastructure experience.",
  },
  {
    id: "ml",
    role: "ML Platform Engineer",
    company: "Halcyon",
    location: "New York · Hybrid",
    salary: "$180–220k",
    score: 84,
    band: "Worth tailoring",
    breakdown: [
      { label: "Skills overlap", value: 91 },
      { label: "Seniority", value: 88 },
      { label: "Domain fit", value: 72 },
      { label: "Location", value: 70 },
    ],
    matched: ["Python", "PyTorch", "Vector search"],
    missing: ["Kubernetes at scale"],
    note: "Strong on modelling and retrieval. The team runs a large k8s estate; lead with the inference serving work.",
  },
  {
    id: "design",
    role: "Product Designer",
    company: "Cinder",
    location: "Remote · EU",
    salary: "€85–105k",
    score: 67,
    band: "Stretch",
    breakdown: [
      { label: "Skills overlap", value: 58 },
      { label: "Seniority", value: 74 },
      { label: "Domain fit", value: 81 },
      { label: "Location", value: 62 },
    ],
    matched: ["Design systems", "Prototyping"],
    missing: ["B2B SaaS", "Motion"],
    note: "Adjacent, not obvious. A tailored narrative could close the domain gap — if the role is worth the effort.",
  },
];

export const features = [
  {
    id: "inbox",
    eyebrow: "One inbox",
    title: "Every board, one quiet list.",
    body: "Greenhouse, Lever, Ashby, Workday and more, deduplicated into a single inbox. Same role in three offices stays three real openings — not three copies.",
    className: "lg:col-span-7",
  },
  {
    id: "score",
    eyebrow: "Explainable",
    title: "A score you can defend.",
    body: "Open any match and see exactly why it landed. Skills, seniority, domain, location — each with its own weight and evidence.",
    className: "lg:col-span-5",
  },
  {
    id: "truth",
    eyebrow: "Truthfulness",
    title: "Nothing invented. Ever.",
    body: "Tailored bullets are drawn from your experience and fact-checked line by line. If a claim can't be traced back to your profile, it doesn't ship.",
    className: "lg:col-span-5",
  },
  {
    id: "submit",
    eyebrow: "Human in the loop",
    title: "You are the submit button.",
    body: "Every run pauses at the review screen with the form filled and the answers visible. You approve, edit, or walk away.",
    className: "lg:col-span-7",
  },
  {
    id: "local",
    eyebrow: "Private by architecture",
    title: "Your career stays on your disk.",
    body: "No account, no cloud sync, no training set. Profile, applications, browser session and artifacts live in a local database you can copy or delete.",
    className: "lg:col-span-7",
  },
  {
    id: "interrupt",
    eyebrow: "Interruptible",
    title: "Built to stop when it should.",
    body: "A CAPTCHA, an unknown field, a changed form — the run pauses in the visible browser and asks you. It never guesses on your behalf.",
    className: "lg:col-span-5",
  },
];

export const stats = [
  { value: 8434, suffix: "+", label: "roles from a single live sweep" },
  { value: 50, suffix: "/day", label: "company cap, enforced by default" },
  { value: 0, suffix: "", label: "silent submissions. Ever." },
  { value: 100, suffix: "%", label: "of your data stays local" },
];

export const faqs = [
  {
    q: "Is JobSeeker free?",
    a: "Yes, during the beta. It runs on your machine, so there's no server bill to pass on. Bring your own model key if you want LLM-assisted scoring and tailoring — the app also runs in a deterministic, no-key mode.",
  },
  {
    q: "Does it apply to jobs without me?",
    a: "No. It can queue and prepare applications, but every run stops at the review screen. You read what was filled, approve it, and press Submit yourself. That's a product boundary, not a toggle.",
  },
  {
    q: "Where does my data go?",
    a: "Nowhere. Your profile, resume, job history, browser session and application log live in a local SQLite database and a local browser profile. Requests only leave your machine for the job boards you crawl and the model provider you configure.",
  },
  {
    q: "Which job boards does it support?",
    a: "Greenhouse, Lever, Ashby and Workday public boards today, plus a JobSpy-backed search lane and a gated LinkedIn Easy Apply adapter. Coverage is honest: when a board changes its markup, the adapter pauses instead of guessing.",
  },
  {
    q: "Do I need an AI key?",
    a: "It helps, but it isn't required. Without a key, scoring falls back to a deterministic matcher and tailoring is limited. With a key — OpenAI, Anthropic, Gemini, or a local OpenAI-compatible endpoint — you get extraction, tailoring and cover letters.",
  },
  {
    q: "What happens when a CAPTCHA appears?",
    a: "The run pauses and shows you the challenge in the automation browser. Solve it within five minutes and the run continues; otherwise it aborts cleanly. JobSeeker never farms captchas out to a solver service.",
  },
  {
    q: "Does it work on macOS or Linux?",
    a: "Windows 10+ is the current build. macOS and Linux are on the roadmap — the backend is platform-neutral, but the desktop shell and installer are Windows-first.",
  },
  {
    q: "Is this against the job boards' rules?",
    a: "JobSeeker is an assisted-application tool: it fills forms in a visible browser and leaves the submit decision to you. It enforces a daily company cap, respects crawl intervals, and requires explicit opt-in for LinkedIn. You are still the applicant, and you're responsible for the sites you use.",
  },
];

export const platforms = [
  {
    id: "windows",
    name: "Windows",
    meta: "Windows 10+ · x64",
    status: "available" as const,
    action: "Download for Windows",
    href: site.releases,
  },
  {
    id: "macos",
    name: "macOS",
    meta: "macOS 13+ · Apple silicon",
    status: "soon" as const,
    action: "Coming soon",
    href: null,
  },
  {
    id: "linux",
    name: "Linux",
    meta: "x64 · AppImage",
    status: "soon" as const,
    action: "Coming soon",
    href: null,
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Download", href: "#download" },
      { label: "How it works", href: "#how" },
      { label: "Features", href: "#product" },
      { label: "Privacy", href: "#privacy" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Source code", href: site.repo },
      { label: "Releases", href: site.releases },
      { label: "Run guide", href: `${site.repo}#readme` },
      { label: "Report an issue", href: `${site.repo}/issues` },
    ],
  },
  {
    title: "Principles",
    links: [
      { label: "You press submit", href: "#privacy" },
      { label: "No invented claims", href: "#product" },
      { label: "Local first", href: "#privacy" },
      { label: "Rate limits", href: "#how" },
    ],
  },
];