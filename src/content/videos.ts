// Video lessons, matched to the week they teach. Only real, published videos are listed.
// provider "youtube" (default): a YouTube video id, played through youtube-nocookie.
// provider "bunny": a Bunny Stream video, id written as "<libraryId>/<videoId>" (the same
// private video hosting Talha's School uses). Upload a recording there and add a line here.

// creator: set for free lessons from other teachers, shown as a credit under the player.
// Osama's own videos leave it empty. When Osama records his own video for a week, replace that line.
export type VideoLesson = { id: string; title: string; minutes: number; lessonId?: string; provider?: "youtube" | "bunny"; creator?: string };

export const introVideo: VideoLesson = { id: "YNbeOEkOZ6Y", title: "Full-Stack Developer Roadmap 2026: What to Learn, Step by Step", minutes: 4 };

export const videos: VideoLesson[] = [
  introVideo,
  { id: "xVSAGMTklG4", title: "React useState and useEffect Explained: Examples + Common Mistakes", minutes: 2, lessonId: "react/react-effects" },
  { id: "HK-lkzUIPhc", title: "Next.js 16 middleware.ts to proxy.ts: How to Migrate (2 Minutes)", minutes: 2, lessonId: "nextjs-typescript/nextjs-app-router" },
  { id: "kH0TTJXe3eE", title: "Next.js 16 Breaking Changes: proxy.ts, Suspense and Cache Fixes", minutes: 2, lessonId: "nextjs-typescript/nextjs-data-performance" },
  { id: "U-IQqppZFN4", title: "Node.js Express REST API Tutorial for Beginners (CRUD, Step by Step)", minutes: 2, lessonId: "backend-databases/node-express-apis" },
  { id: "PkkfMet2ts4", title: "How to Use the OpenAI API in Next.js Safely (Hide Your API Key)", minutes: 2, lessonId: "ai-and-careers/ai-apis" },
  { id: "YjKn5UeH9t4", title: "Next.js AI Chatbot Tutorial: Vercel AI SDK 7, useChat + Streaming", minutes: 4, lessonId: "ai-and-careers/ai-chat-streaming" },
  { id: "AF0uYuU0z_M", title: "Build an AI SaaS with Next.js 16, OpenAI and Drizzle (Full Tutorial)", minutes: 9, lessonId: "ai-and-careers/production-deploy" },
  { id: "dIatRFANLCA", title: "How to Optimize Your Upwork Profile with Claude Code (8 Steps)", minutes: 4, lessonId: "ai-and-careers/job-ready" },

  // Free lessons from other teachers (checked: real, public, embedding allowed), one per remaining week.
  { id: "hJHvdBlSxug", title: "How The Web Works - The Big Picture", minutes: 12, lessonId: "foundations/how-the-web-works", creator: "Academind" },
  { id: "YOsMJQfwqow", title: "HTML & CSS for Absolute Beginners: Semantic HTML", minutes: 10, lessonId: "foundations/semantic-html", creator: "Kevin Powell" },
  { id: "3elGSZSWTbM", title: "Flexbox or grid - How to decide?", minutes: 19, lessonId: "foundations/css-layout", creator: "Kevin Powell" },
  { id: "x4u1yp3Msao", title: "A practical guide to responsive web design", minutes: 23, lessonId: "foundations/responsive-design", creator: "Kevin Powell" },
  { id: "lkIFF4maKMU", title: "100+ JavaScript Concepts you Need to Know", minutes: 12, lessonId: "javascript/js-basics", creator: "Fireship" },
  { id: "R8rmfD9Y5-c", title: "8 Must Know JavaScript Array Methods", minutes: 10, lessonId: "javascript/arrays-objects", creator: "Web Dev Simplified" },
  { id: "y17RuWkWdn8", title: "Learn DOM Manipulation In 18 Minutes", minutes: 19, lessonId: "javascript/dom-events", creator: "Web Dev Simplified" },
  { id: "vn3tm0quoqE", title: "The Async Await Episode I Promised", minutes: 12, lessonId: "javascript/async-fetch", creator: "Fireship" },
  { id: "P3aKRdUyr0s", title: "What is NPM, and why do we need it?", minutes: 14, lessonId: "javascript/modules-tooling", creator: "Coder Coder" },
  { id: "Tn6-PIqc4UM", title: "React in 100 Seconds", minutes: 2, lessonId: "react/react-components", creator: "Fireship" },
  { id: "O6P86uwfdR0", title: "Learn useState In 15 Minutes - React Hooks Explained", minutes: 16, lessonId: "react/react-state", creator: "Web Dev Simplified" },
  { id: "Ul3y1LXxzdU", title: "Learn React Router v6 In 45 Minutes", minutes: 46, lessonId: "react/react-routing-tailwind", creator: "Web Dev Simplified" },
  { id: "zQnBQ4tB3ZA", title: "TypeScript in 100 Seconds", minutes: 2, lessonId: "nextjs-typescript/typescript", creator: "Fireship" },
  { id: "n2Fluyr3lbc", title: "PostgreSQL in 100 Seconds", minutes: 3, lessonId: "backend-databases/sql-databases", creator: "Fireship" },
  { id: "UBUNrFtufWo", title: "Session vs Token Authentication in 100 Seconds", minutes: 2, lessonId: "backend-databases/authentication", creator: "Fireship" },
  { id: "4YOpILi9Oxs", title: "7 Security risks you should never take as a developer", minutes: 9, lessonId: "backend-databases/security-testing", creator: "Fireship" },

  // More free lessons, so every week plays like a short video course (checked: public, embedding allowed).
  // foundations/how-the-web-works
  { id: "n6n89WZZmhw", title: "How DNS Actually Works", minutes: 6, lessonId: "foundations/how-the-web-works", creator: "Web Dev Cody" },
  // foundations/semantic-html
  { id: "bOUhq46fd5g", title: "Why & When to Use Semantic HTML Elements over Divs", minutes: 12, lessonId: "foundations/semantic-html", creator: "ByteGrad" },
  // foundations/css-layout
  { id: "JJSoEo8JSnc", title: "Flexbox CSS In 20 Minutes", minutes: 20, lessonId: "foundations/css-layout", creator: "Traversy Media" },
  { id: "9zBsdzdE4sM", title: "Learn CSS Grid in 20 Minutes", minutes: 19, lessonId: "foundations/css-layout", creator: "Web Dev Simplified" },
  // foundations/responsive-design
  { id: "2KL-z9A56SQ", title: "Tutorial: Learn how to use CSS Media Queries in less than 5 minutes", minutes: 4, lessonId: "foundations/responsive-design", creator: "Kevin Powell" },
  { id: "yU7jJ3NbPdA", title: "Learn CSS Media Query In 7 Minutes", minutes: 7, lessonId: "foundations/responsive-design", creator: "Web Dev Simplified" },
  { id: "p3_xN2Zp1TY", title: "Useful & Responsive Layouts, no Media Queries required", minutes: 11, lessonId: "foundations/responsive-design", creator: "Kevin Powell" },
  // javascript/js-basics
  { id: "FOD408a0EzU", title: "How To Create/Use Functions - JavaScript Essentials", minutes: 10, lessonId: "javascript/js-basics", creator: "Web Dev Simplified" },
  { id: "h33Srr5J9nY", title: "JavaScript ES6 Arrow Functions Tutorial", minutes: 10, lessonId: "javascript/js-basics", creator: "Web Dev Simplified" },
  { id: "3a0I8ICR1Vg", title: "Learn Closures In 7 Minutes", minutes: 7, lessonId: "javascript/js-basics", creator: "Web Dev Simplified" },
  // javascript/arrays-objects
  { id: "7W4pQQ20nJg", title: "JavaScript Arrays Crash Course", minutes: 6, lessonId: "javascript/arrays-objects", creator: "Web Dev Simplified" },
  { id: "NIq3qLaHCIs", title: "Why Is Array/Object Destructuring So Useful And How To Use It", minutes: 13, lessonId: "javascript/arrays-objects", creator: "Web Dev Simplified" },
  { id: "iiADhChRriM", title: "Learn JSON in 10 Minutes", minutes: 12, lessonId: "javascript/arrays-objects", creator: "Web Dev Simplified" },
  // javascript/dom-events
  { id: "XF1_MlZ5l6M", title: "Learn JavaScript Event Listeners In 18 Minutes", minutes: 18, lessonId: "javascript/dom-events", creator: "Web Dev Simplified" },
  { id: "cOoP8-NPLSo", title: "Learn Event Delegation In 10 Minutes", minutes: 10, lessonId: "javascript/dom-events", creator: "Web Dev Simplified" },
  // javascript/async-fetch
  { id: "DHvZLI7Db8E", title: "JavaScript Promises In 10 Minutes", minutes: 12, lessonId: "javascript/async-fetch", creator: "Web Dev Simplified" },
  { id: "V_Kr9OSfDeU", title: "JavaScript Async Await", minutes: 8, lessonId: "javascript/async-fetch", creator: "Web Dev Simplified" },
  { id: "cuEtnrL9-H0", title: "Learn Fetch API In 6 Minutes", minutes: 7, lessonId: "javascript/async-fetch", creator: "Web Dev Simplified" },
  // javascript/modules-tooling
  { id: "cRHQNNcYf6s", title: "JavaScript ES6 Modules", minutes: 8, lessonId: "javascript/modules-tooling", creator: "Web Dev Simplified" },
  { id: "89NJdbYTgJ8", title: "Vite Crash Course | Faster Alternative To CRA", minutes: 16, lessonId: "javascript/modules-tooling", creator: "Traversy Media" },
  // react/react-components
  { id: "zFdDdPMyIAo", title: "React 19 Tutorial - 4 - Components", minutes: 7, lessonId: "react/react-components", creator: "Codevolution" },
  { id: "JQBaytmgmGo", title: "React 19 Tutorial - 8 - Props", minutes: 10, lessonId: "react/react-components", creator: "Codevolution" },
  // react/react-state
  { id: "MCIfZlQlmSc", title: "React 19 Tutorial - 24 - useState with Objects", minutes: 9, lessonId: "react/react-state", creator: "Codevolution" },
  { id: "m0FUyg5ntlM", title: "React 19 Tutorial - 25 - useState with Arrays", minutes: 9, lessonId: "react/react-state", creator: "Codevolution" },
  { id: "peewECGtPCI", title: "React 19 Tutorial - 15 - Event Handling", minutes: 8, lessonId: "react/react-state", creator: "Codevolution" },
  // react/react-effects
  { id: "0ZJgIjIuY7U", title: "Learn useEffect In 13 Minutes", minutes: 14, lessonId: "react/react-effects", creator: "Web Dev Simplified" },
  { id: "qdCHEUaFhBk", title: "Full React Tutorial #17 - Fetching Data with useEffect", minutes: 8, lessonId: "react/react-effects", creator: "Net Ninja" },
  { id: "MFj_S0Nof90", title: "Why I Don't Use useEffect In My React Components", minutes: 10, lessonId: "react/react-effects", creator: "Web Dev Simplified" },
  // react/react-routing-tailwind
  { id: "pfaSUYaSgRo", title: "Ultimate Tailwind CSS Tutorial // Build a Discord-inspired Animated Navbar", minutes: 13, lessonId: "react/react-routing-tailwind", creator: "Fireship" },
  // nextjs-typescript/typescript
  { id: "ahCwqrYpIuM", title: "TypeScript - The Basics", minutes: 12, lessonId: "nextjs-typescript/typescript", creator: "Fireship" },
  { id: "ydkQlJhodio", title: "How to use TypeScript with React... But should you?", minutes: 7, lessonId: "nextjs-typescript/typescript", creator: "Fireship" },
  { id: "KpA6oEaCHtk", title: "React TypeScript Tutorial - 3 - Typing Props", minutes: 6, lessonId: "nextjs-typescript/typescript", creator: "Codevolution" },
  { id: "EcCTIExsqmI", title: "Learn TypeScript Generics In 13 Minutes", minutes: 13, lessonId: "nextjs-typescript/typescript", creator: "Web Dev Simplified" },
  // nextjs-typescript/nextjs-app-router
  { id: "Sklc_fQBmcs", title: "Next.js in 100 Seconds // Plus Full Beginner's Tutorial", minutes: 12, lessonId: "nextjs-typescript/nextjs-app-router", creator: "Fireship" },
  { id: "9602Yzvd7ik", title: "Next.js 15 Tutorial - 5 - Routing", minutes: 6, lessonId: "nextjs-typescript/nextjs-app-router", creator: "Codevolution" },
  { id: "NK-8a8EzWrU", title: "Next.js 15 Tutorial - 14 - Layouts", minutes: 4, lessonId: "nextjs-typescript/nextjs-app-router", creator: "Codevolution" },
  { id: "27Uj6BeIDV0", title: "Next.js 15 Tutorial - 35 - Route Handlers", minutes: 6, lessonId: "nextjs-typescript/nextjs-app-router", creator: "Codevolution" },
  // nextjs-typescript/nextjs-data-performance
  { id: "gSSsZReIFRk", title: "Next.js App Router: Routing, Data Fetching, Caching", minutes: 15, lessonId: "nextjs-typescript/nextjs-data-performance", creator: "Vercel" },
  { id: "O94ESaJtHtM", title: "Next.js Server Actions... 5 awesome things you can do", minutes: 8, lessonId: "nextjs-typescript/nextjs-data-performance", creator: "Beyond Fireship" },
  { id: "xWFbnrTap3M", title: "Next.js 15 Tutorial - 74 - Forms with Server Actions", minutes: 6, lessonId: "nextjs-typescript/nextjs-data-performance", creator: "Codevolution" },
  // backend-databases/node-express-apis
  { id: "-MTSQjw5DrM", title: "RESTful APIs in 100 Seconds // Build an API from Scratch with Node.js Express", minutes: 11, lessonId: "backend-databases/node-express-apis", creator: "Fireship" },
  { id: "ENrzD9HAZK4", title: "Node.js Ultimate Beginner's Guide in 7 Easy Steps", minutes: 16, lessonId: "backend-databases/node-express-apis", creator: "Fireship" },
  { id: "7OzNVIxPLH0", title: "Introduction to POSTMAN for REST API's", minutes: 15, lessonId: "backend-databases/node-express-apis", creator: "Piyush Garg" },
  // backend-databases/sql-databases
  { id: "4QN1BzxF8wM", title: "I tried 8 different Postgres ORMs", minutes: 10, lessonId: "backend-databases/sql-databases", creator: "Beyond Fireship" },
  { id: "dHTGEQnogPw", title: "How database migrations work when using Drizzle ORM", minutes: 6, lessonId: "backend-databases/sql-databases", creator: "Web Dev Cody" },
  // backend-databases/authentication
  { id: "7Q17ubqLfaM", title: "What Is JWT and Why Should You Use JWT", minutes: 15, lessonId: "backend-databases/authentication", creator: "Web Dev Simplified" },
  { id: "QzntvHz23tw", title: "Token vs Session Authentication | Authentication Explained", minutes: 15, lessonId: "backend-databases/authentication", creator: "Piyush Garg" },
  // backend-databases/security-testing
  { id: "pD6C1-zSxIM", title: "Cross-Site Scripting Explained with Examples and How to Prevent XSS with Content Security Policy", minutes: 19, lessonId: "backend-databases/security-testing", creator: "Hussein Nasser" },
  { id: "FgnxcUQ5vho", title: "Introduction To Testing In JavaScript With Jest", minutes: 14, lessonId: "backend-databases/security-testing", creator: "Web Dev Simplified" },
  // ai-and-careers/ai-apis
  { id: "UQamG425RD0", title: "How To Use ChatGPT With JavaScript (NodeJS & Express)", minutes: 6, lessonId: "ai-and-careers/ai-apis", creator: "Tom Is Loading" },
  { id: "9oCS-VQupoc", title: "Master OpenAI EMBEDDING API (super simple!)", minutes: 18, lessonId: "ai-and-careers/ai-apis", creator: "Code with Ania Kubów" },
  // ai-and-careers/ai-chat-streaming
  { id: "mG8UupGkbGo", title: "I built a *streaming* AI chat app", minutes: 4, lessonId: "ai-and-careers/ai-chat-streaming", creator: "Beyond Fireship" },
  { id: "UDm-hvwpzBI", title: "Hands on with the Vercel AI SDK 3.1", minutes: 13, lessonId: "ai-and-careers/ai-chat-streaming", creator: "Vercel" },
  // ai-and-careers/production-deploy
  { id: "AiiGjB2AxqA", title: "Deploying Next.js to Vercel", minutes: 6, lessonId: "ai-and-careers/production-deploy", creator: "Vercel" },
  { id: "nZrAgov_-D8", title: "Environments on Vercel", minutes: 12, lessonId: "ai-and-careers/production-deploy", creator: "Vercel" },
  // ai-and-careers/job-ready
  { id: "nrWGr2OvBD4", title: "10 Web Developer Portfolio Tips", minutes: 9, lessonId: "ai-and-careers/job-ready", creator: "Traversy Media" },
  { id: "1t1_a1BZ04o", title: "How to NOT Fail a Technical Interview", minutes: 8, lessonId: "ai-and-careers/job-ready", creator: "Fireship" },
];

/** The week's main video: the first one listed for it. */
export const videoFor = (lessonId: string) => videos.find((v) => v.lessonId === lessonId);

/** All videos for a week, in the order they play: the main video first, then the rest as listed. */
export const videosFor = (lessonId: string) => videos.filter((v) => v.lessonId === lessonId);

/** URL segment of a week's n-th video (0-based): "video", "video-2", "video-3"... */
export const videoSlug = (index: number) => (index === 0 ? "video" : `video-${index + 1}`);
