/**
 * @typedef {'frontend' | 'fullstack' | 'devtools' | 'ai' | 'backend-security'} Lens
 * @typedef {{
 *   id: string,            // the backup folder name without the date prefix, e.g. 'jessquery'
 *   name: string,
 *   started: string,       // 'YYYY-MM' from the folder prefix
 *   ended?: string,        // 'YYYY-MM' from the README's Active range when it says so
 *   backupPath: string,    // relative to the backup root, e.g. 'projects/2023-10_jessquery';
 *                          // '' for an entry that is a line across folders (sitting 13)
 *   liveRepo?: string,     // '~/repos/<name>' when one exists
 *   stars?: number,
 *   origin: 'original' | 'tutorial' | 'fork' | 'assistant-answer' | 'mixed',
 *   authorship: string,    // one honest sentence: whose code it is and how we know
 *   summary: string,       // one sentence: what it is
 *   tier: 'portfolio' | 'timeline' | 'archive',
 *   lenses: Lens[],        // empty for archive
 *   privacy: 'public' | 'scrubbed' | 'write-up-only' | 'private',
 *   demo: 'single-file' | 'needs-server' | 'none',
 *   lineage: string[],     // what it led to: other ids here, or 'make-a/<module>', etc.
 *   questions: string[],   // what only the owner can answer
 * }} Project
 */

// notes/research is deliberately not catalogued: it is assistant prose, not work.

/** @type {Project[]} */
export const projects = [
  {
    id: '100devs-calculator',
    name: '100devs-calculator',
    started: '2022-03',
    backupPath: 'projects/2022-03_100devs-calculator',
    origin: 'tutorial',
    authorship: 'Built along with a calculator video (Web Dev Simplified\'s, by its method ' +
      'names) for the 100Devs Project001 assignment, in one commit (0a7aba2), and changed "a ' +
      'decent amount between the two calculators to make it my own" (sitting 7).',
    summary: 'His answer to the first 100Devs assignment, a calculator in plain JavaScript.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'codewars-demo',
    name: 'codewars-demo',
    started: '2022-05',
    backupPath: 'projects/2022-05_codewars-demo',
    origin: 'original',
    authorship: 'His own solutions to Codewars\' kata, with his notes and amend.js, a script ' +
      'that sets commit dates by hand (89636bb).',
    summary: '222 Codewars kata solutions with his notes, 2022 to 2024. Shown by its span only, ' +
      'since its commit dates were set by hand. Two kata chats of December 2024 are told inside ' +
      'it (sitting 9).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'jazzypants1989',
    name: 'jazzypants1989',
    started: '2022-05',
    backupPath: 'projects/2022-05_jazzypants1989',
    origin: 'original',
    authorship: 'His own text, on a profile-README generator\'s layout.',
    summary: 'His GitHub profile README, edited 2022 to 2023.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'crud-example',
    name: 'crud-example',
    started: '2022-06',
    backupPath: 'projects/2022-06_crud-example',
    origin: 'tutorial',
    authorship: 'A follow-along, likely the Star Wars quotes CRUD tutorial by its database ' +
      'names; the commits and their messages are his.',
    summary: 'His first Express and MongoDB CRUD app: "I am learning so much!" Its history holds ' +
      'an Atlas password, to be rewritten out (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'terpene-api-demo',
    name: 'terpene-api-demo',
    started: '2022-06',
    backupPath: 'projects/2022-06_terpene-api-demo',
    origin: 'original',
    authorship: 'His alone (22 commits), as is terpene-wiki. The later versions lean on a course ' +
      'template (terpene-server), create-react-app with a tutorial\'s auth hooks (terpene-beta), ' +
      'and the next-auth and with-mongodb-mongoose examples (terpene-ref-guide).',
    summary: 'The Cannabis Terpene Reference Guide, one card for its five repos, June to October ' +
      '2022: his first big project, before Electric Larry\'s, meant to fill the knowledge gap he ' +
      'saw in the cannabis industry (sitting 7). Told briefly, in his words: "I don\'t know if ' +
      'this got anywhere impressive enough to merit mentioning in much detail. I had big ideas!"',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'terpene-wiki',
    name: 'terpene-wiki',
    started: '2022-06',
    backupPath: 'projects/2022-06_terpene-wiki',
    origin: 'original',
    authorship: 'His own plain-JavaScript page for the API.',
    summary: 'A plain HTML page that looks a terpene up from the API. A version on the terpene ' +
      'card (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['terpene-api-demo'],
    questions: [],
  },
  {
    id: 'FullStackJS-demo',
    name: 'FullStackJS-demo',
    started: '2022-07',
    backupPath: 'projects/2022-07_FullStackJS-demo',
    origin: 'tutorial',
    authorship: 'A follow-along, likely the Full Stack Open phonebook exercise by its data; the ' +
      'commits are his.',
    summary: 'A small Express phonebook API, built in one day while learning Node.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'todo-list-express',
    name: 'todo-list-express',
    started: '2022-07',
    backupPath: 'projects/2022-07_todo-list-express',
    origin: 'fork',
    authorship: 'Leon Noel\'s 100Devs starter. His two commits (4370ebd, 995d128) comment every ' +
      'line, the course\'s explain-the-code homework.',
    summary: 'The 100Devs Express to-do app, with his comment on every line explaining it.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'fcc-react',
    name: 'fcc-react',
    started: '2022-08',
    backupPath: 'projects/2022-08_fcc-react',
    origin: 'tutorial',
    authorship: 'A follow-along of an animated React portfolio video (its name says ' +
      'freeCodeCamp); the personal text and links are his.',
    summary: 'A React portfolio built along with a video, partly personalised.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'first-react-project',
    name: 'first-react-project',
    started: '2022-08',
    backupPath: 'projects/2022-08_first-react-project',
    origin: 'tutorial',
    authorship: 'A beginner to-do tutorial, typed along; the commits and their messages are his.',
    summary: 'His first React app, a to-do list that saves to local storage: "New TECH, here we ' +
      'GO!"',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'react-portfolio',
    name: 'react-portfolio',
    started: '2022-08',
    backupPath: 'projects/2022-08_react-portfolio',
    origin: 'tutorial',
    authorship: 'Built from a portfolio template video; the personal content is his.',
    summary: 'His first React portfolio site, replaced by jessepence.com. Its phone number and ' +
      'CV are to be scrubbed from it and its history (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['jessepence.com'],
    questions: [],
  },
  {
    id: 'todo-mvc-auth-local',
    name: 'todo-mvc-auth-local',
    started: '2022-08',
    backupPath: 'projects/2022-08_todo-mvc-auth-local',
    origin: 'fork',
    authorship: 'The 100Devs starter, by the instructor and classmates. No commits of his.',
    summary: 'The 100Devs to-do starter with local login, forked as quotebook\'s base.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'traversy-demo',
    name: 'traversy-demo',
    started: '2022-08',
    backupPath: 'projects/2022-08_traversy-demo',
    origin: 'tutorial',
    authorship: 'A follow-along of a Traversy Media video ("changed to async from traversy", ' +
      'routes/auth.js:26), with the callbacks changed to async as he typed.',
    summary: 'A Google OAuth stories app, built along with a Traversy Media video.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'binary-upload-boom',
    name: 'binary-upload-boom',
    started: '2022-09',
    backupPath: 'projects/2022-09_binary-upload-boom',
    origin: 'fork',
    authorship: 'Leon Noel\'s 100Devs social-network starter. His four commits (02625c9 to ' +
      '968fbe5) add threaded, votable comments, one of them after "mayanwolfe way", a ' +
      'classmate\'s approach.',
    summary: 'The 100Devs social network, where he added threaded, votable comments: "recursive ' +
      'comments are EXTREMELY HARD on mongodb".',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'ecommerce1',
    name: 'ecommerce1',
    started: '2022-09',
    backupPath: 'projects/2022-09_ecommerce1',
    origin: 'original',
    authorship: 'His React front end with joke products, laid out like a common shop-clone ' +
      'tutorial (unverified).',
    summary: 'The first try at the store: "Old design of Electric Larry\'s... I should probably ' +
      'delete this." Told inside electric-larrys\' write-up (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['electric-larrys'],
    questions: [],
  },
  {
    id: 'project-manager',
    name: 'project-manager',
    started: '2022-09',
    backupPath: 'projects/2022-09_project-manager',
    origin: 'tutorial',
    authorship: 'A GraphQL follow-along, by its sample data Traversy\'s crash course; the ' +
      'commits are his.',
    summary: 'A client and project tracker on Express, MongoDB and Apollo: "Experimenting with ' +
      'GraphQL".',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'quotebook',
    name: 'quotebook',
    started: '2022-09',
    backupPath: 'projects/2022-09_quotebook',
    origin: 'fork',
    authorship: 'A 100Devs team project on the course\'s starter. The quote logic is mostly ' +
      'classmates\'; 13 of the 17 commits to its stylesheet are his. Credited to "a 100Devs ' +
      'team", naming no classmate.',
    summary: 'A quote-storage app built by a small 100Devs team, with most of its styling and ' +
      'mobile layout his.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'technotes',
    name: 'technotes',
    started: '2022-09',
    backupPath: 'projects/2022-09_technotes',
    origin: 'tutorial',
    authorship: 'A MERN follow-along, by its files Dave Gray\'s techNotes course.',
    summary: 'A MERN notes app with JWT login and roles. One card with technotes-frontend ' +
      '(sitting 7).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['technotes-frontend'],
    questions: [],
  },
  {
    id: 'technotes-frontend',
    name: 'technotes-frontend',
    started: '2022-09',
    backupPath: 'projects/2022-09_technotes-frontend',
    origin: 'tutorial',
    authorship: 'A follow-along, by its files Dave Gray\'s techNotes course.',
    summary: 'The React and RTK Query front end for technotes. Its README: "RTK Query is weird, ' +
      'and I don\'t think I actually like using it."',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'terpene-beta',
    name: 'terpene-beta',
    started: '2022-09',
    backupPath: 'projects/2022-09_terpene-beta',
    stars: 1,
    origin: 'original',
    authorship: 'His create-react-app project, with a tutorial\'s auth hooks; its only terpene ' +
      'content is the title.',
    summary: 'A React and Redux front end for terpene-server, mostly login and roles. A version ' +
      'on the terpene card (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['terpene-api-demo'],
    questions: [],
  },
  {
    id: 'terpene-server',
    name: 'terpene-server',
    started: '2022-09',
    backupPath: 'projects/2022-09_terpene-server',
    origin: 'original',
    authorship: 'His, on the 100Devs auth template: middleware/auth.js and multer.js are ' +
      'binary-upload-boom\'s.',
    summary: 'A Mongoose and Passport server for the guide, every list its own collection. A ' +
      'version on the terpene card (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['terpene-api-demo'],
    questions: [],
  },
  {
    id: 'ecommerce-mongo',
    name: 'ecommerce-mongo',
    started: '2022-10',
    backupPath: 'projects/2022-10_ecommerce-mongo',
    origin: 'original',
    authorship: 'His Express API, with JWT and Square, on the structure of the technotes course.',
    summary: 'A REST API for the store, with no front end: "gonna delete this probably". Told ' +
      'inside electric-larrys\' write-up (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['electric-larrys'],
    questions: [],
  },
  {
    id: 'ecommerce2',
    name: 'ecommerce2',
    started: '2022-10',
    backupPath: 'projects/2022-10_ecommerce2',
    origin: 'original',
    authorship: 'Started from Basir\'s next-amazona tutorial in one commit (d8e9a78), then ' +
      'reworked by him over five days.',
    summary: 'The second try, in Next.js: "Whoopsie doodles...". Told inside electric-larrys\' ' +
      'write-up (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['electric-larrys'],
    questions: [],
  },
  {
    id: 'electric-larrys',
    name: 'electric-larrys',
    started: '2022-10',
    backupPath: 'projects/2022-10_electric-larrys',
    liveRepo: '~/repos/electric-larrys',
    origin: 'original',
    authorship: 'Begun on 2022-10-12 from a fresh copy of Basir\'s next-amazona tutorial ' +
      '(df03c06), then built by hand for a close friend\'s store, which took real orders (149 ' +
      'commits to 2023-04, no trailers). The 2026 rework (Next 16.3 preview, Prisma 7, Stripe, ' +
      'Puck, Playwright, 128 commits, 125 with Claude trailers, a phased roadmap with 15 ADRs) ' +
      'is agent-built to his design, and not yet pushed.',
    summary: 'Multi-tenant self-hosted storefront grown from a friend\'s since-closed shop: one ' +
      'deploy serves many stores, pages composed in Puck, payments through Stripe, manual or ' +
      'Adyen, tenants isolated by Postgres RLS. To be built in several frameworks as a ' +
      'comparison (pairwork/prompt.md:284). Its write-up opens with the three earlier tries, ' +
      'ecommerce1, ecommerce-mongo and ecommerce2 (sitting 7).',
    tier: 'portfolio',
    lenses: ['fullstack'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'jessbook',
    name: 'jessbook',
    started: '2022-10',
    backupPath: 'projects/2022-10_jessbook',
    origin: 'tutorial',
    authorship: 'main follows Fireship\'s Next.js and Firebase app (README: "Fireship sucks, ' +
      'dude."); branch better is a rewrite in React and TypeScript with no course found under ' +
      'it.',
    summary: 'A guestbook to learn Firebase, built twice in four days.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'next-js-test',
    name: 'next-js-test',
    started: '2022-10',
    backupPath: 'projects/2022-10_next-js-test',
    origin: 'tutorial',
    authorship: 'A Next.js crash course, probably Traversy\'s, typed along; the jokes and the ' +
      '2023 next-auth additions (6448cd3) are his.',
    summary: 'His first Next.js app, a news site: "My first Next.Js App (I already love it.)" ' +
      'Part of the October 2–3 framework card (sitting 7).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'next-meetup',
    name: 'next-meetup',
    started: '2022-10',
    backupPath: 'projects/2022-10_next-meetup',
    origin: 'tutorial',
    authorship: 'Academind\'s meetups app by its code, typed along in one day.',
    summary: 'One more Next.js tutorial, the next day: "Okay, I picked Next.Js." Part of the ' +
      'October 2–3 framework card (sitting 7).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'react-form-fun',
    name: 'react-form-fun',
    started: '2022-10',
    backupPath: 'projects/2022-10_react-form-fun',
    origin: 'tutorial',
    authorship: 'By its names, Web Dev Simplified\'s multi-step form video. dcfd272 makes it ' +
      '"slightly more accessible"; the form-generator library was his idea, and was dropped.',
    summary: 'A multi-step React form in TypeScript, meant to grow into a form-generator ' +
      'library.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['forms'],
    questions: [],
  },
  {
    id: 'remix-blog',
    name: 'remix-blog',
    started: '2022-10',
    backupPath: 'projects/2022-10_remix-blog',
    origin: 'tutorial',
    authorship: 'A Remix crash course, probably Traversy\'s, typed along and left unfinished.',
    summary: 'A Remix blog with Prisma and login: "Okay, but I have to try Remix too... Last ' +
      'Framework, I swear!!" Part of the October 2–3 framework card (sitting 7).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'strapping-young-lad',
    name: 'strapping-young-lad',
    started: '2022-10',
    backupPath: 'projects/2022-10_strapping-young-lad',
    origin: 'original',
    authorship: 'His, from a starter (sitting 1). His later commit 23000d4 adds Auth0 login and ' +
      'Stripe checkout.',
    summary: 'A Next.js 13 shop on a Strapi backend, with Stripe and Auth0: "It\'s pretty ' +
      'powerful, but also a bit unwieldy."',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'terpene-ref-guide',
    name: 'terpene-ref-guide',
    started: '2022-10',
    backupPath: 'projects/2022-10_terpene-ref-guide',
    origin: 'original',
    authorship: 'The next-auth example and, by its leftovers, Next.js\'s with-mongodb-mongoose ' +
      'example (Pet renamed to Post), wired together by him in one day.',
    summary: 'The guide\'s last version ("Version 3.0"), one Next.js app. A version on the ' +
      'terpene card (sitting 7).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['terpene-api-demo'],
    questions: [],
  },
  {
    id: 'client-side-routing',
    name: 'client-side-routing',
    started: '2022-11',
    backupPath: 'projects/2022-11_client-side-routing',
    origin: 'original',
    authorship: 'His own; no course or starter found.',
    summary: 'His own router and shop in one HTML file and a 12-line Express server: the working ' +
      'draft of the 15-post client-side-routing series, begun a week later.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['jesseddit'],
    questions: [],
  },
  {
    id: 'cra-killer',
    name: 'cra-killer',
    started: '2022-11',
    backupPath: 'projects/2022-11_cra-killer',
    origin: 'original',
    authorship: 'With JLarky. By commit author, Jesse wrote the four routing versions ' +
      '(2022-11-26) and the first Astro SPA; JLarky made 14 of the 20 commits: the pnpm ' +
      'monorepo, the Tailwind Astro and Vite versions, and the start scripts.',
    summary: 'One small React shop routed four ways (React Router 5, 6, 6.4 data loaders, ' +
      'TanStack Router), then run unchanged under Vite and Astro: the "mystery afoot".',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'fastify-prisma-api',
    name: 'fastify-prisma-api',
    started: '2022-11',
    backupPath: 'projects/2022-11_fastify-prisma-api',
    origin: 'original',
    authorship: 'His, from a starter (sitting 1). d4b6bd9 moves hashing to bcryptjs and adds ' +
      'graceful shutdowns.',
    summary: 'A typed REST API with Fastify, Prisma, PostgreSQL, zod validation, JWT login and ' +
      'Swagger docs.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'jesseddit',
    name: 'jesseddit',
    started: '2022-11',
    backupPath: 'projects/2022-11_jesseddit',
    stars: 2,
    origin: 'original',
    authorship: 'Jesse\'s own prose: about 65k words of MDX; Astro SSR with Solid islands, a ' +
      'GitHub login and threaded comments on Prisma (2022-12 to 2023-11). 98 commits, two ' +
      'with a Claude trailer (the 2026-11-05 self-host and the 2026-11-30 comment fix).',
    summary: 'The tech blog (jessedit.tech, Astro 3.5, self-hosted on vps1 since 2026-11-05): ' +
      'client-side-routing (15 posts, about 29k words by 2022-12-18, revised through 2023) and ' +
      'into-the-future (9, 2023-04-11 to 05-13, 27k); the RSC series (from 2023-08-17) has 3 ' +
      'posts live, over 30k more words of drafts in git history, and 10 of 15 chapters (about ' +
      '80k words) lost in the crash. Its card also tells into-the-future\'s demos, the async-JS ' +
      'plan and the comments\' prototype (sitting 8).',
    tier: 'portfolio',
    lenses: ['frontend', 'fullstack', 'backend-security'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['rsc-from-scratch'],
    questions: [],
  },
  {
    id: 'astro-docs-template',
    name: 'astro-docs-template',
    started: '2023-02',
    backupPath: 'projects/2023-02_astro-docs-template',
    stars: 11,
    origin: 'original',
    authorship: 'Jesse\'s 32 commits (2023-02-02 to 02-21), made for QGP\'s docs, layout taken ' +
      'from the T3 docs (README.md:37). Three Claude commits (2026-09-23, an Astro 7 upgrade) ' +
      'sit unmerged on a branch.',
    summary: 'Astro Content Collections docs template: tables of contents built from the ' +
      'folder tree and each page\'s headings, search, OG cards; deployed on Netlify.',
    tier: 'portfolio',
    lenses: ['frontend'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'nextjs-test',
    name: 'nextjs-test',
    started: '2023-02',
    backupPath: 'projects/2023-02_nextjs-test',
    origin: 'original',
    authorship: 'His own, on create-next-app: a cut-down copy of the store\'s login and admin ' +
      'pages.',
    summary: 'Pushed as a Next.js bug report (2023-02-28 to 03-24); the bug is not recorded. Its ' +
      'commented login and shop details are scrubbed first (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'navigation-api-view-transitions',
    name: 'navigation-api-view-transitions',
    started: '2023-03',
    backupPath: 'projects/2023-03_navigation-api-view-transitions',
    origin: 'original',
    authorship: 'His own, one commit (2023-03-15) on a Vite starter.',
    summary: 'A 70-line React router on the Navigation API and View Transitions, the first draft ' +
      'of the router 16 days later. Inside the React router\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['react-router-navigation-viewtransitions'],
    questions: [],
  },
  {
    id: 'react-router-navigation-viewtransitions',
    name: 'react-router-navigation-viewtransitions',
    started: '2023-03',
    backupPath: 'projects/2023-03_react-router-navigation-viewtransitions',
    origin: 'original',
    authorship: 'Jesse\'s own, 5 commits (2023-03-31 to 10-31). In his words: "I was much ' +
      'earlier, but I hate publishing unpolished work." Noam\'s library came out first.',
    summary: 'An 82-line App.tsx wrapping the Navigation API and View Transitions around ' +
      'React.lazy routes, three weeks after View Transitions shipped in Chrome 111; the README ' +
      'points to noamr/use-view-transitions. Private on GitHub.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'astro-bug-report',
    name: 'astro-bug-report',
    started: '2023-04',
    backupPath: 'projects/2023-04_astro-bug-report',
    origin: 'original',
    authorship: 'His own, on the Astro starter: a cut-down copy of into-the-future chapter 5.',
    summary: 'Pushed as an Astro bug report (2023-04-16); the bug is not recorded.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'deno-real-store',
    name: 'deno-real-store',
    started: '2023-05',
    backupPath: 'projects/2023-05_deno-real-store',
    origin: 'original',
    authorship: 'His own: the blog\'s shop demo, the same public/ folder as into-the-future ' +
      'chapter 8\'s, pushed the same day with a 56-line Deno server and Stripe Checkout.',
    summary: 'into-the-future chapter 8\'s vanilla-JS shop on Deno, the one 2023 demo his 2023 ' +
      'site listed as a project (real-store.deno.dev).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['jesseddit'],
    questions: [],
  },
  {
    id: 'into-the-future',
    name: 'into-the-future',
    started: '2023-05',
    backupPath: 'projects/2023-05_into-the-future',
    origin: 'original',
    authorship: 'His own, 26 commits (2023-05-01 to 05-24): the demos behind his own prose.',
    summary: 'The demos for the nine-chapter into-the-future series: one small shop rebuilt with ' +
      'classic scripts, ES modules, the Navigation API, View Transitions, TypeScript, bundlers ' +
      'and import maps, Deno and Astro. Inside the blog\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['jesseddit'],
    questions: [],
  },
  {
    id: 'jessepence.com',
    name: 'jessepence.com',
    started: '2023-05',
    backupPath: 'projects/2023-05_jessepence.com',
    liveRepo: '~/repos/jessepence.com',
    stars: 1,
    origin: 'original',
    authorship: 'His own site on an Astro starter (20 commits, 2023-05-14 to 10-27). By its ' +
      'README it began as his first React project, "mostly a 1-1 copy of some Youtube tutorial" ' +
      '(react-portfolio), and was replaced piece by piece.',
    summary: 'The 2023 portfolio in Astro and UnoCSS: "It\'s... a bit much". Its contact details ' +
      'stay public (sitting 8). The new portfolio is built in the same repo from 2026-11-30.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'jovialpenguin.com',
    name: 'jovialpenguin.com',
    started: '2023-05',
    backupPath: 'projects/2023-05_jovialpenguin.com',
    liveRepo: '~/repos/jovialpenguin.com',
    origin: 'original',
    authorship: 'His own page on the Astro starter (2023-05-18); the 2025 commits are Google ' +
      'Analytics tests.',
    summary: 'A one-page placeholder for a small web studio, floated while job hunting. Inside ' +
      'the 2023 site\'s line (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['jessepence.com'],
    questions: [],
  },
  {
    id: 'snippet-gist_code-js-test-js',
    name: 'gist_code-js-test-js',
    started: '2023-06',
    backupPath: 'snippets/2023/2023-06-14_gist_code-js-test-js',
    origin: 'original',
    authorship: 'His own throwaway test.',
    summary: 'A gist that tries three ways to import a module from another gist, ending with ' +
      'esm.sh\'s build service.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'astro-upload',
    name: 'astro-upload',
    started: '2023-06',
    backupPath: 'projects/2023-06_astro-upload',
    origin: 'original',
    authorship: 'His own demo on the Astro starter (2023-06-26).',
    summary: 'An upload that keeps running and reporting across page loads, through a service ' +
      'worker and a BroadcastChannel. Inside fetch-upload-progress\'s line (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['fetch-upload-progress'],
    questions: [],
  },
  {
    id: 'myxa',
    name: 'myxa',
    started: '2023-06',
    ended: '2025-08',
    backupPath: 'projects/2023-06_myxa',
    liveRepo: '~/repos/node/myxa',
    origin: 'mixed',
    authorship: 'simple-myxa (2023-06-30 to 07-05) is his, six commits under his account, before ' +
      'the chat record begins. The 2024 history is 25 chat folders, each starting from his ' +
      'latest paste; the code moves between chats in forms the replies did not contain. The 2025 ' +
      'library in ~/repos/node/myxa grows from his 2024-08-05 useSignal paste.',
    summary: 'His playground framework. In 2023, three versions of one toy framework with a ' +
      'nested router on the Navigation API (package "shitty-remix"); in 2024, chats on slots, ' +
      'signals, Reactively and stores; in 2025, a signal library (v1.0.9). The name: free four ' +
      'letters on npm, because it "myxed (sic) together elements of various different ' +
      'frameworks" (sitting 8). It shares names, not code, with statedom and make-a.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['reactive', 'statedom', 'make-a/state', 'make-a/view'],
    questions: [],
  },
  {
    id: 'react-state-management',
    name: 'react-state-management',
    started: '2023-06',
    backupPath: 'projects/2023-06_react-state-management',
    origin: 'original',
    authorship: 'Jesse\'s own, one commit ("init", 2023-06-28), no README.',
    summary: 'One shopping cart built with Jotai, Zustand and Valtio; only Jotai is wired in. ' +
      'His GitHub description: "I was trying to see which one I liked best. I picked Jotai."',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'rsc-from-scratch',
    name: 'rsc-from-scratch',
    started: '2023-06',
    backupPath: 'projects/2023-06_rsc-from-scratch',
    stars: 8,
    origin: 'original',
    authorship: 'Jesse\'s answers to the challenges ending Dan Abramov\'s "RSC From Scratch. ' +
      'Part 1" (his blog credits it, 1-background.mdx:138); chapter 1 is the article\'s blog ' +
      '(agent\'s reading). YouTube walkthrough.',
    summary: 'Nine chapters (17 runnable versions) building React Server Components by hand: ' +
      'server actions, streaming, and client components through a runtime transform.',
    tier: 'portfolio',
    lenses: ['frontend', 'fullstack'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['tiny-rsc'],
    questions: [],
  },
  {
    id: 'view-transitions-live-mpa',
    name: 'view-transitions-live-mpa',
    started: '2023-06',
    backupPath: 'projects/2023-06_view-transitions-live-mpa',
    origin: 'fork',
    authorship: 'Maxi Ferreira\'s demo, copied in (not a GitHub fork): "I DIDN\'T MAKE 90% OF ' +
      'THE CODE". His change swaps the navigation script for the view-transition meta tag and ' +
      'compares three ways to keep the video across pages.',
    summary: 'Maxi Ferreira\'s View Transitions demo as a multi-page app. Inside the React ' +
      'router\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['react-router-navigation-viewtransitions'],
    questions: [],
  },
  {
    id: 'vscode-theme',
    name: 'vscode-theme',
    started: '2023-07',
    backupPath: 'projects/2023-07_vscode-theme',
    origin: 'original',
    authorship: 'His own colours in the VS Code theme template, one commit (2023-07-25).',
    summary: 'A dark green VS Code theme made for his mild deutan colour-blindness (sitting 8). ' +
      'No sign it was published to the Marketplace.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'tiny-rsc',
    name: 'tiny-rsc',
    started: '2023-08',
    backupPath: 'projects/2023-08_tiny-rsc',
    origin: 'original',
    authorship: 'His own, four commits (2023-08-21, and two HTML tweaks on 11-09).',
    summary: 'React Server Components in 75 lines: one Express route streaming a Flight payload ' +
      'with an async component and Suspense. Inside rsc-from-scratch\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'vt-live-astro',
    name: 'vt-live-astro',
    started: '2023-08',
    backupPath: 'projects/2023-08_vt-live-astro',
    origin: 'fork',
    authorship: 'Maxi Ferreira\'s demo, copied in (not a GitHub fork): "99% of the code" is ' +
      'upstream\'s. His change is Astro\'s built-in View Transitions.',
    summary: 'The same demo on Astro\'s experimental View Transitions. Inside the React ' +
      'router\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['react-router-navigation-viewtransitions'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_async-js-article-demos',
    name: 'chatgpt_async-js-article-demos',
    started: '2023-09',
    backupPath: 'snippets/2023/2023-09-26_chatgpt_async-js-article-demos',
    origin: 'assistant-answer',
    authorship: 'His 25-to-30 article plan and format rules ("I\'ll provide the text files"); ' +
      'every demo is the assistant\'s.',
    summary: 'Demos from a September 2023 chat planning a history of asynchronous JavaScript. ' +
      'Many of its topics went into the RSC series\' "Reviving Thenables" draft; he was ' +
      '"flirting with combining the series with the RSC stuff as the culmination" (sitting 8). ' +
      'Inside the blog\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['jesseddit'],
    questions: [],
  },
  {
    id: 'fetch-upload-progress',
    name: 'fetch-upload-progress',
    started: '2023-09',
    backupPath: 'projects/2023-09_fetch-upload-progress',
    stars: 1,
    origin: 'original',
    authorship: 'His own (20 commits, 2023-09-04); the README credits ChatGPT for the openssl ' +
      'line, the first trace of chat use in the backup.',
    summary: 'A small fetch wrapper that reports upload progress by streaming the request body, ' +
      'with an HTTP/2 test server and tests; Chromium only. astro-upload, the June try with a ' +
      'service worker, is told inside it (sitting 8).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'node-streams',
    name: 'node-streams',
    started: '2023-09',
    ended: '2025-08',
    backupPath: 'projects/2023-09_node-streams',
    origin: 'assistant-answer',
    authorship: 'Two halves. A 2023-09-21 ChatGPT chat seeded by his pastes of Node\'s stream ' +
      'implementer docs, mostly the assistant\'s demos; one message pastes a rewritten JSON ' +
      'validator, which the backup\'s notes call his. The 2025 half is files he copied by hand ' +
      'from later chats, since deleted, including a copy of that validator with two bugs fixed.',
    summary: 'Node.js and web streams learning demos: Writable, Duplex and Transform examples ' +
      'from the 2023 chat, and a 2025 curriculum recovered by hand.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_class-desugaring-examples',
    name: 'chatgpt_class-desugaring-examples',
    started: '2023-10',
    backupPath: 'snippets/2023/2023-10-31_chatgpt_class-desugaring-examples',
    origin: 'assistant-answer',
    authorship: 'Chat output answering his questions; he used it to learn.',
    summary: 'ES6 class syntax beside equivalent constructor and prototype code.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'droxy',
    name: 'droxy',
    started: '2023-10',
    ended: '2025-08',
    backupPath: 'projects/2023-10_droxy',
    liveRepo: '~/repos/node/droxy',
    stars: 2,
    origin: 'original',
    authorship: 'His own, three commits (2023-10-16 to 21), cut down from jessquery of the same ' +
      'weeks: its index.js keeps the queue and the Proxy, without the priority queue.',
    summary: 'jessquery\'s "scrawny kid brother": 26 of its 43 methods in one 374-line file, ' +
      'about 2kb. Inside jessquery\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['jessquery'],
    questions: [],
  },
  {
    id: 'jessquery',
    name: 'jessquery',
    started: '2023-10',
    backupPath: 'projects/2023-10_jessquery',
    liveRepo: '~/repos/node/jessquery',
    stars: 118,
    origin: 'original',
    authorship: 'Jesse\'s own library (2023; droxy\'s index.js keeps the 2023 queue and proxy). ' +
      'The repo is now v3 (2026-07: signals, sanitizer, a v4 design doc), built with agents.',
    summary: 'Zero-dependency Proxy-wrapped DOM handle (~4.4kb); its real invention is a ' +
      'per-handle async command queue, so .wait(), .transition() and promise arguments ' +
      'sequence.',
    tier: 'portfolio',
    lenses: ['frontend', 'devtools'],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['droxy', 'statedom'],
    questions: [],
  },
  {
    id: 'dontlookatme',
    name: 'dontlookatme',
    started: '2023-11',
    backupPath: 'projects/2023-11_dontlookatme',
    origin: 'original',
    authorship: 'A Next 14 starter with Prisma and valibot installed; nothing written.',
    summary: 'An unstarted project ("tingle"), private on GitHub.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'jessedit-prototype',
    name: 'jessedit-prototype',
    started: '2023-11',
    backupPath: 'projects/2023-11_jessedit-prototype',
    origin: 'original',
    authorship: 'His own, on a SolidStart scaffold, with nine server$ wrappers around Prisma ' +
      'calls. He met the idea in Ryan Carniato\'s streams, from early 2023 (sitting 8).',
    summary: 'SolidStart and Prisma prototype of the blog\'s threaded comments, built 2023-04-01 ' +
      'to 03 (by its migrations) and pushed 2023-11-06; CommentItem moved into the blog on ' +
      '2023-04-04. Its tracked .env and dev.db are scrubbed first (sitting 8). Inside the ' +
      'blog\'s card (sitting 8).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['jesseddit'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_pre-es6-constructors-vs-classes',
    name: 'chatgpt_pre-es6-constructors-vs-classes',
    started: '2023-12',
    backupPath: 'snippets/2023/2023-12-25_chatgpt_pre-es6-constructors-vs-classes',
    origin: 'assistant-answer',
    authorship: 'Chat output answering his questions ("just code"); a follow-up to the October ' +
      'chat, used to learn.',
    summary: 'Pre-ES6 constructors and prototype inheritance compared with ES6 classes.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'forms',
    name: 'forms',
    started: '2024-03',
    ended: '2025-08',
    backupPath: 'projects/2024-03_forms',
    origin: 'mixed',
    authorship: 'A React form library he pasted whole into two chats on 2024-03-31, "going ' +
      'relatively well so far", asking how to add selects, radios and ranges. Both replies ' +
      'sketched valibot features that do not exist ("that\'s not how valibot works."). Four more ' +
      'files were copied out of deleted chats in 2025; two of them read as assistant drafts ' +
      '(agent\'s reading).',
    summary: 'DynamicForm: a React form (fields, labels, errors, action buttons) generated from ' +
      'a valibot schema, with server-action style submits; March 2024. In his words (sitting 9): ' +
      '"An RSC native form library, but I was already thinking about how something like that ' +
      'would fit into my budding framework. It naturally follows from type-safe RPC\'s."',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'sanitize-prollyfill',
    name: 'sanitize-prollyfill',
    started: '2024-06',
    ended: '2025-08',
    backupPath: 'projects/2024-06_sanitize-prollyfill',
    origin: 'assistant-answer',
    authorship: 'An assistant\'s code to his brief: he pasted MDN\'s text ("Browsers have ' +
      'temporarily stopped allowing this API"), set the rules (no dependencies, fully featured, ' +
      'check before touching the prototype), ran it and reported a failure. The kept file is the ' +
      'reply to his one-minute return on 2025-08-29.',
    summary: 'Dependency-free prollyfill of the HTML Sanitizer API (setHTML, Sanitizer, ' +
      'parseHTML), 583 lines, written for jessquery (his answer, sitting 9) on 2024-06-18 and ' +
      'revised against the 2025 draft. jessquery never imported it, and its 3.0 replaced setHTML ' +
      'with its own sanitizer. Inside jessquery\'s card (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['jessquery'],
    questions: [],
  },
  {
    id: 'wowter',
    name: 'wowter',
    started: '2024-07',
    ended: '2025-08',
    backupPath: 'projects/2024-07_wowter',
    liveRepo: '~/repos/node/wowter',
    origin: 'mixed',
    authorship: 'His design and his router: "this router I built for Node", pasted into each ' +
      'adapter chat, and a Claude Project whose instructions are his requirements (one adapter ' +
      'per runtime, WHATWG streams, "the backend for my full-stack framework"). Assistants ' +
      'drafted the adapter split and helpers. He turned down a draft that did not follow his ' +
      'design, and the route matcher moves between chats in forms no surviving reply contains.',
    summary: 'A Node router built from nested route objects keyed by path, with express-style ' +
      'middleware and static serving (July to September 2024), reworked toward one adapter per ' +
      'runtime; only Node ran. Published on npm (1.0.11), and the line may link it (sitting 9). ' +
      'Three copies in three shapes: the 2024-09-04 Project files are the fullest router ' +
      '(agent\'s reading). A named predecessor of make-a\'s router, with no code carried. Joins ' +
      'the rebuilt 2024 framework (sitting 9).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['make-a/router'],
    questions: [],
  },
  {
    id: 'snippet-claude_mvc-mvvm-mvp-todo',
    name: 'claude_mvc-mvvm-mvp-todo',
    started: '2024-09',
    backupPath: 'snippets/2024/2024-09-01_claude_mvc-mvvm-mvp-todo',
    origin: 'assistant-answer',
    authorship: 'His question ("like I\'m a 10 year old who knows JS"); the assistant\'s ' +
      'explanation and code.',
    summary: 'Three small to-do apps contrasting MVC, MVVM and MVP in plain JavaScript. ' +
      'mvc-todo.js never defines its Todo class.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'concurrently',
    name: 'concurrently',
    started: '2024-09',
    ended: '2025-08',
    backupPath: 'projects/2024-09_concurrently',
    origin: 'mixed',
    authorship: 'He arrived with a 182-line runner that runs (his paste opens the 2024-09-03 ' +
      'chat) and asked for a programmatic API; an assistant added groups, retries and about ' +
      'twenty options. He reported one version broken from his terminal. The chat\'s last file ' +
      'is cut off at line 400 and does not parse.',
    summary: 'Node command runner with a concurrency cap, coloured prefixed output and ' +
      'timeouts, as a CLI and as runConcurrently(); one evening in September 2024. The 2025 ' +
      'recovered one.js is a sibling from a deleted chat. Named on the rebuilt 2024 ' +
      'framework\'s card, as the command runner of the same autumn (his choice, sitting 9); it ' +
      'is not rebuilt.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['match'],
    questions: [],
  },
  {
    id: 'rpc',
    name: 'rpc',
    started: '2024-09',
    backupPath: 'projects/2024-09_rpc',
    origin: 'mixed',
    authorship: 'His brief and his design: a 177-line message on per-call hooks, an onRevert ' +
      'hook and the call shape, with a CORS server and tests pasted in. The three libraries are ' +
      'assistants\' output, which he found lacking. Reading JSDoc from the source file was his ' +
      'idea in one chat; two days later he questioned the same idea from another assistant.',
    summary: 'Four days in September 2024 on a typed, dependency-free RPC system: a survey of ' +
      'twelve RPC designs from Xerox Courier to React Server Components, then three unfinished ' +
      'attempts with lifecycle hooks and runtime validation. Its "one source of truth" problem ' +
      'carries into validator four days later (agent\'s reading; no code). Joins the rebuilt ' +
      '2024 framework (sitting 9).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['validator'],
    questions: [],
  },
  {
    id: 'validator',
    name: 'validator',
    started: '2024-09',
    ended: '2025-08',
    backupPath: 'projects/2024-09_validator',
    origin: 'mixed',
    authorship: 'He set the goal (a Zod-like validator in JSDoc, types inferred from the schema, ' +
      'one source of truth) and carried a working copy from chat to chat, re-pasting it as it ' +
      'grew to 662 lines. The optional-inference types came in a paste of his; the files do not ' +
      'say where he got them. Most first drafts of the rest are assistants\', merged, renamed ' +
      'and reorganised between chats.',
    summary: 'A small Zod-like runtime validator (string, number, object, optional, union and ' +
      'more, with parse and safeParse) whose types are inferred from the schema: begun in JSDoc, ' +
      'rebuilt in TypeScript, and converted back to JSDoc on 2024-10-07, over 18 chats. Its last ' +
      'state runs, one type error from clean. make-a\'s schema echoes its names and shape, with ' +
      'no recorded handover (agent\'s reading). Joins the rebuilt 2024 framework (sitting 9).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['make-a/schema'],
    questions: [],
  },
  {
    id: 'snippet-claude_async-blocking-demo',
    name: 'claude_async-blocking-demo',
    started: '2024-10',
    backupPath: 'snippets/2024/2024-10-10_claude_async-blocking-demo',
    origin: 'assistant-answer',
    authorship: 'His question and his argument; the demo is the assistant\'s, after he turned ' +
      'two down.',
    summary: 'A demo that an async function which never finishes still leaves the event loop ' +
      'running. It does not contain the blocking loop he asked about.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_destructuring-this-binding',
    name: 'chatgpt_destructuring-this-binding',
    started: '2024-10',
    backupPath: 'snippets/2024/2024-10-16_chatgpt_destructuring-this-binding',
    origin: 'assistant-answer',
    authorship: 'His questions about the language; the assistant\'s explainer code.',
    summary: 'Four small files on why destructured methods lose this, with the bind and arrow ' +
      'workarounds.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_regexless-trie-router',
    name: 'chatgpt_regexless-trie-router',
    started: '2024-10',
    backupPath: 'snippets/2024/2024-10-17_chatgpt_regexless-trie-router',
    origin: 'assistant-answer',
    authorship: 'His question and its rule ("no regex at all"); the assistant\'s code, in one ' +
      'reply, never revised.',
    summary: 'A trie route matcher with params and catch-alls. Its optional-segment demos print ' +
      'undefined, and it keeps one regex. Inside wowter\'s line (sitting 9). On the rule, in his ' +
      'words: "the more I learn it and understand it, the more I hate it. There\'s no reason for ' +
      'it to be so abstruse."',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['wowter'],
    questions: [],
  },
  {
    id: 'snippet-claude_variable-name-logger',
    name: 'claude_variable-name-logger',
    started: '2024-10',
    backupPath: 'snippets/2024/2024-10-31_claude_variable-name-logger',
    origin: 'assistant-answer',
    authorship: 'The Object.keys({ x }) trick is in his question; the helper is the ' +
      'assistant\'s.',
    summary: 'A helper that logs a variable\'s name with its value. The arrow variant prints an ' +
      'empty name.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'promise-stream',
    name: 'promise-stream',
    started: '2024-10',
    backupPath: 'projects/2024-10_promise-stream',
    origin: 'mixed',
    authorship: 'Chat era (Oct 2024). The 10-13 server and the 328-line 10-25 baseline are ' +
      'Jesse\'s pastes; he turned down the assistant\'s large error-handling rewrite for a ' +
      'one-line catch. His 10-13 paste says both versions worked (server.baseline.js:1, ' +
      ':268).',
    summary: 'Out-of-order streaming: a page goes out with placeholders, each promise fills in ' +
      'as it settles, over HTML, JSON, WebSocket or SSE; promises serialized as stand-ins. ' +
      'The 2024 versions await in source or array order; it is to be finished before it is ' +
      'shown (his choice, sitting 3).',
    tier: 'portfolio',
    lenses: ['fullstack', 'devtools', 'backend-security'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['make-a/serialization', 'make-a/view'],
    questions: [],
  },
  {
    id: 'websocket',
    name: 'websocket',
    started: '2024-10',
    ended: '2024-11',
    backupPath: 'projects/2024-10_websocket',
    origin: 'mixed',
    authorship: 'Chat era (Oct–Nov 2024). wws.js (501 lines) and the 10-30 JSDoc types are ' +
      'Jesse\'s pastes ("I love how type safe this system is"), carrying earlier assistant ' +
      'output. His 11-08 paste carries his terminal output of it running ' +
      '(example.baseline.js:82-110).',
    summary: 'RFC 6455 by hand with no dependencies, plus JSDoc-typed message maps per side. ' +
      'Run against a copy (2026-12-01), it accepted another site\'s handshake, a junk key and ' +
      'unmasked frames, and lost every fragment after the first. Part of the 2024–25 rebuild; ' +
      'on backend/security its write-up opens with that review, then the fixes (sitting 6).',
    tier: 'portfolio',
    lenses: ['backend-security', 'devtools'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['make-a/transport'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_constructor-defaults',
    name: 'chatgpt_constructor-defaults',
    started: '2024-11',
    backupPath: 'snippets/2024/2024-11-19_chatgpt_constructor-defaults',
    origin: 'mixed',
    authorship: 'A class and tests he pasted. He tested the assistant\'s warning and showed it ' +
      'wrong ("That doesn\'t seem to be true:").',
    summary: 'A test of whether a constructor needs options = DEFAULTS: spreading DEFAULTS and ' +
      'then options already copes with undefined, null and NaN.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-claude_sumdigpow-golf',
    name: 'claude_sumdigpow-golf',
    started: '2024-12',
    backupPath: 'snippets/2024/2024-12-20_claude_sumdigpow-golf',
    origin: 'mixed',
    authorship: 'Kata solutions he pasted, recursive and then a while loop; the assistant found ' +
      'a bug and shortened them.',
    summary: 'Golfed variants of the sumDigPow kata. Inside codewars-demo\'s line (sitting 9), ' +
      'as kata going on in chat after the repo.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['codewars-demo'],
    questions: [],
  },
  {
    id: 'snippet-claude_uparray-compose',
    name: 'claude_uparray-compose',
    started: '2024-12',
    backupPath: 'snippets/2024/2024-12-23_claude_uparray-compose',
    origin: 'mixed',
    authorship: 'The compose helper and the direction are in his messages; the first working ' +
      'solution and the last bug fix are the assistant\'s.',
    summary: 'The upArray kata on a compose helper with a BigInt increment. Inside ' +
      'codewars-demo\'s line (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['codewars-demo'],
    questions: [],
  },
  {
    id: 'snippet-claude_theme-switcher-sync',
    name: 'claude_theme-switcher-sync',
    started: '2024-12',
    backupPath: 'snippets/2024/2024-12-24_claude_theme-switcher-sync',
    origin: 'mixed',
    authorship: 'A theme switcher he pasted; the assistant added a Proxy and createSyncScript.',
    summary: 'A small theme switcher and a generator for the inline script that applies the ' +
      'saved theme before first paint. The first chat of the thread. Part of the December 2024 ' +
      'theme thread, inside type-check\'s card (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['type-check'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_css-transition-inheritance',
    name: 'chatgpt_css-transition-inheritance',
    started: '2024-12',
    backupPath: 'snippets/2024/2024-12-26_chatgpt_css-transition-inheritance',
    origin: 'mixed',
    authorship: 'A repro page he pasted; the explanation is the assistant\'s, and unverified.',
    summary: 'A minimal repro of a colour transition that runs at double speed one way when ' +
      'transition is set on every element. Part of the December 2024 theme thread, inside ' +
      'type-check\'s card (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['type-check'],
    questions: [],
  },
  {
    id: 'snippet-claude_theme-color-transitions',
    name: 'claude_theme-color-transitions',
    started: '2024-12',
    backupPath: 'snippets/2024/2024-12-26_claude_theme-color-transitions',
    origin: 'mixed',
    authorship: 'His site\'s theme CSS and his account of the problem; the assistant harmonised ' +
      'the HSL values.',
    summary: 'Theme CSS reworked so colour transitions interpolate evenly. Part of the December ' +
      '2024 theme thread, inside type-check\'s card (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['type-check'],
    questions: [],
  },
  {
    id: 'cookies',
    name: 'cookies',
    started: '2024-12',
    backupPath: 'projects/2024-12_cookies',
    origin: 'mixed',
    authorship: 'His whole files sent into ChatGPT and Claude on the same days, with partial ' +
      'patches back; three ChatGPT rewrites are lost (Canvas).',
    summary: 'Lazy cookie middleware and a strict Set-Cookie validator (the 400-day cap, ' +
      'SameSite, Secure with None or Partitioned), from eleven chats over 2024-12-29 and 30, ' +
      'never put together in one file. To be rebuilt with crypto as one library (sitting 6).',
    tier: 'portfolio',
    lenses: ['backend-security'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['crypto'],
    questions: [],
  },
  {
    id: 'crypto',
    name: 'crypto',
    started: '2024-12',
    backupPath: 'projects/2024-12_crypto',
    origin: 'mixed',
    authorship: 'Jesse\'s base, Node and WebCrypto classes (568 lines) and the recovered ' +
      'crypto.js (428).',
    summary: 'Node and WebCrypto classes for salted hashes and PBKDF2 + AES-CBC. As pasted it ' +
      'cannot be constructed, compares hashes with ===, and the backends hash differently; the ' +
      'recovered single-file version fixes the reduce. To be rebuilt with cookies as one ' +
      'library: signed cookies, AES-GCM, constant-time checks (sitting 6).',
    tier: 'portfolio',
    lenses: ['backend-security'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'match',
    name: 'match',
    started: '2024-12',
    ended: '2025-01',
    backupPath: 'projects/2024-12_match',
    origin: 'mixed',
    authorship: 'The validation library he kept working on in chat (Dec 2024 – Jan 2025): he ' +
      'pasted it in, the assistant reviewed and patched it, and some changes came back in his ' +
      'next paste (useTest, then equality(comparator)). The 2025-01-08 Match.baseline.js is 521 ' +
      'lines.',
    summary: 'Match: a class of static checks driven by one options object (string, number, ' +
      'char, range, enum, schema, sequence). One of the 2024–25 pieces meant to grow myxa into a ' +
      'type-safe full-stack framework, with type-check, test-framework, websocket and ' +
      'promise-stream; to be rebuilt working together (sitting 4). Its January copy seeded ' +
      'streaming-parser, and so @make-a/parser.',
    tier: 'portfolio',
    lenses: ['devtools', 'backend-security'],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['streaming-parser', 'make-a/parser'],
    questions: [],
  },
  {
    id: 'type-check',
    name: 'type-check',
    started: '2024-12',
    ended: '2025-01',
    backupPath: 'projects/2024-12_type-check',
    origin: 'mixed',
    authorship: 'Match\'s type() and guards half, worked the same way in chat: his pastes ' +
      '(typeCheck.baseline.js, 455 lines; Match.baseline.js, 626 lines, in the ' +
      '2025-01-13_claude_jsdoc-annotation-review folder) carry assistant output. The ' +
      'isPlainObject he pasted under "Does allowedClasses make sense?" has the library\'s option ' +
      'set. The only two .jesse.js files are each one function under a question.',
    summary: 'Runtime type checks and guards (type(), isPlainObject, coercion with an opt-in ' +
      'unsafe path), JSDoc-typed. Part of the same 2024–25 framework pieces as match, and ' +
      'rebuilt with them. Its first chat belongs to the December 2024 theme-switcher thread, ' +
      'told inside it (sitting 9); no code crosses into the January library. doc-sync, the idea ' +
      'of 2025-01-15 for keeping tests, types and docs in step, is told inside it too (sitting ' +
      '10).',
    tier: 'portfolio',
    lenses: ['devtools', 'backend-security'],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['match'],
    questions: [],
  },
  {
    id: 'web-components-ssr',
    name: 'web-components-ssr',
    started: '2024-12',
    backupPath: 'projects/2024-12_web-components-ssr',
    origin: 'assistant-answer',
    authorship: 'An assistant\'s code to his idea and rules (no dependencies, no DOM, no regex, ' +
      'WHATWG streams, small functions); he ran every version and reported back. The last file ' +
      'still prints no scripts and keeps two regexes.',
    summary: 'New Year\'s Eve 2024: a streaming parser that pulls styles, scripts and nested ' +
      'template literals out of web-component source, for server rendering with no DOM. It ' +
      'shares two functions with a fragment he pasted into the 2025-12-23 streaming-parser chat, ' +
      'where he called it "one of the original driving forces" (agent\'s reading: the same ' +
      'parser, further along). Inside the streaming parser\'s card (sitting 9).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['streaming-parser', 'make-a/parser'],
    questions: [],
  },
  {
    id: 'cache',
    name: 'cache',
    started: '2025-01',
    backupPath: 'projects/2025-01_cache',
    origin: 'mixed',
    authorship: 'Three ChatGPT chats of 2025-01-02 and 01-03. He pasted a 760-line parser module ' +
      'and an LRU cache with failing tests from his own machine, and asked whether the ' +
      'implementation or the tests were wrong. The assistant\'s rewrites were in a Canvas the ' +
      'export omits. No part is attributable line by line.',
    summary: 'The token and node cache of the January 2025 parser: an LRU cache under a ' +
      'CacheManager, beside a Lexer and a TextStreamParser, with a node:test suite that never ' +
      'ran against the saved code. Its Build and ParserError share lines with a fragment pasted ' +
      'into the 2025-12-23 streaming-parser chat. Named on the streaming parser\'s card (sitting ' +
      '10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['streaming-parser'],
    questions: [],
  },
  {
    id: 'doc-sync',
    name: 'doc-sync',
    started: '2025-01',
    backupPath: 'projects/2025-01_doc-sync',
    origin: 'mixed',
    authorship: 'His idea and brief, sent to ChatGPT and to Claude two minutes apart on the ' +
      'evening of 2025-01-15 (01-16 UTC). Both scripts are the assistants\'.',
    summary: 'An idea for keeping chosen tests, their types and the docs in step: tests marked ' +
      'for documentation are copied into a d.ts\'s JSDoc and into markdown. Neither answer ' +
      'works: one finds no tests in his own sample, and the other stops on an undefined name. ' +
      'Named on type-check\'s card, as the same evening\'s JSDoc work (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['type-check'],
    questions: [],
  },
  {
    id: 'drive-and-recovery',
    name: 'The drive and the recovery',
    started: '2025-01',
    ended: '2025-09',
    backupPath: '',
    origin: 'original',
    authorship: 'His own recovery: GitHub kept what was pushed, npm kept his published ' +
      'packages, and he copied 108 files out of old chats by hand, 2025-08-14 to 09-25.',
    summary: 'The drive failed in January 2025 (his answer), after the last chat of the 16th. ' +
      'February to July, in his words: "A lot of weeping and cursing". The recovery drew on ' +
      'GitHub, npm and chats, and turned into the October restart. What the year left him ' +
      'with: "The importance of backing up your stuff lol". Told openly (2026-11-30); a card ' +
      'of its own since sitting 13.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'no-build-questions',
    name: 'The summer\'s no-build questions',
    started: '2025-05',
    ended: '2025-08',
    backupPath: '',
    origin: 'mixed',
    authorship: 'His briefs, with firm rules ("I love JSX, but I hate build steps.", no ' +
      'dependencies, "No Regex either, please."); the code is the assistants\'.',
    summary: 'A thread of questions from May to August 2025 (agent\'s reading of the thread): ' +
      'html-partials-dsd, tree-shaking-no-bundler, webview-app, template-dsl and wiz, each ' +
      'named on this card. A card of its own since sitting 13.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'js-reactivity-benchmark',
    name: 'js-reactivity-benchmark',
    started: '2025-12',
    backupPath: 'projects/2025-01_js-reactivity-benchmark',
    liveRepo: '~/repos/js-reactivity-benchmark',
    origin: 'fork',
    authorship: 'A clone of the upstream js-reactivity-benchmark: none of its 120 commits is ' +
      'his. Five uncommitted files date from his clone of 2025-12-07: an adapter for Reflect, ' +
      'three edits and a lockfile.',
    summary: 'The reactivity benchmark he cloned on 2025-12-07 at 22:33, 38 minutes before ' +
      'statedom\'s first commit, to measure Reflect (statedom\'s first name) against other ' +
      'signal libraries. The folder\'s 2025-01 date is the upstream\'s last commit. Named on ' +
      'statedom\'s card (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['statedom'],
    questions: [],
  },
  {
    id: 'test-framework',
    name: 'test-framework',
    started: '2025-01',
    backupPath: 'projects/2025-01_test-framework',
    origin: 'mixed',
    authorship: 'His brief (LRU.test.js:96-117): five exports, an Expect({ this, fn, toBe }) ' +
      'with his Match as the matcher. The assistant built it. He pasted five of its versions ' +
      'back (1,620 lines) with "Take the best ideas from each of these". The final is broken: ' +
      'fuzzing.js stops mid-line, and test-framework.js re-exports a Fuzz that mocking.js lacks.',
    summary: 'A jest-like layer over node:test (Expect, Build, Run, Mock, Fuzz) and a browser ' +
      'test controller sketch. The same goal as make-a\'s runner and @make-a/test, with no ' +
      'shared code. Rebuilt with match (sitting 4).',
    tier: 'portfolio',
    lenses: ['devtools'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['make-a/runner', 'make-a/test'],
    questions: [],
  },
  {
    id: 'snippet-local_simplefileserver-js',
    name: 'local_simplefileserver-js',
    started: '2025-03',
    backupPath: 'snippets/2025/2025-03-28_local_simplefileserver-js',
    origin: 'mixed',
    authorship: 'Not recorded: a local file with no chat and no repository. Its core follows a ' +
      'common no-framework Node server pattern (agent\'s reading, not checked against a source); ' +
      'the directory listing and the zip download are additions.',
    summary: 'A one-file static file server with a directory index and a "download as zip" link. ' +
      'Its file time is 2025-03-27, the one local file dated to the quiet months of 2025. It ' +
      'stops on a missing path when there is no 404 page.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'sqlite',
    name: 'sqlite',
    started: '2025-04',
    backupPath: 'projects/2025-04_sqlite',
    origin: 'original',
    authorship: 'His repository and his one commit ("HI", 2025-04-05). The file in it is a ' +
      'sample database (chinook.db, by its name), not his work.',
    summary: 'A private GitHub repository described as "test", holding one sample SQLite ' +
      'database. Agent\'s reading: a first look at SQLite in Node, which the ORM brief of that ' +
      'summer ends on.',
    tier: 'archive',
    lenses: [],
    privacy: 'private',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'webview-app',
    name: 'webview-app',
    started: '2025-05',
    ended: '2025-08',
    backupPath: 'projects/2025-05_webview-app',
    origin: 'mixed',
    authorship: 'His questions and direction (no Electron or Tauri, no dependencies, "closer to ' +
      'the metal", Mac or Linux). All the code and the research guide are the assistants\'. He ' +
      'pasted no code in either chat.',
    summary: 'A native desktop app from plain JavaScript: first asked on 2025-05-29 and picked ' +
      'up again on the evening of 2025-08-14, in ChatGPT and then Claude. What came back is a ' +
      'single-file app that opens a browser window on a local server, and a guide to webviews ' +
      'through FFI. Part of the summer\'s no-build questions (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['no-build-questions'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_html-partials-dsd',
    name: 'chatgpt_html-partials-dsd',
    started: '2025-06',
    backupPath: 'snippets/2025/2025-06-06_chatgpt_html-partials-dsd',
    origin: 'assistant-answer',
    authorship: 'His brief ("I love JSX, but I hate build steps."), sent three times with ' +
      'additions. The code is the assistant\'s.',
    summary: 'Buildless HTML partials: an x-partial element that fetches a fragment into ' +
      'Declarative Shadow DOM, a client router and a small server (June 2025). It needs Express ' +
      'and its layout is wrong as saved, so it does not run. Part of the summer\'s no-build ' +
      'questions (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['no-build-questions'],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_tree-shaking-no-bundler',
    name: 'chatgpt_tree-shaking-no-bundler',
    started: '2025-06',
    backupPath: 'snippets/2025/2025-06-06_chatgpt_tree-shaking-no-bundler',
    origin: 'assistant-answer',
    authorship: 'His design, in four messages: let the server send only the trimmed text, build ' +
      'the dependency graph first, no dependencies, "No Regex either, please." The code is the ' +
      'assistant\'s.',
    summary: 'Tree-shaking without a bundler: an import and export scanner, a dependency graph ' +
      'and a cycle check, which run, and a server route whose trimming function was never ' +
      'written (June 2025). Part of the summer\'s no-build questions (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['no-build-questions'],
    questions: [],
  },
  {
    id: 'orm',
    name: 'orm',
    started: '2025-07',
    ended: '2025-08',
    backupPath: 'projects/2025-07_orm',
    origin: 'mixed',
    authorship: 'A real task at a job, by his word (sitting 10). His brief of 2025-07-15 asks ' +
      'for a type-safe ORM on the Node standard library alone, typed in JSDoc. The six files of ' +
      '2025-08-27 are the assistant\'s.',
    summary: 'A dependency-free query builder on node:sqlite: a schema dump tool, a builder, a ' +
      'printer and a runner (chat, 2025-07-15 and 08-27). It stops before the types, and the ' +
      'example does not run as saved (an await outside an async function). recovery/ORM/1.js was ' +
      'empty.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_webrtc-video-chat',
    name: 'chatgpt_webrtc-video-chat',
    started: '2025-08',
    backupPath: 'snippets/2025/2025-08-27_chatgpt_webrtc-video-chat',
    origin: 'assistant-answer',
    authorship: 'His two questions and his rule ("a simple Node server with no dependencies"). ' +
      'The code is the assistant\'s.',
    summary: 'A dependency-free signalling server over server-sent events, and a page for WebRTC ' +
      'video chat (2025-08-26). The server answers today; the call itself was not tried.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-recovered_loose-files',
    name: 'recovered_loose-files',
    started: '2025-08',
    backupPath: 'snippets/2025/2025-08-28_recovered_loose-files',
    origin: 'mixed',
    authorship: 'Six files copied by hand out of chats that are gone, on 2025-08-14 and 08-28. ' +
      'Who wrote each is not recorded. One is a re-save of the first 2023 async-series demo.',
    summary: 'Loose files from the hand recovery. call-stack-demo.html and progressBar.html are ' +
      'finished pages and live-demo candidates; the rest are a dynamic-import eval trick, a JSON ' +
      'notes store, an event-object stringifier and a 2023 async demo. Named on the ' +
      'drive-and-recovery card (sittings 10 and 13).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['drive-and-recovery'],
    questions: [],
  },
  {
    id: 'demoz',
    name: 'demoz',
    started: '2023-09',
    backupPath: 'projects/2025-08_demoz',
    liveRepo: '~/repos/node/demoz',
    origin: 'mixed',
    authorship: 'His package, published to npm as demoz 1.0.1 and built on his own wowter. The ' +
      'copy here was installed back from npm on 2025-08-20 (agent\'s reading of the lockfile in ' +
      '~/repos/node). No chat survives, so nothing more is recorded.',
    summary: 'A one-page demo runner: it shows a demo\'s code and runs it in the browser or, ' +
      'through a /run endpoint on wowter, in Node, with the console copied into the page. ' +
      'Written, in his words, "During the async article series. So, 2024ish?", for runnable ' +
      'demos in the blog\'s articles (sitting 10). npm has 1.0.0 and 1.0.1 published on ' +
      '2023-09-20, and its line sits there (his choice, after sitting 12). The backup\'s ' +
      '2025-08 is the day it came back from npm. Its three demos are placeholders.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'jsx-loader',
    name: 'jsx-loader',
    started: '2025-08',
    backupPath: 'projects/2025-08_jsx-loader',
    origin: 'mixed',
    authorship: 'Six files copied out of a deleted chat on 2025-08-20 and 08-22, from his 2024 ' +
      'React experiments by his word (sitting 10). One reads as an assistant\'s answer pasted ' +
      'unchanged and the others as reworked (agent\'s reading).',
    summary: 'Six tries at a Node loader hook for JSX and TSX, on esbuild and React\'s ' +
      'experimental react-server-dom-esm loader. None runs as recovered.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'reactive',
    name: 'reactive',
    started: '2025-08',
    ended: '2025-09',
    backupPath: 'projects/2025-08_reactive',
    origin: 'mixed',
    authorship: 'Two of its chats survive. He set the brief (compare alien-signals and ' +
      'Reactively, then "the single `reactive` interface", no dependencies, no compilation) and ' +
      'pasted test results back. The engines read as assistant output that he saved, renamed and ' +
      'ran against one test file. The page he pasted on 2025-09-15 carries the 2024 myxa ' +
      'vocabulary.',
    summary: 'September 2025: two signal engines behind one reactive() call (signal, computed, ' +
      'effect, async and stores), then reactive.html, a template that renders on the server and ' +
      'hydrates in the browser with handlers loaded when needed. Four of the five numbered files ' +
      'pass test.js\'s 17 tests, and the first passes its own copy. The try before Reflect: ' +
      'statedom\'s first commit carries none of its code.',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['statedom'],
    questions: [],
  },
  {
    id: 'template-dsl',
    name: 'template-dsl',
    started: '2025-08',
    backupPath: 'projects/2025-08_template-dsl',
    origin: 'mixed',
    authorship: 'No chat survives. The first file reads as an assistant\'s draft and the later ' +
      'ones as his rework: his no-semicolon style, his joke names, and the first file\'s ' +
      'off-by-one fixed (agent\'s reading).',
    summary: 'A Handlebars-style string template engine ({{#if}}, {{#each}}, expressions) in ' +
      'Node, then a browser port with data-action hydration, and a benchmark of two ways to fill ' +
      'placeholders (August 2025). one.js is the first file he copied out after the loss. Part ' +
      'of the summer\'s no-build questions (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['no-build-questions'],
    questions: [],
  },
  {
    id: 'wiz',
    name: 'wiz',
    started: '2025-08',
    backupPath: 'projects/2025-08_wiz',
    origin: 'mixed',
    authorship: 'No chat survives. Five files copied out on 2025-08-14 and 08-19, which read as ' +
      'an assistant\'s answer (agent\'s reading).',
    summary: 'A resumability experiment: buttons marked with data-action and data-module, and ' +
      'one click listener that imports the handler\'s module when it is needed. Named, in his ' +
      'words, for "The internal Google framework that inspired Misko to write Qwik" (sitting ' +
      '10). It needs Express, so it was read and not run. The m-action attribute of his December ' +
      '2025 design is an echo, with no code carried. Part of the summer\'s no-build questions ' +
      '(sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['no-build-questions'],
    questions: [],
  },
  {
    id: 'meagan-site',
    name: 'meagan-site',
    started: '2025-09',
    backupPath: 'projects/2025-09_meagan-site',
    origin: 'original',
    authorship: 'His repository, two commits on 2025-09-15. Private by his decision ' +
      '(2026-11-30), and not opened. Deleted from GitHub on 2026-12-02 (sitting 14).',
    summary: 'Checklist site for someone else, kept private.',
    tier: 'archive',
    lenses: [],
    privacy: 'private',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'homelab',
    name: 'homelab',
    started: '2025-10',
    backupPath: 'projects/2025-10_homelab',
    liveRepo: '~/repos/homelab',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'Four machines on one tailnet (production, a spare that restores the backup ' +
      'weekly, an idle VPS, and a home backup target), run by next/, a library that renders ' +
      'JavaScript descriptions into POSIX sh sent over ssh; designed through recorded ' +
      'build-offs, spikes and reviews. Chats 2025-10 to 2026-01, the repo from 2026-08-26. ' +
      'To be done by January and shown as a fresh, scrubbed public repo (sitting 6).',
    tier: 'portfolio',
    lenses: ['backend-security'],
    privacy: 'scrubbed',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'invoicing',
    name: 'invoicing',
    started: '2025-10',
    ended: '2026-06',
    backupPath: 'projects/2025-10_invoicing',
    liveRepo: '~/repos/invoicing',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed. 205 commits, 169 with trailers; the 36 without ' +
      'are its first two days, and the first already holds a whole v1 (agent\'s reading: ' +
      'from the 2025-10-07 chat version).',
    summary: 'Local invoicing app with zero dependencies (bare Node server, vanilla JS, JSON ' +
      'database), 14 unit and 6 end-to-end test files (headless Chrome through ../make-a), ' +
      'CSV import and export; made for his own printed invoices, in real use.',
    tier: 'portfolio',
    lenses: ['fullstack'],
    privacy: 'scrubbed',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'make-a',
    name: 'make-a',
    started: '2025-10',
    ended: '2026-05',
    backupPath: 'projects/2025-10_make-a',
    liveRepo: '~/repos/make-a',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'Buildless JavaScript framework, grown from myxa and the 2024–25 experiments. ' +
      'Devtools tells its parser: zero regex, grammars compiled to JavaScript, and LSP servers ' +
      'to come, with optimization as the bundler\'s equivalent (sitting 4). AI tells all of ' +
      'its agent side: agent, harness, eval, devloop and sandbox (sitting 5); devloop and ' +
      'sandbox were built on 2026-12-01. Backend/security tells all of its security side ' +
      'through one rule, "security should be the default, but everything should be ' +
      'configurable" (sitting 6).',
    tier: 'portfolio',
    lenses: ['devtools', 'fullstack', 'frontend', 'ai', 'backend-security'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-chatgpt_webdriver-bidi-no-deps',
    name: 'chatgpt_webdriver-bidi-no-deps',
    started: '2025-11',
    backupPath: 'snippets/2025/2025-11-07_chatgpt_webdriver-bidi-no-deps',
    origin: 'assistant-answer',
    authorship: 'His two requests on the evening of 2025-11-06: a sourced article on the history ' +
      'of web testing, then an example "with no external dependencies whatsoever". The article ' +
      'and the code are the assistant\'s.',
    summary: 'A WebDriver BiDi demo that starts headless Chrome and asks it for a page title, ' +
      'with an article on web testing from the 1990s to BiDi. It imports the ws package despite ' +
      'the brief, and was not run. An echo, at most, of make-a\'s runner, which uses CDP.',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'snippet-claude_readable-bookmarklet',
    name: 'claude_readable-bookmarklet',
    started: '2025-12',
    backupPath: 'snippets/2025/2025-12-18_claude_readable-bookmarklet',
    origin: 'mixed',
    authorship: 'A bookmarklet he pasted, already edited by him, and asked to have improved. He ' +
      'tuned the type size himself and corrected the assistant when it overwrote his change ("I ' +
      'explicitly changed the 1.5-2.5 because it looked better").',
    summary: 'A "make Readable" bookmarklet that toggles a dark, large-type reading stylesheet ' +
      'on any page (2025-12-18, ten minutes).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'no-build-typescript',
    name: 'no-build-typescript',
    started: '2025-12',
    backupPath: 'projects/2025-12_no-build-typescript',
    liveRepo: '~/repos/nobuild-ts-experiments',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'A type-checked lab of four ways to ship typed JavaScript with no build step, and ' +
      '13 JSDoc patterns verified under TypeScript 7 by tsc alone. GitHub no-build-typescript; ' +
      'the June 2026 work is unpushed.',
    tier: 'portfolio',
    lenses: ['devtools'],
    privacy: 'public',
    demo: 'none',
    lineage: ['make-a', 'pairwork'],
    questions: [],
  },
  {
    id: 'no-decoration',
    name: 'no-decoration',
    started: '2025-12',
    backupPath: 'projects/2025-12_no-decoration',
    liveRepo: '~/repos/di',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'Dependency injection with no decorators: one factory(name, (c) => ...) line per ' +
      'service, a 411-line core typed by JSDoc, opt-in plugins and a playground. 313 tests ' +
      'pass. The TypeScript 7 port is on an unpushed branch.',
    tier: 'portfolio',
    lenses: ['devtools'],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'open-feed',
    name: 'open-feed',
    started: '2025-12',
    ended: '2026-07',
    backupPath: 'projects/2025-12_open-feed',
    liveRepo: '~/repos/open-feed',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'A draft protocol for publishing signed, self-hosted feeds, where your identity is ' +
      'a key and a hub (even a static file server) stores your posts but never speaks for you; ' +
      'with a zero-dependency Node reference implementation. Redesigned from the 2025-12 chat ' +
      'spec; 233 commits, 2026-07 to 09, all with Claude trailers. Reflection, the journaling ' +
      'app it was first drawn for, is told inside it (sitting 10).',
    tier: 'portfolio',
    lenses: ['backend-security', 'fullstack'],
    privacy: 'public',
    demo: 'needs-server',
    lineage: [],
    questions: [],
  },
  {
    id: 'reflection',
    name: 'reflection',
    started: '2025-12',
    backupPath: 'projects/2025-12_reflection',
    liveRepo: '~/repos/reflection',
    origin: 'mixed',
    authorship: 'Three plan documents with file times of 2025-12-09, written for "Future Agents" ' +
      'and reading as an assistant\'s (agent\'s reading). They follow his chat of 2025-12-07 on ' +
      'feeds and self-hosting, where he steered an assistant\'s proposal ("this is really close ' +
      'to my vision").',
    summary: 'Plan for an AI journaling app with shared feeds (2025-12), with Reflect, ' +
      'statedom\'s first name, as its UI framework. Never built: the repo\'s one commit, of ' +
      '2026-11-06, adds the documents. open-feed\'s distribution model calls the app "an ' +
      'ordinary Open Feed publisher". Named on open-feed\'s card (sitting 10).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['statedom', 'open-feed'],
    questions: [],
  },
  {
    id: 'statedom',
    name: 'statedom',
    started: '2025-12',
    backupPath: 'projects/2025-12_statedom',
    liveRepo: '~/repos/statedom',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'Zero-dependency, no-build reactive UI framework for the browser: signals, html ' +
      'templates, keyed lists, async status, routing. Reflect (2025-12-07), dom-signals ' +
      '(2025-12-15), statedom since 2026-11-06; GitHub description "What a terrible name." The ' +
      'benchmark he cloned 38 minutes before its first commit is told inside it (sitting 10).',
    tier: 'portfolio',
    lenses: ['frontend', 'devtools'],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'streaming-parser',
    name: 'streaming-parser',
    started: '2025-12',
    backupPath: 'projects/2025-12_streaming-parser',
    origin: 'mixed',
    authorship: 'Three fragments he pasted from before the crash, one of them the January 2025 ' +
      'Match byte for byte; another shares two functions with the 2024-12-31 web-components-ssr ' +
      'parser. The 2025-12-23 rebuild is assistant-written.',
    summary: 'Regex-free streaming parser framework (Match, Stream, Lexer, Rule, Parser), the ' +
      'direct ancestor of @make-a/parser\'s classic layer: make-a\'s parser began the next day, ' +
      '2025-12-24. The January 2025 cache, the same parser\'s token store in an earlier state, ' +
      'is told inside it (sitting 10).',
    tier: 'portfolio',
    lenses: ['devtools'],
    privacy: 'public',
    demo: 'none',
    lineage: ['parser', 'make-a/parser'],
    questions: [],
  },
  {
    id: 'snippet-claude_css-layer-imports',
    name: 'claude_css-layer-imports',
    started: '2026-01',
    backupPath: 'snippets/2026/2026-01-23_claude_css-layer-imports',
    origin: 'assistant-answer',
    authorship: 'An assistant\'s answer to his one question of 2026-01-22 ("what\'s the best way ' +
      'to organize and import your CSS files without a framework or a build step?"). The entry ' +
      'file is copied from its code block.',
    summary: 'One answer about organising CSS with no build step: a nine-line entry file of ' +
      '@layer and @import that loads six stylesheets, none of which is in the backup. The ' +
      'arrangement is in none of his repos today (sitting 11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'css-reactive',
    name: 'css-reactive',
    started: '2026-01',
    backupPath: 'projects/2026-01_css-reactive',
    origin: 'assistant-answer',
    authorship: 'An assistant\'s page to his two prompts of 2026-01-30, 75 seconds apart: ' +
      'examples of "reactive" CSS without JavaScript, then a single-file demo of "the most ' +
      'exciting possible combination". No revision was asked for.',
    summary: 'One page of 1,109 lines with no script: a theme switch, tabs, selectable cards, ' +
      'form states, scroll-driven animations and container queries, all in CSS and HTML. ' +
      'Archived; it can still be a live demo on jessedit.tech (sitting 11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'demos',
    name: 'demos',
    started: '2026-01',
    backupPath: 'projects/2026-01_demos',
    origin: 'mixed',
    authorship: 'The backup records no origin: no chat about it is in the exports, and ' +
      '~/repos/demos is gone. Its length and comments read as an assistant\'s (agent\'s ' +
      'reading).',
    summary: 'One page, not a collection: "Responsive Table Patterns" (file time 2026-01-29), ' +
      'six ways to fit a table on a small screen, with a subgrid deep dive and a decision guide, ' +
      'and one small script. Archived; it can still be a live demo (sitting 11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: [],
    questions: [],
  },
  {
    id: 'naked-node',
    name: 'naked-node',
    started: '2026-01',
    backupPath: 'projects/2026-01_naked-node',
    liveRepo: '~/repos/naked-node',
    origin: 'mixed',
    authorship: 'Built in one Claude Code afternoon to his rules (zero dependencies, no build, ' +
      'no regex: "This isn\'t negotiable. Don\'t ask why."). The four spec documents and the ' +
      'code read as an agent\'s; CLAUDE.md speaks of him in the third person.',
    summary: 'One afternoon\'s try (2026-01-28) at turning the wedding site\'s patterns into a ' +
      'zero-dependency framework with no regex: four spec documents, a sql tagged template, an ' +
      'env reader and 46 passing tests, stopped at a handoff note with the type check failing. ' +
      'The wedding site came first. Told inside the wedding site\'s card; what became of the ' +
      'idea he answered "Something else" (sitting 11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'needs-server',
    lineage: ['wedding'],
    questions: [],
  },
  {
    id: 'wedding',
    name: 'wedding',
    started: '2026-01',
    ended: '2026-07',
    backupPath: 'projects/2026-01_wedding',
    liveRepo: '~/repos/wedding',
    origin: 'mixed',
    authorship: 'Built with agents (Claude Code and other harnesses, 2025–26) to Jesse\'s ' +
      'architecture and the decisions recorded in the repo; the design and the process are ' +
      'his, little of the code is hand-typed.',
    summary: 'Production RSVP site with zero npm dependencies and no regex, on node:sqlite and ' +
      'node:http: Resend email and Twilio texts over native https, a media pipeline, hourly ' +
      'VACUUM INTO snapshots, Docker deploys. 272 commits, 219 with trailers. naked-node, the ' +
      'afternoon of 2026-01-28 its patterns were tried as a framework, is told inside it ' +
      '(sitting 11).',
    tier: 'portfolio',
    lenses: ['fullstack', 'backend-security'],
    privacy: 'scrubbed',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'writing-child-actors-blog-post',
    name: 'child-actors-blog-post',
    started: '2026-02',
    backupPath: 'writing/2026-02-04_child-actors-blog-post',
    origin: 'mixed',
    authorship: 'His argument and his metaphors, from a long Reddit comment of his: he proposed ' +
      'the contrast with Hewitt\'s Actor model and the child-actors joke, chose the title and ' +
      'answered two rounds of questions. An assistant wrote the three drafts.',
    summary: 'Draft 3 of "Child Actors and the Theater of Emergence" (2026-02-04, 2,763 words): ' +
      'the viral social network for AI agents read as theatre, not emergence, measured against ' +
      'the Actor model. It stayed a draft, and is left off the timeline (his answers, sitting ' +
      '11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'css-highlight-editor',
    name: 'css-highlight-editor',
    started: '2026-05',
    backupPath: 'projects/2026-05_css-highlight-editor',
    origin: 'mixed',
    authorship: 'His research question and his steering over eight messages in 39 minutes on ' +
      '2026-05-05 (a bug report, two rounds on the themes, search); an assistant\'s code.',
    summary: 'A text editor painted with the CSS Custom Highlight API over a textarea: three ' +
      'hand-written lexers with no regex (HTML hands style and script to the CSS and JS ones), ' +
      'four themes, bracket matching and search, in one 1,483-line page. make-a\'s code module ' +
      'paints tokens with the same API almost seven months later, with no text shared: an echo ' +
      '(sitting 11).',
    tier: 'timeline',
    lenses: [],
    privacy: 'public',
    demo: 'single-file',
    lineage: ['make-a/code'],
    questions: [],
  },
  {
    id: 'local-models',
    name: 'local-models',
    started: '2026-07',
    backupPath: 'projects/2026-07_local-models',
    liveRepo: '~/repos/local-models',
    origin: 'mixed',
    authorship: 'Built with agents (509 of 529 commits carry Claude trailers) to his questions, ' +
      'seats and stances, kept in a hash-chained ledger of 129 owner decisions. In his words the ' +
      'agents "repeatedly bulldozed me with huge diffs and little explanation" ' +
      '(pairwork/prompt.md:132).',
    summary: 'A measured study of what a fanless 24 GB MacBook Air M3 can serve with llama.cpp: ' +
      'autocomplete (Qwen2.5-Coder-3B) beside a delegation model (Mellum2-12B-A2.5B), with its ' +
      'own eval harness and a ledger of 129 owner decisions. Mixture-of-experts models won on ' +
      'this hardware. Shown as the instrument and how it led to make-a\'s eval, not its findings ' +
      '(sitting 5). Paused: the eval work moves into make-a, and local-models turns to agentic ' +
      'education.',
    tier: 'portfolio',
    lenses: ['ai'],
    privacy: 'public',
    demo: 'none',
    lineage: ['make-a'],
    questions: [],
  },
  {
    id: 'example',
    name: 'example',
    started: '2026-09',
    backupPath: 'projects/2026-08_example',
    origin: 'mixed',
    authorship: 'Copies of four plans that four models wrote to his brief of 2026-09-11; he ' +
      'names the five models of the bake-off as "Deepseek Flash 4.1, Gemini Flash 3.8, Qwen ' +
      'Flash 3.8, GPT Terra 5.6, and GLM-flash-5-3 I think" (sitting 11).',
    summary: 'A second copy of the first four plans of the 2026-09-11 bake-off that made ' +
      'maestro, file for file the same as make-a\'s ai-plan-1 to 4, beside two one-line files of ' +
      '2026-08-27. No code went from the plans into maestro (agent\'s reading). Told inside ' +
      'pairwork\'s card (sitting 11).',
    tier: 'archive',
    lenses: [],
    privacy: 'public',
    demo: 'none',
    lineage: ['maestro'],
    questions: [],
  },
  {
    id: 'chronicle',
    name: 'chronicle',
    started: '2026-09',
    backupPath: 'projects/2026-09_chronicle',
    liveRepo: '~/repos/chronicle',
    origin: 'mixed',
    authorship: 'Four agents\' plans, merged under his 12 answers of 2026-09-16 (PLAN.md:21-36); ' +
      'all code by agents in parallel lanes. 61 of 62 commits carry Claude trailers. The one ' +
      'without is the first, a bulk import, so the earlier Claude-only indexer is not in git.',
    summary: 'Reads the session stores of five coding-agent harnesses into one ledger, and hands ' +
      'the next agent, in any harness, an evidence-linked \'where we left off\'. Used a few ' +
      'times, then paused until its link with pairwork is settled (sitting 5).',
    tier: 'portfolio',
    lenses: ['ai'],
    privacy: 'public',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'leetcode',
    name: 'leetcode',
    started: '2026-09',
    backupPath: 'projects/2026-09_leetcode',
    liveRepo: '~/repos/leetcode',
    origin: 'mixed',
    authorship: 'The coach (rules, protocol, skills, tooling, curriculum) was built with agents ' +
      'to his brief. Its first rule is that he writes the solutions. The one C file was ' +
      'committed with the agent\'s scaffolding (fff086c), so git alone does not say who typed it.',
    summary: 'Interview practice with Claude as a Socratic coach that may not write the ' +
      'solutions: each problem is planned, then solved in C, Rust and JS, and a hook hides each ' +
      'problem\'s LeetCode name until the retro. Not shown or discussed anywhere until it is ' +
      'part of the study app in pairwork/prompt.md:285 (sitting 5).',
    tier: 'archive',
    lenses: [],
    privacy: 'private',
    demo: 'none',
    lineage: [],
    questions: [],
  },
  {
    id: 'maestro',
    name: 'maestro (now pairwork)',
    started: '2026-09',
    backupPath: 'projects/2026-09_maestro',
    liveRepo: '~/repos/pairwork',
    origin: 'mixed',
    authorship: 'Built with agents to his briefs and decisions, kept in his words. 1,148 of ' +
      '1,210 commits carry Claude trailers; other model families worked as routed workers, ' +
      'readers and experiment builders, and committed nothing under their names. He chose the ' +
      'name pairwork on 2026-11-07.',
    summary: 'Agent orchestration, now named Pairwork: an experiment in human-in-the-loop work ' +
      'and verification, so that a human stays involved and can trust an agent\'s output ' +
      '(sitting 5). Parallel worktrees, mechanical and adversarial verification, a claims ' +
      'ratchet, a $0 mock run before any paid run, held to the owner\'s budget, sittings, a web ' +
      'UI. Begun from a bake-off of five models\' plans on 2026-09-11; example, a second copy of ' +
      'four of them, is told inside it (sitting 11).',
    tier: 'portfolio',
    lenses: ['ai', 'devtools'],
    privacy: 'public',
    demo: 'none',
    lineage: ['pairwork'],
    questions: [],
  },
]
