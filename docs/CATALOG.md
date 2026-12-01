# The catalog: every project, and how to show it

This page goes with `catalog/projects.js`, which has one entry per project in the staged backup
(`~/repos/recovery/tmp/stage/backup/`). That file holds the data. This page holds the story the data
should tell, the decisions made so far, and what is still waiting on Jesse.

It was written on 2026-11-30 from three read-only surveys of the backup, one per era: 2022–23,
2024 to January 2025, and 2025–26. Where a surveyor drew a conclusion, it is marked *agent's
reading*. Anything not marked as Jesse's decision is a proposal.

## Jesse's decisions (2026-11-30)

- **Several portfolios drawn from one catalog**, one per kind of job: frontend, full-stack,
  devtools/DX, AI tooling, backend/security. In his words: "perhaps I publish 4-5 different
  portfolios based on what type of job I am interviewing for? I don't really care if they find the
  other portfolios because all this stuff bleeds into each other these days. I've also been getting
  really into backend and security stuff."
- **Built as a make-a app, with one catalog.** This repo is the 2023 Astro site, cloned from its
  backup bundle with its history. It gets rebuilt in make-a piece by piece, the same way the CRA
  version was once replaced.
- **Domains.** jessepence.com is the portfolio. jessedit.tech is everything else: blog, timeline,
  demos. jovialpenguin fronts his personal services and the LLC, "some day in the future".
  All three are served from one OVH VPS (homelab's vps1) since 2026-11-05/06, moved from Netlify,
  with Cloudflare DNS. jesseddit.com redirects (308) to jessedit.tech. electriclarrys.com has no DNS
  records (checked 2026-12-01; `decisions.md`, Q3).
- **What may appear publicly in some form:**
  - invoicing, scrubbed of client data
  - wedding, as a write-up only (no media, no guest data, no repo)
  - the hard-drive crash and the lost chats
  - meagan-site stays out.
- **AI assistance** is part of the story but not on every project. In his words: "I've always pushed
  AI assistance as far as I could because I knew where this field was heading... If you look at how
  the code progresses between conversations, you can see that I was rarely happy with the result
  that I got from the LLMs until this year and that the vast majority was me tweaking things until
  it made me happy."
- **Authorship is told in general terms**, not line by line. In his words: "this is going to be an
  exercise in futility. I have an awful memory. We don't need to be that specific. We can explain
  that stuff through generalities." The evidence for those generalities is already in the backup:
  his pastes, the assistant rewrites he turned down, and how the code changes from one
  conversation to the next.

## The throughline (*agent's reading*)

Jesse asked whether jessquery fits a progression from "imperative on the client" to "declarative on
the client" to "isomorphic, declarative code". The evidence supports the first two steps:
jessquery's imperative chains, then myxa's rendering in 2023–24, then statedom. It does not
support the third as a straight line. myxa was entirely client-side (an 11-line static Express
server), and the RSC repos studied React's design rather than building his own.

Three motifs fit the evidence better, and each is visible in every year:

1. **Rebuild it to understand it.**
   - The terpene reference guide went through six versions (API demo, wiki, beta, server, ref-guide
     v3) and the e-commerce store through five (ecommerce1, ecommerce-mongo, ecommerce2,
     deno-real-store, electric-larrys). Then rsc-from-scratch, cra-killer (one shop routed four
     ways, which JLarky then ran unchanged under Vite and Astro), and react-state-management (one
     cart built three ways, "I picked Jotai").
   - In 2024 he cloned zod (validator), express (wowter, cookies), `ws` (websocket), jest
     (test-framework) and concurrently.
   - That is his stated method: "the best way for me to learn about something is to build a version
     of it myself."
2. **Adopt platform APIs early.** He built on the Navigation API and View Transitions three weeks
   after View Transitions shipped in Chrome 111 (March 2023), when no other browser had either. In
   his words: "I was much earlier, but I hate publishing unpolished work" (`decisions.md`,
   sitting 2). Also streaming fetch uploads, Service Worker + BroadcastChannel,
   WAAPI, Solid's `server$`, Declarative Shadow DOM and the CSS Custom Highlight API.
3. **Own the small-library form.** jessquery (118★), astro-docs-template, droxy, then statedom,
   no-decoration and make-a.

**jessquery** isn't only an ancestor. The repo is v3 from July 2026, and its v4 design doc calls it
"the client-side time layer for server-rendered HTML". That makes it a different layer from
statedom, not an earlier stage. Its real invention was the async command queue on a live DOM
handle: `.wait()`, `.transition()` and promise arguments sequence themselves. statedom does the
opposite, treating async as a property of state.

How the two connect, in Jesse's words (`decisions.md`, Q5): "I was trying to add signals to
jessquery and I didn't fully understand how they worked, so I dove deep. I'm still kinda playing
around with the idea of "imperative signals" but I don't fully know if that is even a thing that
can exist lol." statedom began as Reflect (first commit 2025-12-07), became dom-signals on
2025-12-15 and statedom on 2026-11-06. jessquery v4 is to ship before January, "not that exact
roadmap" (Q4). Its v3 work (July 2026) is not yet committed: every branch ends at 2023-10-23.

### What came back after the crash

Jesse started his current projects from scratch, without the 2024 code. Several 2024 ideas came back
anyway:

| 2024–25 (hand-crafted era) | Today |
|---|---|
| promise-stream: a pending promise goes over the wire as a stand-in, `{__isPromise, __id}`, and is filled in when it settles (Oct 2024) | make-a `serialization` "later parts"; make-a `view` `later()` / `toStream` |
| websocket: RFC 6455 by hand; 30 s ping, 10 s timeout, 1 MB message limit (`wws.js:24-32`) | make-a `transport/src/websocket` with the same defaults (`transport/README.md:273`). These are common values, so **check before claiming** this was carried over rather than rediscovered. |
| HTTP/WebSocket/SSE transport strategies (promise-stream, 2024-10-25) | make-a transport's carriers (`src/sse`, `src/websocket`) |
| A regex-free `Lexer` and a `TextStreamParser extends TransformStream` inside the cache code (Jan 2025) | `@make-a/parser`: "Zero-dependency, zero-regex, streaming-first" |
| wowter's regex route matching, then a regex-less trie router (snippet, Oct 2024) | make-a `router/src/radix.js` |
| validator, switched from TypeScript to JSDoc (2024-10-07) | make-a `schema`; JSDoc with `.d.ts` files across make-a and pairwork |
| Match / type-check (Dec 2024 – Jan 2025) | statedom `guards.js`, `match.js` |
| test-framework over `node:test`, BrowserTestController | make-a `runner`; pairwork's `node --test` suite |
| example/ai-plan (2026-08) | maestro, then pairwork |

*Agent's reading:* this is the strongest single story for the devtools and backend portfolios. In
about a month in 2024 he built ideas by hand, lost them in the crash, rebuilt from scratch with
agents in 2025–26, and arrived at the same designs.

## The lenses (draft picks; *agent's proposal*)

| Lens | Lead with | Then |
|---|---|---|
| Frontend / UI | statedom; make-a, through view | jessquery; the jessedit.tech writing; rsc-from-scratch; astro-docs-template; the live demos below |
| Full-stack product | electric-larrys (Next 15, Prisma, Stripe, Puck, Playwright); invoicing (zero dependencies, tested, in real use) | wedding write-up; promise-stream; rsc-from-scratch; open-feed |
| Devtools / framework / DX | make-a (parser, transport, serialization); the "what came back" table | no-decoration; no-build-typescript; test-framework; streaming-parser; the Match work; jessquery |
| AI tooling / agentic | pairwork (and how it was built: claims ratchet, mock-first spend caps, bake-offs) | chronicle; local-models; leetcode; the example/ai-plan origin |
| Backend / security | websocket from RFC 6455; wedding (production, zero deps, `node:sqlite`, Twilio) | homelab; crypto (Node + WebCrypto); cookie validation; open-feed (signed feeds); the React2Shell prototype-pollution analysis and safe reference resolver (make-a version, 2025-12-07) |

Jesse on what leads (`decisions.md`, Q9): split by lens, but "None of this stuff should "lead"
because none of it is as good as my recent code. ;)" So the 2024–25 pieces (websocket,
promise-stream, Match/type-check) go under the recent work on each lens, not ahead of it. The
lens sittings redo the "Lead with" column on that basis.

- **Frontend: settled on sitting 2.** He kept the proposed order and struck the View Transitions
  router, cra-killer and react-state-management from the lens. They stay on the timeline.
- **make-a on every lens.** Asked whether view should join the frontend lens, he wrote: "I feel
  like none of the make-a modules make that much sense in isolation. Maybe it's more of a matter of
  figuring out how to talk about it from different perspectives by highlighting different aspects
  of various modules". So make-a is on the frontend lens, and each lens tells it from its own side:
  view here, the parser, transport and serialization on devtools. The other lens sittings pick
  their side the same way.

## Cleanup before a piece is shown

- **promise-stream:** start from the 2024-10-13 paste. Its no-JS DSD version (`:145-268`) already
  streams in settle order. Its client-script version awaits in source order (`:68`). Then add the
  2024-10-25 split between transport and render as a second section. The surveyor estimates
  about a day.
- **websocket:**
  - Combine `wws.js` with the 2024-10-30 JSDoc message-map types.
  - Handle fragmentation (`fin` is parsed but unused, `:280`).
  - Send binary frames as binary (`:442`).
  - Fix the close reason length (`:483`) and the `this.isAlive` typo (`:258`).
  - The backup's `repo/server.js:214` calls `DataView.setUint64`, which doesn't exist
    (`setBigUint64` does).
  - The write-up, "RFC 6455 by hand + JSDoc-typed message maps", is the stronger half.
- **The BSON codec** is an assistant answer and broken (wrong double offset, wrong array encoding).
  It belongs on the timeline only.
- **crypto:** `VALID.ACTIONS.reduce` is called on an object.
- **invoicing:** remove `db.json` and its backups before anything goes public.
- **Private repos:** statedom, make-a and react-router-navigation-viewtransitions are private on
  GitHub. Each is read for what should not be public, cleaned up, then made public (his choice,
  sitting 2). The revive unit schedules them.
- **The RSC drafts in jesseddit's git history.** Ten of the fifteen chapters, "like 80,000 words",
  were lost in the crash (`decisions.md`, sitting 2). What survives in git:
  - "Reviving Thenables", 17,502 words at `b96c701` (2023-12-23). The next commit that day,
    `2bab995` ("whoops lol"), cut it to the 432 live now. This is the "accidentally got published
    momentarily" draft he remembers.
  - "Chunks", 10,471 words at `279ce87` (2023-09-29): Node streams to WHATWG streams.
  - "Flight Request", 6,155 words at `80783b3` (2023-08-27), a shorter 4,520 at `279ce87`.
  - `99-rejects.mdx`, 891 words at `279ce87`.

  He does not want to start the blog over, but "I could probably present a lot of that material in
  a better way now". Restoring and reworking these is a revive candidate.
- **astro-docs-template:** three Claude commits (2026-09-23, Astro 7 and Tailwind 4) sit unmerged
  on `origin/branch/gallant-turing-kxl2k6`. Whether to merge them is for the revive unit.

## Live demos for jessedit.tech

Single-file, runnable today:
- `css-highlight-editor`: a textarea overlay with Custom Highlight API ranges, themes and search.
- `css-reactive`: no JavaScript at all.
- `call-stack-demo.html`: call stack, task queue and console with step and run.
- The 28 async-series demos (`snippets/2023/2023-09-26_chatgpt_async-js-article-demos`).
- `poot.html`: signals in one page.
- `progressBar.html`.
- `demos/expandable-table-rows.html`.
- template-dsl's `four.html` and `benchmark.html`.

`demoz` (2025-08) is an early in-page runner, with client or Node execution and console capture. It
is the seed for replacing the Stackblitz iframes.

## Settled from the backup (2026-11-30)

Jesse asked for archaeology over recall ("your guess is going to be as good as mine",
`decisions.md`). These were shown to him as conclusions on sitting 1, and he overruled none:

- **Both 2024 demos ran.** promise-stream: his 2024-10-13 paste opens "This works really well"
  (`server.baseline.js:1`) and says of the no-JS DSD version "Works without javascript" (`:268`).
  websocket: his 2024-11-08 paste carries his terminal output of a working run on 2024-10-31
  (`example.baseline.js:82-110`). Both run on Node 26 when copied to `recovery/tmp/scratch/`.
  The 10-28 `chat-client.html` imports files that don't exist and was not what he ran.
- **No async-series prose survives.** The async-history prose is RSC chapter 2, "Reviving
  Thenables" (Aug 2023). Its intro and 2-1 are written, and 2-2 to 2-8 are "Coming Soon!" stubs.
- **The BSON codec is unrelated to the websocket** as far as anything surviving shows. Its chat is
  the only BSON mention in either export, and the prompt never mentions the websocket.
- **Reflect is statedom's first name.** `~/repos/reflection` is a plan for an AI journaling app
  built on it.
- **`recovery/ORM/1.js` was empty** in his own recovery folder too. Nothing was lost.

## Waiting on Jesse

Nothing cross-cutting. Q11 of the first list (whether the portfolio becomes a make-a driving app)
is the first question of the `app` unit.

The per-project questions are in each entry's `questions` field in `catalog/projects.js`.

**About the data.** The 27 portfolio entries have their `authorship` and `summary` written from the
surveys. The 100 timeline and archive entries still carry one template sentence per `origin`. For
chat-era work, `origin: 'mixed'` means the work went back and forth between Jesse and an
assistant. It is told in general terms, never line by line. Both should be corrected as he walks
through them.
