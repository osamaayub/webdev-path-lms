import type { Resource } from "./types";

/**
 * The career track: what to do after (and alongside) the course to get paid work.
 * Each guide has ordered steps with a checklist, copy-ready templates and links.
 */

export type CareerStep = { title: string; body: string; checklist: string[] };
export type CareerTemplate = { title: string; note?: string; text: string };
export type InterviewQuestion = { q: string; a: string; topic: "HTML & CSS" | "JavaScript" | "React" | "Next.js & backend" | "Behavioural" };
export type Company = { name: string; url: string; kind: "Remote job board" | "Pakistan product & software" | "Remote-first company" | "Freelance platform"; note: string };

export type CareerGuide = {
  slug: string;
  title: string;
  icon: "award" | "review" | "rocket" | "shield" | "upload" | "kanban" | "cap";
  summary: string;
  /** What the learner has at the end of the guide. */
  outcome: string;
  steps: CareerStep[];
  templates: CareerTemplate[];
  resources: Resource[];
};

export const careerGuides: CareerGuide[] = [
  {
    slug: "resume",
    title: "Resume that passes ATS",
    icon: "upload",
    summary: "A one-page developer resume that applicant tracking systems can read and a hiring manager can scan in 10 seconds.",
    outcome: "A one-page PDF resume with 3 projects, measurable bullets and keywords matched to the jobs you want.",
    steps: [
      {
        title: "Use a plain, single-column layout",
        body: "ATS software reads top to bottom and often breaks tables, columns, icons and text boxes. A simple layout reads well for both software and people.",
        checklist: ["One column, no tables or text boxes", "Standard headings: Summary, Skills, Projects, Experience, Education", "A common font at 10 to 12 pt", "Saved as PDF with a clear file name like Firstname-Lastname-Frontend.pdf"],
      },
      {
        title: "Lead with projects, not a list of courses",
        body: "As a junior, your projects are your experience. Pick your 3 strongest builds from this course and describe what you built, how and what came of it.",
        checklist: ["3 projects, each with a live link and a GitHub link", "Each project has 2 to 3 bullets", "Every bullet starts with a verb: Built, Added, Cut, Shipped", "At least one number per project (users, speed, tests, Lighthouse score)"],
      },
      {
        title: "Write bullets with the X-Y-Z formula",
        body: "Accomplished X, measured by Y, by doing Z. For example: Cut page load from 4.1 s to 1.3 s by lazy-loading images and code-splitting routes.",
        checklist: ["No bullet says just 'responsible for'", "Numbers where you have them, honest wording where you don't", "No skill listed that you can't talk about for 2 minutes"],
      },
      {
        title: "Match each application's keywords",
        body: "Copy the job post into a document and highlight the skills it repeats. Make sure the ones you really have appear in your Skills and project bullets, in the same words.",
        checklist: ["A base resume plus a quick tailored copy per role", "Skills grouped: Languages, Frontend, Backend, Tools", "Spell-checked and read out loud once"],
      },
    ],
    templates: [
      {
        title: "Project section",
        text: `PROJECTS
Recipe Finder | React, TypeScript, Tailwind | live-link.vercel.app | github.com/you/recipe-finder
- Built a recipe search app with filters and saved favourites, used by 40+ classmates
- Cut API calls by 70% with debounced search and a 5-minute response cache
- Reached a Lighthouse score of 98 for performance and 100 for accessibility`,
      },
      {
        title: "Summary (2 lines)",
        note: "Change the stack and focus to match the job.",
        text: "Frontend developer building fast, accessible web apps with React, Next.js and TypeScript. Shipped 6 portfolio projects including a full-stack app with auth and a Postgres database.",
      },
    ],
    resources: [
      { title: "Tech Interview Handbook: resume guide", url: "https://www.techinterviewhandbook.org/resume/" },
      { title: "MDN: learn web development (keep your skills section honest)", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
    ],
  },
  {
    slug: "personal-branding",
    title: "Personal branding: GitHub, LinkedIn, portfolio",
    icon: "award",
    summary: "Make it easy for a recruiter who searches your name to see what you can build.",
    outcome: "A GitHub profile README, a LinkedIn profile with a clear headline and a portfolio site linking your best work.",
    steps: [
      {
        title: "Polish your GitHub profile",
        body: "Recruiters open your GitHub before they read your resume in full. Pin your best work and make each pinned repo explain itself.",
        checklist: ["Profile photo, name and a one-line bio", "A profile README with what you build and how to reach you", "6 pinned repos, each with a README, screenshot and live link", "Delete or archive half-finished tutorial repos"],
      },
      {
        title: "Rewrite your LinkedIn headline and About",
        body: "The headline is the line people see in search results. Say what you do and with which tools, not 'Aspiring developer'.",
        checklist: ["Headline like: Frontend Developer | React, Next.js, TypeScript | Building accessible web apps", "About: 3 short paragraphs (what you do, what you've built, what you want next)", "Featured section with 3 projects", "Open to work turned on, visible to recruiters only if you're employed"],
      },
      {
        title: "Ship a portfolio site",
        body: "One page is enough: who you are, 3 to 6 projects with screenshots, and a way to contact you. It should load fast and work on a phone.",
        checklist: ["Custom domain or a clean vercel.app address", "Each project card links to live demo and code", "Contact email or form that works", "Lighthouse 90+ on mobile"],
      },
      {
        title: "Post what you learn, weekly",
        body: "One short post a week about something you built or learned is enough to stand out. Show the problem, what you tried and a screenshot or short clip.",
        checklist: ["A post schedule you can keep (one day a week)", "Each post has a visual", "Comment helpfully on 3 posts by developers you follow each week"],
      },
    ],
    templates: [
      {
        title: "GitHub profile README",
        text: `# Hi, I'm Your Name

Frontend developer building fast, accessible web apps with React, Next.js and TypeScript.

- Currently building: [project name](https://link)
- Learning: Node.js and PostgreSQL
- Reach me: you@email.com | linkedin.com/in/you | your-portfolio.vercel.app

## Featured projects
| Project | Stack | Links |
| --- | --- | --- |
| Recipe Finder | React, TypeScript | [Live](https://link) · [Code](https://link) |`,
      },
      {
        title: "LinkedIn post: shipped a project",
        text: `I just shipped [project] 🚀

The problem: [one sentence].
What I built: [one or two sentences].
The hardest part: [one honest sentence and how you solved it].

Built with React, TypeScript and Tailwind.
Live: [link] · Code: [link]

What would you add next?`,
      },
    ],
    resources: [
      { title: "GitHub Docs: managing your profile README", url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme" },
      { title: "LinkedIn Help Center", url: "https://www.linkedin.com/help/linkedin" },
    ],
  },
  {
    slug: "job-search",
    title: "Job search system",
    icon: "kanban",
    summary: "Treat the search like a project: a target list, a weekly quota and a tracker, so nothing depends on luck or mood.",
    outcome: "A tracker with 40+ target roles, a weekly routine and referral messages ready to send.",
    steps: [
      {
        title: "Pick a target and a list",
        body: "Decide the role (frontend, full-stack), the setup (remote, on-site, hybrid) and the location. Then list 40 companies that hire for it. The Companies page is a starting point.",
        checklist: ["One target role written down", "40 companies in your tracker", "Job alerts set on LinkedIn and 2 job boards"],
      },
      {
        title: "Set a weekly quota",
        body: "Consistency beats bursts. A steady weekly rhythm of tailored applications and outreach gets more interviews than 100 copy-paste applications in one night.",
        checklist: ["10 tailored applications a week", "5 referral or outreach messages a week", "1 project improvement or new post a week", "Weekly review: what got replies, what didn't"],
      },
      {
        title: "Ask for referrals the right way",
        body: "A referral from someone inside the company often moves your resume to the top of the pile. Be specific: the role, why you fit, and an easy yes for them.",
        checklist: ["Find 2 people per company on LinkedIn (engineers, not only recruiters)", "Message includes the job link and your best project", "Follow up once after 5 working days, then move on"],
      },
      {
        title: "Track everything",
        body: "Keep a simple table: company, role, link, date applied, contact, status, next step. Reviewing it every week shows you where the process breaks.",
        checklist: ["Tracker columns set up", "Every application logged the same day", "Statuses: Applied, Replied, Interview, Offer, Rejected"],
      },
    ],
    templates: [
      {
        title: "Referral request",
        text: `Hi [Name], I'm a frontend developer and I'm applying for the [Role] position at [Company] ([job link]).

I recently built [project], a [one-line description] with React and TypeScript ([live link]). It's close to what the team does with [product/feature].

Would you be open to referring me, or telling me who the hiring manager is? Happy to send my resume. Thanks either way!`,
      },
      {
        title: "Follow-up after applying",
        text: `Hi [Name], I applied for the [Role] role on [date] and wanted to check in. I'm still very interested, especially in [specific thing about the team or product]. Is there anything else I can share to help? Thanks for your time.`,
      },
      {
        title: "Tracker columns (paste into a sheet)",
        text: "Company\tRole\tLink\tDate applied\tContact\tReferral?\tStatus\tNext step\tNotes",
      },
    ],
    resources: [
      { title: "Tech Interview Handbook: getting interviews", url: "https://www.techinterviewhandbook.org/" },
      { title: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
    ],
  },
  {
    slug: "upwork",
    title: "Freelancing on Upwork",
    icon: "rocket",
    summary: "Win your first clients with a focused profile, a portfolio that matches what buyers search for and proposals that start with their problem.",
    outcome: "A complete Upwork profile, 3 portfolio items, a project catalog offer and a proposal template you adapt in 10 minutes.",
    steps: [
      {
        title: "Choose a narrow offer",
        body: "'Web developer' competes with everyone. 'Next.js landing pages for SaaS startups' or 'React dashboard fixes' is easier to win and easier to price.",
        checklist: ["One niche you can deliver end to end", "3 example jobs from Upwork search that you could do today", "A starting price you're comfortable defending"],
      },
      {
        title: "Build a profile that converts",
        body: "Clients decide in seconds. A clear photo, a title with the outcome, and an overview whose first two lines answer 'what's in it for me?'.",
        checklist: ["Professional photo", "Title like: Next.js & React Developer | Fast, SEO-ready websites", "Overview opens with the client's result, not your life story", "Skills tags match the jobs you want", "Intro video, 60 seconds or less"],
      },
      {
        title: "Add portfolio items and a catalog project",
        body: "Use your course projects as portfolio pieces with screenshots and the problem each one solves. A fixed-price catalog project lets clients buy without a proposal.",
        checklist: ["3 portfolio items with images, role and result", "1 project catalog offer with 3 tiers", "Each item links to a live demo"],
      },
      {
        title: "Write proposals that get replies",
        body: "Spend your connects on jobs posted recently, with a verified payment method and a clear description. Open with their problem in your words, show one relevant piece of work and end with a question.",
        checklist: ["First 2 lines are about the client's project", "One relevant portfolio link", "A short plan: how you'd do it, in 3 steps", "Ends with a question to start a conversation", "Under 150 words"],
      },
      {
        title: "Deliver for 5-star reviews",
        body: "Early reviews unlock everything else. Over-communicate, deliver a little early, and ask for feedback when the client is happy.",
        checklist: ["Kick-off message with scope and timeline", "Progress update every 1 to 2 days", "Final handover with a short video walkthrough", "Polite request for a review"],
      },
    ],
    templates: [
      {
        title: "Proposal",
        text: `Hi [Client name],

You need [their goal in your words], and [the detail from their post that matters most]. I've built something very similar: [project] ([live link]), a [one-line description].

How I'd approach it:
1. [First step]
2. [Second step]
3. [Delivery and handover]

I can start [day] and deliver a first version in [time].

Quick question: [one specific question about their project]?

[Your name]`,
      },
      {
        title: "Profile overview opening",
        text: `I build fast, SEO-ready websites and web apps with Next.js and React, so your visitors stay and your team can update content without a developer.

What you get:
- Pixel-perfect pages from your Figma or a brief
- Lighthouse 90+ performance and accessibility
- Clean, documented code and a walkthrough video at handover`,
      },
    ],
    resources: [
      { title: "Upwork Resources: guides for freelancers", url: "https://www.upwork.com/resources" },
      { title: "Upwork Help Center", url: "https://support.upwork.com/" },
    ],
  },
  {
    slug: "interview-prep",
    title: "Interview preparation",
    icon: "review",
    summary: "What happens in each round of a junior developer interview and how to practise for it, with a question bank to drill.",
    outcome: "Answers to 30+ common questions, a 2-minute project walkthrough and STAR stories ready to tell.",
    steps: [
      {
        title: "Know the rounds",
        body: "Most junior processes have a recruiter screen, a technical round (live coding or a take-home), and a final round with the team. Ask the recruiter what each round covers.",
        checklist: ["Rounds and format confirmed with the recruiter", "Company product used and understood", "Tech stack from the job post reviewed"],
      },
      {
        title: "Practise live coding out loud",
        body: "Interviewers grade how you think as much as the answer. Restate the problem, ask about edge cases, start simple, then improve. Use the interview challenges on this site.",
        checklist: ["Solved the two-sum and balanced-brackets challenges", "Can explain Big O for your solution", "Practised with a timer and talking out loud"],
      },
      {
        title: "Prepare a project walkthrough",
        body: "You'll be asked 'tell me about a project'. Have 2 minutes ready: the problem, your stack and why, the hardest bug, and what you'd do differently.",
        checklist: ["2-minute walkthrough rehearsed", "Can open the code and explain any file", "Know one trade-off you made and why"],
      },
      {
        title: "Write STAR stories",
        body: "For behavioural questions, answer with Situation, Task, Action, Result. Prepare 5 stories you can bend to fit most questions: a challenge, a mistake, teamwork, a deadline, learning something fast.",
        checklist: ["5 STAR stories written down", "Each ends with a result or lesson", "3 questions ready to ask the interviewer"],
      },
    ],
    templates: [
      {
        title: "Tell me about yourself (60 seconds)",
        text: `I'm a frontend developer focused on React and Next.js. Over the last six months I've built six projects, including [best project], which [result].

Before that I [previous background in one sentence], which taught me [relevant skill].

I'm looking for a role where I can [what you want to do], and [company] stood out because [specific reason].`,
      },
      {
        title: "Questions to ask the interviewer",
        text: `- What does a successful first 3 months look like in this role?
- How does the team review code and share knowledge?
- What's the biggest challenge the team is working on right now?
- How do juniors get feedback and grow here?`,
      },
    ],
    resources: [
      { title: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/" },
      { title: "javascript.info: the modern JavaScript tutorial", url: "https://javascript.info/" },
      { title: "GreatFrontEnd: front-end interview questions", url: "https://www.greatfrontend.com/" },
    ],
  },
];

export const interviewQuestions: InterviewQuestion[] = [
  { topic: "HTML & CSS", q: "Why does semantic HTML matter?", a: "Elements like header, nav, main, article and button tell browsers, screen readers and search engines what each part is. You get keyboard support and accessibility for free, and the code is easier to read." },
  { topic: "HTML & CSS", q: "Explain the CSS box model.", a: "Every element is a box of content, padding, border and margin. With box-sizing: border-box, width includes padding and border, which makes layouts predictable." },
  { topic: "HTML & CSS", q: "When would you use Flexbox and when Grid?", a: "Flexbox lays things out in one direction (a row or a column), like a navbar. Grid handles two dimensions at once, rows and columns, like a page layout or a card gallery." },
  { topic: "HTML & CSS", q: "How does CSS specificity work?", a: "Inline styles beat IDs, IDs beat classes, attributes and pseudo-classes, which beat element selectors. If specificity is equal, the rule that comes later wins. !important overrides normal rules and should be rare." },
  { topic: "HTML & CSS", q: "How do you make a site responsive?", a: "Start mobile-first, use flexible units (%, rem, fr), fluid images, Flexbox and Grid, and media or container queries where the layout needs to change. Test on real screen sizes." },
  { topic: "HTML & CSS", q: "What makes a web page accessible?", a: "Semantic elements, alt text, labelled form fields, enough colour contrast, visible focus styles, full keyboard support and headings in order. Test with a keyboard and a screen reader." },
  { topic: "JavaScript", q: "What's the difference between let, const and var?", a: "let and const are block-scoped; var is function-scoped and hoisted with the value undefined. const can't be reassigned, but an object it points to can still change. Prefer const, then let." },
  { topic: "JavaScript", q: "What is a closure?", a: "A function that remembers the variables from where it was created, even after that outer function has returned. Closures power things like debounce, private state and event handlers." },
  { topic: "JavaScript", q: "Explain == versus ===.", a: "=== compares value and type with no conversion. == converts types first, which leads to surprises like '' == 0 being true. Use === by default." },
  { topic: "JavaScript", q: "How does the event loop work?", a: "JavaScript runs one task at a time on the call stack. Async callbacks wait in queues. When the stack is empty, microtasks (promise callbacks) run first, then the next task such as a setTimeout callback." },
  { topic: "JavaScript", q: "What is event delegation?", a: "Putting one listener on a parent instead of many on children, and using event.target to see which child was clicked. It works for elements added later and uses less memory." },
  { topic: "JavaScript", q: "Promises versus async/await?", a: "async/await is syntax on top of promises. It makes async code read top to bottom and lets you use try/catch for errors. Promise.all still runs things in parallel." },
  { topic: "JavaScript", q: "What does 'this' refer to?", a: "It depends on how a function is called: the object before the dot for methods, undefined in strict-mode plain calls, the new object with new, and whatever bind/call/apply set. Arrow functions take this from the surrounding code." },
  { topic: "JavaScript", q: "How do you copy an object or array?", a: "Spread ({ ...obj }, [...arr]) makes a shallow copy. structuredClone(obj) makes a deep copy of plain data." },
  { topic: "React", q: "What are props and state?", a: "Props are inputs passed from a parent and are read-only. State is data a component owns and changes over time; updating it re-renders the component." },
  { topic: "React", q: "Why do lists need a key?", a: "Keys let React match items between renders, so it updates, moves or removes the right element. Use a stable id, not the array index, when items can be reordered or removed." },
  { topic: "React", q: "When should you use useEffect?", a: "To sync with something outside React: fetching data, subscriptions, timers, the DOM. Don't use it to compute values from props or state; calculate those during render." },
  { topic: "React", q: "What is lifting state up?", a: "When two components need the same data, move the state to their closest common parent and pass it down as props, with callbacks to change it." },
  { topic: "React", q: "How do you stop unnecessary re-renders?", a: "First measure with the React DevTools profiler. Then keep state close to where it's used, split components, and use memo, useMemo or useCallback only where profiling shows a real cost." },
  { topic: "React", q: "Controlled versus uncontrolled inputs?", a: "A controlled input gets its value from state and updates it on change, so React is the source of truth. An uncontrolled input keeps its own value in the DOM and you read it with a ref or FormData." },
  { topic: "Next.js & backend", q: "Server Components versus Client Components?", a: "Server Components render on the server, can read data directly and send no JavaScript for themselves. Client Components ('use client') run in the browser and are needed for state, effects and event handlers." },
  { topic: "Next.js & backend", q: "SSR, SSG and CSR: what's the difference?", a: "SSG builds HTML at build time, SSR builds it per request on the server, and CSR builds it in the browser with JavaScript. Next.js lets you mix them per route." },
  { topic: "Next.js & backend", q: "What makes an API RESTful?", a: "Resources at clear URLs (/users/42), HTTP methods for actions (GET, POST, PATCH, DELETE), correct status codes, and stateless requests." },
  { topic: "Next.js & backend", q: "Authentication versus authorization?", a: "Authentication checks who you are (sign-in). Authorization checks what you're allowed to do (roles, ownership). Both must be enforced on the server." },
  { topic: "Next.js & backend", q: "How do you store passwords?", a: "Never in plain text. Hash them with a slow, salted algorithm like bcrypt, scrypt or Argon2, and compare hashes at sign-in." },
  { topic: "Next.js & backend", q: "What is SQL injection and how do you prevent it?", a: "Injecting SQL through user input that's glued into a query string. Prevent it with parameterized queries or an ORM, never string concatenation." },
  { topic: "Behavioural", q: "Tell me about a bug you were proud to fix.", a: "Use STAR: the situation, what was broken, the steps you took to find the cause (logs, breakpoints, narrowing it down) and the result. End with what you now do differently." },
  { topic: "Behavioural", q: "How do you learn something new quickly?", a: "Give a real example: read the official docs, build a tiny version, then use it in a project. Mention how you check your understanding, like teaching it or writing a post." },
  { topic: "Behavioural", q: "Tell me about a time you disagreed with someone.", a: "Show you listened first, made your case with facts, agreed on a way to decide, and supported the outcome even if it wasn't your idea." },
  { topic: "Behavioural", q: "Why should we hire you?", a: "Connect three things: what the role needs, proof you've done it (a project with a result), and how you work (you learn fast, communicate early and finish things)." },
];

export const companies: Company[] = [
  { kind: "Remote job board", name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/", note: "Set alerts for 'junior frontend' and 'React developer' with the Remote filter." },
  { kind: "Remote job board", name: "We Work Remotely", url: "https://weworkremotely.com/", note: "Long-running remote-only board with a programming section." },
  { kind: "Remote job board", name: "Remote OK", url: "https://remoteok.com/", note: "Remote roles filterable by tag, such as react or javascript." },
  { kind: "Remote job board", name: "Wellfound (AngelList Talent)", url: "https://wellfound.com/", note: "Startup jobs, often open to juniors who can show projects." },
  { kind: "Remote job board", name: "Arc.dev", url: "https://arc.dev/", note: "Vetted remote developer roles; there's a technical screening." },
  { kind: "Remote job board", name: "Rozee.pk", url: "https://www.rozee.pk/", note: "Large Pakistani job board for local and hybrid roles." },
  { kind: "Freelance platform", name: "Upwork", url: "https://www.upwork.com/", note: "Biggest general freelance marketplace. See the Upwork guide." },
  { kind: "Freelance platform", name: "Fiverr", url: "https://www.fiverr.com/", note: "Sell fixed-price packages (gigs) instead of bidding." },
  { kind: "Freelance platform", name: "Toptal", url: "https://www.toptal.com/", note: "High-paying, with a hard screening. A goal once you have experience." },
  { kind: "Pakistan product & software", name: "Systems Limited", url: "https://www.systemsltd.com/", note: "One of Pakistan's largest IT companies; regular trainee and associate intakes." },
  { kind: "Pakistan product & software", name: "Arbisoft", url: "https://arbisoft.com/", note: "Lahore-based software company working with global products." },
  { kind: "Pakistan product & software", name: "10Pearls", url: "https://10pearls.com/", note: "Digital product company with offices in Karachi, Lahore and Islamabad." },
  { kind: "Pakistan product & software", name: "Devsinc", url: "https://devsinc.com/", note: "Lahore software house with large web teams and graduate hiring." },
  { kind: "Pakistan product & software", name: "Folio3", url: "https://www.folio3.com/", note: "Software company with web and mobile teams." },
  { kind: "Pakistan product & software", name: "Motive", url: "https://gomotive.com/", note: "US product company with a large engineering office in Pakistan." },
  { kind: "Remote-first company", name: "GitLab", url: "https://about.gitlab.com/jobs/", note: "Fully remote; its public handbook shows how remote teams work." },
  { kind: "Remote-first company", name: "Automattic", url: "https://automattic.com/work-with-us/", note: "Makers of WordPress.com; fully distributed." },
  { kind: "Remote-first company", name: "Vercel", url: "https://vercel.com/careers", note: "The company behind Next.js; remote roles in many regions." },
];

export const getCareerGuide = (slug: string) => careerGuides.find((g) => g.slug === slug);
