// All site copy lives here. Components never hardcode content.

export const PROFILE = {
  name: "Priyansh Shrivastava",
  email: "learn.priyansh@gmail.com",
  location: "Bengaluru",
  intro: "Software Engineer II at Deloitte by day. Shipping my own products by night.",
  about: [
    "Five years in, I’ve built GCP monitoring tools at Cognizant, led frontends at Shipthis, and now ship Next.js at Deloitte. Along the way I picked up two Google Cloud certifications and a strong opinion about empty states.",
    "I care about interfaces that feel considered: clear hierarchy, honest copy, motion that explains instead of decorates. Outside the day job I run Miraiko Studio and build products for the way India actually uses its phones.",
  ],
  resume: "/Priyansh_Shrivastava_Resume.pdf",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/PriyanshShrivastava" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/priyansh-shrivastava-184355145/" },
  { label: "X", href: "https://twitter.com/shadow_priyansh" },
  { label: "Hashnode", href: "https://priyanshshrivastava.hashnode.dev/" },
  { label: "YouTube", href: "https://www.youtube.com/@inyour20s46" },
];

// status: "building" | "live" | "experiment"; link github only for public repos.
// description: what it does for someone. note: one line of personality.
export const NOW_BUILDING = [
  {
    name: "Traqco",
    description:
      "A personal finance app for India that you can talk to. Log spending by voice, scan a receipt instead of typing it, and ask Niti, the built-in assistant, where this month’s salary went.",
    note: "Niti usually knows. That’s the uncomfortable part.",
    stack: ["Expo", "React Native", "NestJS", "PostgreSQL", "Clerk"],
    status: "building",
  },
  {
    name: "ReelJar",
    description:
      "Share a reel from Instagram or YouTube and get a tidy card back in seconds. Search your whole library, ask it questions, and turn a month of saves into a day plan with a map route.",
    note: "For everyone with 400 saved cafés and zero plans.",
    stack: ["PWA", "AI", "Telegram bot", "Google Maps"],
    status: "building",
  },
  {
    name: "Miraiko Studio",
    description:
      "The design and engineering studio I founded and run as CTO. We build websites and products for founders, and our own site is static-first on Cloudflare Workers with a Remotion showreel.",
    note: "Where client work gets the same care as my own.",
    stack: ["Next.js 16", "React 19", "Motion", "Cloudflare"],
    status: "building",
  },
  {
    name: "ThikanaIQ",
    description:
      "Rental-market intelligence for Bangalore. A Python scraper feeds listings into PostGIS, and a Next.js front end turns them into map search and fair-price insight.",
    note: "Because every broker says the rent is “market rate”.",
    stack: ["Next.js", "NestJS", "PostGIS", "Prisma", "Playwright"],
    status: "building",
  },
  {
    name: "Pragati",
    description:
      "An AI compliance platform for Indian income tax. Upload a notice and Disha, its assistant, explains what it means, how urgent it is, and drafts the formal reply in English or Hindi.",
    note: "Turns “Section 143(2)” into a plain sentence.",
    stack: ["AI", "React", "Python"],
    status: "building",
  },
  {
    name: "MDR-ama",
    description:
      "A guided builder for splitting one UPI payment across several payers. It encodes the session, hands out a QR, and tracks what each person says they paid.",
    note: "The group-dinner bill, finally solved by software.",
    stack: ["Next.js", "UPI", "QR"],
    status: "building",
    github: "https://github.com/PriyanshShrivastava/mdr-ama",
  },
  {
    name: "Happy Cubes",
    description:
      "A storefront for fresh homemade paneer in Vizag. Orders go out through WhatsApp, the way the customers already shop, with a small Supabase admin behind it.",
    note: "My most delicious deployment to date.",
    stack: ["React", "Vite", "Motion", "Supabase"],
    status: "live",
    live: "https://happy-cubes-priyanshshrivastavas-projects.vercel.app",
  },
  {
    name: "Browser GPU AI",
    description:
      "A talk and live demo that runs AI models directly in the browser on WebGPU, with no server in the loop and no data leaving the laptop.",
    note: "Your browser has a GPU, and it’s bored.",
    stack: ["WebGPU", "JavaScript"],
    status: "experiment",
  },
  {
    name: "Design to Code",
    description:
      "An early experiment in turning design files into clean, production-ready front-end components, without the usual div soup.",
    note: "Still on the drawing board, fittingly.",
    stack: ["AI", "React"],
    status: "experiment",
  },
];

export const JOURNEY_LEDE =
  "Five years, three companies, one studio. Each stop taught me something the previous one took for granted.";

// Oldest first: the journey reads downward, in the order it happened.
export const JOURNEY = [
  {
    period: "2017 – 2021",
    title: "B.Tech, Computer Science",
    org: "Rungta College of Engineering and Technology, Bhilai",
    body: "Graduated with an 8.44 CGPA. Ran the college tech fest, chased sponsors, and spent 2020 as a Coding Ninjas campus ambassador getting juniors to write their first loops.",
  },
  {
    period: "Jul 2021 – Dec 2022",
    title: "Programmer Analyst, GCP",
    org: "Cognizant, Hyderabad",
    body: "Built internal tracking and monitoring tools on Google Cloud, helped the client with system design, and trained new associates. Left with two Google Cloud certifications: Associate Cloud Engineer and Professional DevOps Engineer.",
  },
  {
    period: "Apr 2023 – Nov 2024",
    title: "Full-stack Developer, Frontend Lead",
    org: "Shipthis",
    body: "Led frontend architecture and delivery across several products in Angular, NestJS, Python and Tailwind. Mentored junior developers, reviewed a great deal of code, and learned that most performance bugs are design decisions.",
  },
  {
    period: "Nov 2024 – now",
    title: "Software Engineer II",
    org: "Deloitte",
    body: "Leading UI-library integration on Next.js, blob storage and authentication. Turning design mockups into interfaces with the UI/UX team, with Jest tests, SonarQube gates and Azure DevOps pipelines keeping it honest.",
  },
  {
    period: "Alongside",
    title: "Founder and CTO",
    org: "Miraiko Studio",
    body: "The evenings and weekends. A studio for client work, and a workshop for the products listed above.",
  },
];

export const ARCHIVE = [
  { name: "Kool Kicks", description: "A MERN sneaker store with admin and user roles, Razorpay checkout and product filters. I led a team of two.", live: "https://kool-kicks-exclusives.netlify.app/", github: "https://github.com/PriyanshShrivastava/kool-kicks", year: "2023" },
  { name: "BlockWatch", description: "Live and historical crypto prices with Chart.js charts and a trending-coins view.", live: "https://block-watch.vercel.app/", github: "https://github.com/PriyanshShrivastava/BlockWatch", year: "2023" },
  { name: "CoWrite", description: "A collaborative text editor built with Socket.io and React.", live: "https://cowrite-production.up.railway.app/", github: "https://github.com/PriyanshShrivastava/CoWrite", year: "2023" },
  { name: "FletNix", description: "Search and filter every show and movie on Netflix.", live: "https://fletnix-search.vercel.app/", github: "https://github.com/PriyanshShrivastava/FletNix-Frontend", year: "2023" },
  { name: "SkyWatch", description: "A weather app with a city’s full climate at a glance.", live: "https://shadow-skywatch.netlify.app/", github: "https://github.com/PriyanshShrivastava/SkyWatch", year: "2023" },
  { name: "UrbanRider", description: "A bike rental front end: browse the fleet and pick a ride.", live: "https://urbanrider.netlify.app/", github: "https://github.com/PriyanshShrivastava/urbanRider", year: "2023" },
];

export const SKILLS = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python"] },
  { group: "Frontend", items: ["React", "Next.js", "Angular", "React Native", "Expo", "Tailwind CSS", "Material UI", "Redux Toolkit", "Motion"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "Socket.io", "REST"] },
  { group: "Data", items: ["PostgreSQL", "PostGIS", "MongoDB", "MySQL", "Prisma", "Supabase"] },
  { group: "AI", items: ["LangChain", "LlamaIndex", "DSPy", "Ollama", "Hugging Face", "n8n"] },
  { group: "Cloud and tools", items: ["Google Cloud", "Vercel", "Cloudflare", "Docker", "Azure DevOps", "GitHub Actions", "Jest"] },
];

export const WRITING = [
  { title: "How destructuring works in JavaScript", description: "An in-depth look at destructuring, with examples and code walkthroughs.", href: "https://priyanshshrivastava.hashnode.dev/destructuring-arrays-in-javscript" },
  { title: "Understanding hoisting in JavaScript", description: "One of the most important and most misunderstood ideas in JavaScript, made simple.", href: "https://priyanshshrivastava.hashnode.dev/hoisting-in-javascript" },
  { title: "Git and GitHub, as I understand it", description: "Git explained through a real-life example.", href: "https://priyanshshrivastava.hashnode.dev/git-and-github-how-i-understand-it-part-1" },
  { title: "Understanding Vagrant", description: "A beginner’s guide to automating virtual machines with Vagrant.", href: "https://priyanshshrivastava.hashnode.dev/understanding-vagrant" },
];

export const CONTACT = {
  heading: "Have something worth building?",
  lede: "A role, a freelance project, or an idea that won’t leave you alone. Every message lands in my own inbox, and I read all of them.",
  kinds: ["A full-time role", "A freelance project", "A collaboration", "Just saying hello"],
};
