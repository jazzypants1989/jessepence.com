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
  - wedding, as a write-up that links its public repo once he has finished anonymizing it
    (sitting 3, overturning "no repo"; still no media and no guest data)
  - the hard-drive crash and the lost chats
  - meagan-site stays out.
- **AI assistance** is part of the story but not on every project. In his words: "I've always pushed
  AI assistance as far as I could because I knew where this field was heading... If you look at how
  the code progresses between conversations, you can see that I was rarely happy with the result
  that I got from the LLMs until this year and that the vast majority was me tweaking things until
  it made me happy." He dates the change to "Last November, Opus 4.5", that is November 2025
  (sitting 11).
- **Authorship is told in general terms**, not line by line. In his words: "this is going to be an
  exercise in futility. I have an awful memory. We don't need to be that specific. We can explain
  that stuff through generalities." The evidence for those generalities is already in the backup:
  his pastes, the assistant rewrites he turned down, and how the code changes from one
  conversation to the next.
- **Revived work is "alternate history", told openly** (sitting 3). Asked whether to finish
  promise-stream before showing it, he chose to finish it and wrote: "we're making alternate
  history in a way. We're not lying and pretending like this was the code that was written a few
  years ago, but it's something like it and maybe even a little better but in the same spirit. We
  can even combine a few of the old projects into one new project while still openly talking
  about the inspirations and such." So a revived piece may be rebuilt or merged with others, and
  its write-up says what it is rebuilt from and when.

## The throughline (*agent's reading*)

Jesse asked whether jessquery fits a progression from "imperative on the client" to "declarative on
the client" to "isomorphic, declarative code". The evidence supports the first two steps:
jessquery's imperative chains, then myxa's rendering in 2023–24, then statedom. It does not
support the third as a straight line. myxa was entirely client-side (an 11-line static Express
server), and the RSC repos studied React's design rather than building his own.

The third step was the plan, though. In his words on sitting 4 (`decisions.md`), Match,
type-check, test-framework, the websocket and promise-stream "was all intended to work together.
Basically, between this stuff, the websocket stuff, and the promise stream stuff, I was trying
to think of how to evolve myxa into a type-safe, full stack framework-- sorta the early version
of what become make-a. I was trying to figure out how to do something like RSCs but more flexible
and fun." So the third step was attempted in 2024 as separate pieces, and built only as make-a.

The 2024 files put the aim on record by early September: the Wowter Claude Project's
instructions end "Ultimately, this will serve as the backend for my full-stack framework"
(`2024-07_wowter/versions/2024-09-04_claude-project_wowter-project-files/PROJECT_INSTRUCTIONS.md:22`).
What the year was, in his words on sitting 9: "This was around the turning point when I felt
like I was gaining some mastery as I was digging deep into the intricacies of modern JS
frameworks. After months of studying them, I found that I actually didn't like how RSC's were
implemented, but I didn't really have a good idea of what I thought would be better."

The better idea came in autumn 2025, with make-a's design (his answer on sitting 10): "I
couldn't stop thinking about this stuff over the summer". The summer's surviving chats are
about building without a build step, and his message of 2025-12-04 sets the design against
RSCs by name: "It's not RSCs because it doesn't require a bundler and there's no concept of
client vs. server components." (`tmp/chats/records/claude_0c448ef5…`, message 0).

Three motifs fit the evidence better, and each is visible in every year:

1. **Rebuild it to understand it.**
   - The terpene reference guide was built three times in five repos (API demo and wiki, server
     and beta, ref-guide "Version 3.0") and the e-commerce store five times (ecommerce1,
     ecommerce-mongo, ecommerce2, electric-larrys, and the blog's demo shop, which
     deno-real-store carries; no store code was found in it). After into-the-future the plan
     was the shop "built in all the different front-end frameworks": React, Solid and Lit
     versions were lost with the drive (sitting 8). Then rsc-from-scratch,
     cra-killer (one shop routed four ways, which JLarky then ran unchanged under Vite and Astro),
     and react-state-management (one cart built three ways, "I picked Jotai").
   - In 2024 he cloned zod (validator), express (wowter, cookies), `ws` (websocket), jest
     (test-framework) and concurrently.
   - That is his stated method: "the best way for me to learn about something is to build a version
     of it myself."
2. **Adopt platform APIs early.** He built on the Navigation API and View Transitions three weeks
   after View Transitions shipped in Chrome 111 (March 2023), when no other browser had either. In
   his words: "I was much earlier, but I hate publishing unpolished work" (`decisions.md`,
   sitting 2). Also streaming fetch uploads, Service Worker + BroadcastChannel,
   WAAPI, Solid's `server$`, Declarative Shadow DOM and the CSS Custom Highlight API. He met
   `server$` in Ryan Carniato's streams, from early 2023: "He was way ahead of his time with most
   of his ideas" (sitting 8).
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

The drive failed in January 2025, about where that month's chats stop (his answer, sitting 10).
Jesse started his current projects from scratch that autumn, without the 2024 code. Several 2024
ideas came back anyway:

| 2024–25 (hand-crafted era) | Today |
|---|---|
| promise-stream: a pending promise goes over the wire as a stand-in, `{__isPromise, __id}`, and is filled in when it settles (Oct 2024) | The same idea in a new format: make-a `serialization` writes `{"$later": n}`, then a `{"$settled": n}` line as each settles (`modules/serialization/README.md:203-209`); `view`'s `later()` / `toStream` |
| websocket: RFC 6455 by hand; 30 s ping, 10 s timeout, 1 MB message limit (`wws.js:24-32`) | **The same defaults reappear** in transport's server (`src/server/frames.js:19-20`, `upgrade.js:13`). These are common values, nothing in make-a cites the 2024 code, and its comments cite a "WebSocket synthesis" of 2025-12-17 (`src/websocket/heartbeat.js:20-23`). So do not say "carried over". |
| HTTP/WebSocket/SSE transport strategies (promise-stream, 2024-10-25) | Transport's carriers: `pair`, `spawn`/`stdio`, `events` (SSE), `lines`, `socket` (WebSocket). HTTP is the server and `call`, not a carrier. `src/sse`, `src/websocket` are the earlier code. |
| A regex-free `Lexer` and Match (Jan 2025), pasted into the 2025-12-23 streaming-parser chat | `@make-a/parser`, begun the next day (`818e2031`, 2025-12-24). Its classic layer keeps `Stream.from`, `Rule.create`, `Lexer.create`, `oneOrMore`; the stream class is `TransformParser`. **The one carryover the files prove.** |
| wowter's regex route matching (2024), and a trie router an assistant wrote to his "no regex at all" (Oct 2024, never reused) | make-a `router/src/radix.js`. No code carried: make-a's router research cites Hono's trie. The backup's copy of make-a's roadmap names it ("Update wowter", `docs/ROADMAP.md:120`); today's does not. The rule came back as make-a's "No regular expressions, anywhere" (`docs/v1/STANDING.md:35`). |
| validator, switched from TypeScript to JSDoc (2024-10-07) | make-a `schema`; JSDoc with `.d.ts` files across make-a and pairwork. The same `ValidationError` steps and `createSchema` (`validator.js:3-19`, `modules/schema/src/core.js:232-256`), and `safeParse`, `.strict()`, `.passthrough()`, which Zod also has. An echo: no handover is recorded. |
| web-components-ssr: a component parser on a `TransformStream` (2024-12-31) | A second fragment in the 2025-12-23 streaming-parser chat (`recovered/original-parser-fragment.js`): the same `summarizeResources` and nested `processTemplate`, plus a `TemplateBoundaryFinder` that is also in make-a's archived `parser/prototypes/001.js:42`. *Agent's reading:* the same parser, further along. |
| Match / type-check (Dec 2024 – Jan 2025) | The same habit (JSDoc-typed guards in plain JS) in statedom's `guards.js`. No shared names or API. |
| test-framework over `node:test`, BrowserTestController | The same goal in make-a's `runner` (Chrome over CDP) and `@make-a/test` (runs `node --test`, reads TAP). No shared names or API. |
| ai-plan: five plans by five models on 2026-09-11 and three syntheses on 09-12, in make-a's `docs/research/agents/ai-plan` (by file times). `~/repos/example` holds a second copy of the first four plans (sitting 11) | maestro (first commit 2026-09-13), renamed pairwork on 2026-11-07; make-a's agent modules, which pairwork is to move onto |

*Agent's reading:* this is the strongest single story for the devtools and backend portfolios. In
about a month in 2024 he built ideas by hand, lost them in the crash, rebuilt from scratch with
agents in 2025–26, and arrived at similar designs. Checked on sitting 4, row by row: the parser
is the one proven carryover. The promise and carrier rows are the same idea in new forms. The
websocket numbers match but are unproven, and the Match and test-framework rows are the same
habit only. Tell it as echoes, with the parser as the one thread the files show.

Sitting 9 found that thread has a second strand. The component parser of New Year's Eve 2024
shares two functions with the other fragment he pasted on 2025-12-23, and asked there whether
it drove the design he answered: "Just one example that was one of the original driving
forces." He also wrote in that chat: "I can't remember my original mindset!"

Sitting 10 found a third paste of the same parser. The 760-line module he pasted on 2025-01-02
(`2025-01_cache/versions/2025-01-02_chatgpt_cache-metrics-module/cache-metrics.baseline.js`)
has a `Build` class and a `ParserError` constructor (`:162-176`, `:282`) that share lines with
the December fragment (`recovered/metrics-and-lexer-fragment.js:150-165`, `:96`). The cache
entry is that parser's token and node store. The parser the December chat produced has no
cache.

## The lenses (draft picks; *agent's proposal*)

| Lens | Lead with | Then |
|---|---|---|
| Frontend / UI | statedom; make-a, through view | jessquery; the jessedit.tech writing; rsc-from-scratch; astro-docs-template; the live demos below |
| Full-stack product | make-a: app's actions and refusals first, then the streaming story; electric-larrys (multi-tenant, Stripe, RLS) | wedding write-up and repo; invoicing; open-feed; promise-stream (finished); rsc-from-scratch; jessedit.tech's login and comments |
| Devtools / framework / DX | make-a, told from the parser | no-decoration; no-build-typescript; the 2024–25 framework pieces, rebuilt (match, type-check, test-framework, streaming-parser); pairwork; statedom; jessquery; websocket; promise-stream |
| AI tooling / agentic | pairwork: human-in-the-loop work and verification (settled on sitting 5) | make-a's agent side; chronicle; local-models, as the instrument that led to make-a's eval |
| Backend / security | homelab, as a fresh public repo; make-a's security side, through "security should be the default" (settled on sitting 6) | wedding write-up; open-feed (signed feeds); jessedit.tech's comment fix; websocket (rebuilt, opening with the 2024 review); crypto and cookies (rebuilt together); promise-stream; match and type-check |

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

- **Full-stack: settled on sitting 3.** He moved make-a to the top: make-a, electric-larrys,
  wedding, invoicing, open-feed, promise-stream, rsc-from-scratch, jessedit.tech, and struck
  nothing. make-a is told "both, actions first": app's actions and refusals in one program, then
  the streaming story from promise-stream to view's later parts. He added that homelab "is going
  to be a big part of the back-end piece of make-a (at least as inspiration if nothing else) and
  it will be done before january" (`decisions.md`, sitting 3).
- **Devtools: settled on sitting 4.** He kept the proposed order and struck nothing: make-a,
  no-decoration, no-build-typescript, the Match lineage, pairwork, statedom, jessquery, websocket,
  promise-stream. make-a is told from the parser, in his words: "We're going to be building LSP
  servers with the parser and the optimization module will be doing the equivalent of a
  bundler." no-build-typescript and no-decoration stay two pieces.
- **AI: settled on sitting 5.** He kept the order and struck leetcode: pairwork, make-a,
  chronicle, local-models. Each is told as follows.
  - **pairwork**, in his words: "pairwork is all about experimenting with HITL and verification--
    how to best achieve human-agent cooperation to maximize the contribution of each. The human
    needs to feel involved and like they can trust the agent's output." It opens on his ai-plan
    brief, quoted as it is ("I ended up using my entire $200 plan in three days"). Spend caps
    are not his design. His budget is, and the $0 mock run is still on by default.
  - **make-a**: "All of them. We're finishing building them now", so agent, harness, eval,
    devloop and sandbox. devloop and sandbox were built on 2026-12-01 (sandbox's
    `README.md:7`, commits `1683a44a` and `a2258f0c`). The rest were contracts agreed on
    2026-11-30.
  - **chronicle**: the read side first. He used it a few times, and it is paused "until I have
    that hammered out" with pairwork.
  - **local-models**: "Don't focus on the findings too much, just the instrument and how it led
    to the make-a stuff." It is paused while make-a rebuilds the website. Its eval work moves
    into make-a, and local-models turns to agentic education (`pairwork/prompt.md:266`,
    `:285`).
  - **leetcode** is not shown or discussed anywhere, timeline included, until it is part of
    the study app in `pairwork/prompt.md:285` (his words, `decisions.md`, sitting 5).
- **The 2024–25 framework pieces.** Match, type-check, test-framework, the websocket and
  promise-stream were meant as parts of one framework grown from myxa (his words, under the
  throughline). He wants them "rebuilt and working together to some degree, but up to you how it
  is displayed" (sitting 4). *Agent's choice:* one rebuilt piece on the devtools lens, in the
  Match lineage's row. It is a small working framework in the 2024 spirit (Match's checks,
  type-check's guards, test-framework's `Expect({ this, fn, toBe })`, with the finished
  promise-stream and the websocket as its wire), told openly as rebuilt. Its write-up walks the
  2024–25 code as it was, and ends at make-a's parser. websocket and promise-stream keep their
  own rows on the other lenses, and on this one, as parts of the same rebuild.

  **wowter, rpc and validator join it** (his choice, sitting 9), so the rebuild gains a router,
  typed calls and schemas, each written from its 2024 version. He added an idea, as a question:
  "Maybe we have a rebuilt version for each year where you see which parts were supposed to go
  where and the progression of my vision/ambition?" On sitting 12 he chose **a runnable version
  per year, in one repo**: tagged stages, 2023 (myxa as npm has it), 2024 (wowter, rpc,
  validator, promise-stream and the websocket wired), 2025 (with Match, type-check and
  test-framework), each of which runs.
  concurrently is named on the rebuild's card (his choice, sitting 9); it is not rebuilt.
- **Backend/security: settled on sitting 6.** He kept the proposed order and struck nothing:
  homelab, make-a, wedding, open-feed, jessedit.tech's comment fix, websocket, crypto and
  cookies, promise-stream, match and type-check. How each is told:
  - **homelab** as a fresh public repo: `next/` and the decisions in a new repo with one squashed
    history, addresses and ids as placeholders, checked with a secret scanner. "By hook or by
    crook, it will be done by January."
  - **make-a**: all of its security side (serialization's own-field answer to the React2Shell
    class of bug, the refusals in transport, app and schema, sandbox's places named by strength),
    hung on his rule, "security should be the default, but everything should be configurable"
    (`make-a/docs/v1/STANDING.md:19`). The 2025-12-07 resolver is the assistant's code, and
    nothing in make-a uses it. Tell it as the week the CVE landed, not as code that shipped.
  - **websocket**: the rebuild's write-up opens with the review of the 2024 code (the attacks
    run against a copy, `recovery/tmp/scratch/websocket/t.mjs`), then the fixes. On the 2024
    code, in his words: "Building insecure crap is the best way to learn about security as long
    as no one else is using it 😅".
  - **crypto and cookies** are rebuilt together as one small library in the 2024 spirit. Its
    write-up names what the 2024 versions got wrong.
  - **jessedit.tech's comment fix** is a short piece, so `jesseddit` joins this lens.
  - **Known gaps**, on every piece, in his words: "We note all of them as we find them and fix
    them before publishing JAN 1st." So each gap found goes in this file's cleanup list, and is
    fixed before the piece is published.
- **electric-larrys** was built in 2022 for a close friend's store, which took real orders. It
  began from a fresh copy of Basir's next-amazona tutorial (`df03c06`), and its write-up opens with
  the three earlier tries: ecommerce1, ecommerce-mongo and ecommerce2 (sitting 7). The
  plan to build it in several frameworks stands, in his words at `~/repos/pairwork/prompt.md:284`:
  "six versions of this using six frameworks: NextJS, Astro, Remix, Tanstack Start, and make-a".

## The 2022 timeline (settled on sitting 7)

His answers are in `decisions.md`, under "Sitting 7". The cards are the agent's proposal for
display, and he overruled none. How cards are drawn is the `app` unit's.

- **On the timeline, one line each:** 100devs-calculator, codewars-demo (by its span only,
  because `amend.js` rewrote its commit dates), todo-list-express, binary-upload-boom, quotebook
  (credited to "a 100Devs team", naming no classmate), jessbook, react-form-fun,
  project-manager, strapping-young-lad, fastify-prisma-api and client-side-routing (the draft of
  the series).
- **Cards that gather repos:**
  - technotes with technotes-frontend.
  - "October 2–3, choosing a framework": remix-blog, next-js-test and next-meetup, quoting their
    three descriptions.
  - The terpene guide: terpene-api-demo is the card, and wiki, server, beta and ref-guide are
    archived as its versions. He would keep it brief: "I don't know if this got anywhere
    impressive enough to merit mentioning in much detail. I had big ideas!" He also said what it
    was for: his first big project before Electric Larry's, from the knowledge gap he saw in the
    industry.
- **Archive:** the other course repos, and the three store tries, which are told inside
  electric-larrys' write-up.
- **Found on the way:** no terpene code reached electric-larrys (`git log -S`), and the store
  sold ordinary goods. The client-side-routing series was first committed on 2022-12-08 to 14,
  not in 2023 as the jesseddit entry said (corrected on sitting 8).
- **What 2022 taught him** is in his words in `decisions.md`: the frameworks' similarities, and
  how hard it was "to just pick the popular framework and not worry about the underlying
  abstractions". He invited follow-up questions: "Feel free to ask some leading questions if you
  think we need more details." Sitting 8 asked two, with
  his answers in the 2023 section below.

## The 2023 timeline (settled on sitting 8)

His answers are in `decisions.md`, under "Sitting 8". The placing is the agent's proposal, which
he took as proposed: "a little messy, but pretty close to accurate and not worth correcting any of
the little things". How cards are drawn is the `app` unit's.

- **On the timeline, one line each:** myxa, the 2023 jessepence.com, fetch-upload-progress,
  vscode-theme (for his mild deutan colour-blindness), node-streams and deno-real-store.
- **Inside other cards** (archived, named on the card, lineage pointing to it):
  - the blog's card: into-the-future (its demo repo), the async-JS chat plan, and
    jessedit-prototype (the comments' prototype, after its scrub);
  - the React router's card: navigation-api-view-transitions (its first draft) and the two copies
    of Maxi Ferreira's View Transitions demo;
  - jessquery's card: droxy. rsc-from-scratch's card: tiny-rsc. fetch-upload-progress's line:
    astro-upload. The 2023 site's line: jovialpenguin.com.
- **Archive:** nextjs-test and astro-bug-report (repros, bug not recorded), dontlookatme, the
  gist, and the two class chats.
- **The year is the year he wrote** (*agent's reading*, not overruled). client-side-routing had
  about 29k words by 2022-12-18; into-the-future about 26k by 2023-05-13; the RSC series'
  "Reviving Thenables" draft reached 17,502 words on 2023-12-23 and was cut to its intro the same
  day. Many of the async-JS plan's topics (2023-09-17) are that draft's headings by 09-29. He was
  "flirting with combining the series with the RSC stuff as the culmination".
- **In his words:** routing was the first abstraction to stop feeling mystical, once CSR "boiled
  down to a hash table of functions". Writing the blog is what ended the stack-a-week autumn. The
  writing and the demos fed each other. In autumn 2023 he used chat in all the ways offered, "by
  the day".
- **myxa's name:** "just looking for free 4 letter names on npm", read as "myxed together".

## The 2024 timeline (settled on sitting 9)

His answers are in `decisions.md`, under "Sitting 9". The placing is the agent's proposal with
one move of his: concurrently, from the archive to inside another card. How cards are drawn is
the `app` unit's.

- **The year is the year of the pieces** (*agent's reading*, not overruled). The exports hold
  269 chats dated 2024: 22 from January to July and 137 in October. 125 left code in the
  backup, and 132 more are empty shells. No repo has a 2024 commit of his but codewars-demo.
  From late July he worked on his own version of a framework's parts, one at a time.
- **January to July**, in his words: "mostly RSC series and experimenting with the react
  codebase". The files add five January chats asking for a history of RPC, GUIs and
  multithreading, and forms in March.
- **On the timeline, one line each:**
  - forms (March): "An RSC native form library, but I was already thinking about how something
    like that would fit into my budding framework. It naturally follows from type-safe RPC's."
  - wowter (July to September). It is on npm, and its line may link it.
  - rpc (September 17 to 21).
  - validator (September 25 to October 7).

  The last three also join the rebuild (above).
- **Inside other cards** (archived, named on the card, lineage pointing to it):
  - wowter's line: the trie router.
  - the rebuilt 2024 framework's card: concurrently, named as the command runner of the same
    autumn (his move on the board, and his choice of card in chat).
  - jessquery's card: sanitize-prollyfill, written for jessquery (his answer) in June 2024,
    never imported, and overtaken by 3.0's own sanitizer.
  - the streaming parser's card: web-components-ssr, as the earlier of its two recovered
    fragments.
  - type-check's card: the three theme-switcher chats of 2024-12-24 to 12-26. Its first chat
    opens three hours after the first of them. No code crosses into the January library.
  - codewars-demo's line: the two kata chats of December 2024.
- **Archive:** the MVC explainer, async-blocking, destructuring-this-binding,
  variable-name-logger and constructor-defaults.
- **Authorship, in general terms** (*agent's reading* of the chats). In most of these he
  brought code that ran or a written design, ran what came back, and said when it was wrong.
  The last version in a chat often does not run: concurrently's is cut off at line 400, and
  the component parser's prints no scripts. Four are an assistant's code to his brief: the
  prollyfill, the trie router, the component parser and the MVC explainer.
- **"No regex"** runs from the slots chat (2024-08-03) through the trie question and the
  component parser to make-a's rule. In his words: "the more I learn it and understand it, the
  more I hate it. There's no reason for it to be so abstruse."
- **One working folder.** The editor errors he pasted place validator, promise-stream and, in
  January 2025, the LRU and Match tests in a folder named wowter. The websocket files were in
  another. On 2025-01-07 he described the whole as "a fully featured full-stack framework"
  with "a fully-featured, type-safe websocket implementation and RPC system". *Agent's
  reading:* that RPC system may be a later version than the three September chats, lost with
  the drive.

## The 2025 timeline (settled on sitting 10)

His answers are in `decisions.md`, under "Sitting 10". The placing is the agent's proposal,
which he took as proposed. How cards are drawn is the `app` unit's.

- **The year has three parts** (*agent's reading*, not overruled): sixteen days of January in
  the old working folder, a quiet stretch to mid-August, and a recovery that turns into a
  restart in October. The exports hold 236 chats dated 2025: 131 in January (51 opened on the
  2nd, none after the 16th), nine from February to July, 38 in October. 155 of the 236 are
  empty shells. In what he left to say about the year: "The importance of backing up your stuff
  lol".
- **January.** The 26 chats that left code are type-check (14), Match (4), test-framework (3),
  cache (3) and doc-sync (2). Errors he pasted place the cache and Match tests in the wowter
  folder, on a Windows path. On 2025-01-07 he called the whole "a fully featured full-stack
  framework".
- **The drive failed in January 2025** (his answer). The files alone only bound it: after the
  last January chat on the 16th, and before the first hand-copied file on 2025-08-14 at 16:51.
  A file timed 2025-03-27 has a Mac path, and by August he called Mac and Linux "my main
  development OS's".
- **February to July**, in his words: "A lot of weeping and cursing", stepping back after the
  loss. No repo checked under `~/repos` has a commit in those months. What is there: a file
  server (March), a private repo holding a sample database (April), three no-build questions
  (May and June), and in July the ORM brief, which was a real task at a job (his answer), and a
  question about what full-stack frameworks in other languages have.
- **The recovery had three sources** (*agent's reading* of the files, not overruled):
  - GitHub kept what was pushed.
  - npm kept his published packages. `~/repos/node` is the `node_modules` folder of an install
    of 2025-08-20: its hidden `.package-lock.json` lists demoz 1.0.1, droxy 1.0.2, jessquery
    2.4.7, myxa 1.0.9 and wowter 1.0.11, each from the registry. So the backup's four "local
    copies" of that date (wowter, droxy, myxa, demoz) are what npm had.
  - Chats kept the rest: 108 files in 13 folders, copied out by hand from 2025-08-14 to 09-25,
    49 of them on August 28. Only 16 match a chat that still exists. In his words on
    2025-12-22: "The stuff I could recover was unfortunately all from old conversations with
    LLMs and much of it is out of context."
- **Two lines that became entries** (his choice, sitting 13: `drive-and-recovery` and
  `no-build-questions` in `catalog/projects.js`, each with `backupPath: ''`):
  - *The drive and the recovery.* The loose recovered files are named on it.
  - *The summer's no-build questions* (*agent's reading* of the thread): html-partials-dsd ("I
    love JSX, but I hate build steps."), tree-shaking-no-bundler, webview-app, template-dsl and
    wiz. wiz is named, in his words, for "The internal Google framework that inspired Misko to
    write Qwik. They've released a few aspects of it such as jsaction."
- **On the timeline, one line each:**
  - reactive (September): two signal engines behind one `reactive()` call, then a template that
    renders on the server and hydrates. The try before Reflect: none of the names special to
    it is anywhere in statedom's history.
  - demoz: a one-page demo runner on wowter, written for "Runnable demos for the blog's
    articles", "During the async article series. So, 2024ish?" (his answers). npm's registry
    has demoz 1.0.0 and 1.0.1 published on 2023-09-20 (`npm view demoz time`, checked
    2026-12-01), the month of the async series' demos, so its line moves to 2023-09 (his choice
    in chat, after sitting 12).
- **Inside other cards** (archived, named on the card, lineage pointing to it):
  - the streaming parser's card: cache, as the same parser's token store in January 2025.
  - type-check's card: doc-sync, the same evening's idea for keeping tests, types and docs in
    step.
  - statedom's card: js-reactivity-benchmark, cloned on 2025-12-07 at 22:33, 38 minutes before
    statedom's first commit, with an uncommitted adapter for Reflect. None of its 120 commits
    is his, and its 2025-01 folder date is the upstream's.
  - open-feed's card: reflection, the journaling app the protocol was first drawn for. Three
    plan documents with file times of 2025-12-09, never built.
- **Archive:** jsx-loader (from the 2024 React experiments, his answer; none of the six files
  runs), orm, webrtc-video-chat, webdriver-bidi-no-deps, readable-bookmarklet,
  simpleFileServer.js, sqlite (private) and meagan-site (not opened;
  deleted from GitHub on 2026-12-02, sitting 14).
- **Lineages dropped** (*agent's reading*, not overruled): template-dsl to make-a's view, wiz
  to make-a's kernel, reactive to make-a's state, and cache to make-a's parser. wiz's marked
  buttons and the `m-action` attribute of December 2025 are told as an echo.
- **The restart.** On 2025-10-08 he asked for "a radical new web framework". The principles
  are headed "Myxa Framework" on 10-31, the scaffold is committed as make-me on 11-07, and it
  becomes make-a on 12-15. make-a was the first thing he built with Claude Code, and its Agent
  Council came from October's prompts that ask for a critique from several named perspectives
  (his answers). Five repos hold 318 commits dated November and December 2025: make-a 196,
  invoicing 78, statedom 27, no-decoration 15, no-build-typescript 2.
- **Authorship, in general terms** (*agent's reading*). For most of the 20 the chat is gone or
  was never there. Where one survives, the pattern is a short brief of his with firm rules (no
  dependencies, no build, no regex) and an assistant's code. reactive, template-dsl and the
  bookmarklet show the most steering and reworking.

## The 2026 timeline (settled on sitting 11)

His answers are in `decisions.md`, under "Sitting 11". The placing is the agent's proposal with
one card moved by him. How cards are drawn is the `app` unit's.

- **The section opens on make-a** (his choice): the framework, with the rest of the year told as
  in its orbit.
- **The year, counted** (all branches, merges left out, January 1 to November 30; leetcode and
  study left out, wedding-backup counted once as wedding): 16 repos hold 6,959 commits, 6,720 of
  them signed by a model. 34 are in January, in make-a (the parser, to January 13) and the
  wedding site (first commit January 26). None is dated from January 29 to June 10, 133 days.
  Claude Code's prompt history agrees: 3,081 prompts in January, six from February to May, 536
  in June.
- **February to early June**, in his words: "Private Life emergency and getting married". What
  the files hold from those months: the Child Actors draft, four chats about framework and
  agent design, the highlight editor, one about WebRTC and a SQL fix.
- **The turn he described on 2026-11-30** ("rarely happy with the result ... until this year")
  came, in his words, "Last November, Opus 4.5": November 2025, when make-a began. So it belongs
  to the 2025 section's restart, and 2026 is the first full year after it.
- **From June.** The first commit back is electric-larrys on June 11. make-a resumes on the
  parser on July 7, local-models begins on July 16 and open-feed on the 23rd, homelab on August
  26. The bake-off of 2026-09-11 gave five plans by five models, in his words "Deepseek Flash
  4.1, Gemini Flash 3.8, Qwen Flash 3.8, GPT Terra 5.6, and GLM-flash-5-3 I think"; maestro's
  first commit is the 13th and chronicle's the 16th. maestro became pairwork on 2026-11-07.
- **How the work was done** (*agent's reading* of the trailers): June's commits are signed Opus
  4.8 and Fable 5, Opus 5 arrives in July, Opus 5.5 and Fable 5.1 in September, Fable 5.2 in
  November. His brief of 2026-09-11 asks for a way of working "still keeping me involved in the
  coding process from beginning to end so that I always feel a sense of ownership over the
  codebase" (make-a, `docs/research/agents/ai-plan/INITIAL-PROMPT.md:7`).
- **On the timeline, one line:** css-highlight-editor (May), a text editor painted with the CSS
  Custom Highlight API, from his research question and eight messages of steering. make-a's
  `code` module paints tokens the same way from 2026-11-30, with no text shared: an echo.
- **Inside other cards** (archived, lineage pointing to the card):
  - the wedding site's card: naked-node, one afternoon (2026-01-28) trying the wedding site's
    patterns as a framework. The wedding site came first, so the catalog's old "the base for
    the wedding site" was backwards. What became of the idea, he answered "Something else".
  - pairwork's card: example, a second copy of the bake-off's first four plans, beside two
    one-line files of August 27. No code went from the plans into maestro (*agent's reading*).
- **Archive:** css-reactive and the Responsive Table Patterns page (both can still be live
  demos), css-layer-imports (one answer, no demo), and the Child Actors draft, which stayed a
  draft and is left off the timeline (his answers; he moved its card there).
- **No new entries** for experiment (pairwork's trial output), make-a-backups, wedding-backup
  and recovery.

## The revive plan (settled on sitting 12)

His answers are in `decisions.md`, under "Sitting 12".

- **Everything before January 1.** Every piece on the cleanup list below is finished, its gaps
  fixed, and published with the site. In his words: "We'll get it all done, don't worry. :)"
- **The site goes live on January 1 and the search starts on January 2**, with all five
  portfolios at once.
- **No time estimates.** He set no split of December, and wrote: "I'm not a fan of time
  estimates like this. You always think things will take longer than they will. We'll do it all,
  and we'll do it all thoroughly." Later pages carry no size guesses.
- **The work starts in Claude Code**, "because PW has some rough edges"; a mix with Pairwork
  later.
- **The framework rebuild is one repo with a runnable version per year** (devtools lens,
  above).
- **His own sessions** (jessquery v4, the wedding anonymizing, the statedom import fix,
  finishing homelab) each get a prompt document, at `~/repos/recovery/docs/prompts/`.

The 18 pieces the page sorted, all now before January 1: the exposed strings; jessedit.tech's
comment fix; make-a cleaned and public; pairwork, chronicle and local-models made showable;
statedom and the router public; homelab's fresh public repo; electric-larrys pushed; open-feed's
two hub gaps; the wedding write-up; di and nobuild-ts pushed; invoicing with its demo; the live
demos; astro-docs-template's Astro upgrade (the blog's was dropped on sitting 13, since
the blog is rebuilt on make-a); promise-stream; websocket; crypto and cookies; the rest of the
framework rebuild; the RSC drafts.

**The road** to January 1 is `~/repos/recovery/docs/roadmap.js`: every step once, in his order, with
what it waits on and how it is checked. `node scripts/status.js --net` there shows what is done.
Settled on sitting 14 (`decisions.md`):

- The launch waits on make-a being on npm, and then both sites install it by version.
- Eight more write-ups are a step each: electric-larrys, the framework by year, promise-stream,
  websocket, crypto and cookies, the comment fix, make-a's security side and pairwork.
- The Atlas check is off the road. The strings still come out of the repos.
- demoz gets a repo of its own.
- The comment fixes go live only in jessedit.tech's rebuild.
- Everything the wedding repo needs is in one document, `recovery/docs/prompts/wedding.md`.

## The app (settled on sitting 13)

His answers are in `decisions.md`, under "Sitting 13". Building starts after this, in its own
Claude Code sessions, cleared for jessepence.com.

- **The portfolio is a driving app of make-a's milestone 2**, beside the documentation site and
  the study app. What it finds is filed in make-a's `docs/v1/FINDINGS.md` and `FRICTION.md` and
  fixed in make-a, not worked around in the site. In his words: "We'll fix whatever you need
  ASAP". Writing in make-a still needs his clearance for the session.
- **It gets make-a by `file:` paths**, as study does, and make-a is published "around
  Christmas" (his words). *Agent's reading:* until then homelab's build on vps1 has to fetch
  make-a beside the site, and make-a is private, so the build needs a key or make-a public
  first. Writing in homelab needs his clearance.
- **Modules, as proposed:** app, markdown, code, the page for agents and MCP, graph-viz (the
  lineage graph and `drawTimeline`), sandbox, and the contact form as an action in place of
  EmailJS (*agent's idea*, which he took), all on January 1. agent (a model answering questions
  about the work) comes after January. passkey is not on the portfolio. app brings in state,
  kernel, view, router and transport itself.
- **jessedit.tech is rebuilt on make-a before January 1**: blog, comments, demos and the
  timeline. The blog's Astro upgrade is dropped. *Agent's reading:* comments need sign-in and a
  database, which make-a's road puts in milestone 3 (`make-a/docs/ROADMAP.md:104-108`), so the
  rebuild either pulls that work forward or keeps the comments on something smaller until
  then. That is the first question of the rebuild's session. The comment fixes
  go live only in the rebuild (sitting 14).
- **The archive tier is not shown** on either site. Archive entries stay in the catalog and the
  backup, and appear only where a card names them.
- **The two timeline lines became entries** (2025 section, above).
- **The revive pieces get one prompt document per group** (cleanups, write-ups, rebuilds, or
  as the groups fall), in `~/repos/recovery/docs/prompts/`, as his own four did.

Settled by the agent on the page, and not overruled:

- Both sites draw the lenses, the timeline and the cards from `catalog/projects.js`. No page
  keeps its own copy of an entry.
- A small file beside the catalog lists each lens's entries in the settled order, with the line
  each lens tells (make-a's parser on devtools, its agent side on AI, and so on), and a check
  that every id in it exists.
- jessepence.com becomes a Node service on vps1, like the blog, in place of static files.
- The build runs in Claude Code sessions; Pairwork comes in later.

## Cleanup before a piece is shown

- **This repo's own docs, before it is pushed** (*agent's reading*, 2026-12-02; not asked yet).
  jessepence.com is public, and `main` is 16 commits ahead of GitHub. Those commits hold the
  catalog and these docs, which give the path and line of strings still public in other repos, and
  name repos that stay out or stay private. The scrub should land before the push, and the docs
  should be read once for what should not be public. homelab builds the site from GitHub, so the
  push cannot be skipped.
- **The exposed 2022 and 2023 strings** (sittings 7 and 8). His Atlas check came off the road on
  sitting 14: "the atlas stuff hasn't been active for years." One session he clears:
  - removes the Atlas string from terpene-api-demo's `server.js:6`;
  - removes react-portfolio's phone number (`src/components/contact/Contact.jsx:45`) and its CV;
  - rewrites them out of terpene-api-demo's, crud-example's and react-portfolio's histories,
    and force-pushes.

  The same session also takes the two 2023 repos (sitting 8):
  - nextjs-test: the commented-out login with his email and a plaintext password
    (`src/app/login/page.tsx:10-12`), and the shop's owners and town in its metadata
    (`src/app/layout.tsx:8-13`). The password is not used anywhere any more (his
    answer after sitting 14);
  - jessedit-prototype: its tracked `.env` and `prisma/dev.db`, never opened here;
  - and rewrites both histories.

  The backup keeps the originals. The course's `config/.env` in quotebook and todo-mvc-auth-local
  and jessbook's Firebase web keys stay as they are. Never open the `.env` files.

  jessepence.com's own phone number, gmail and CV stay public: the new site shows them (sitting
  8). He chose that knowing react-portfolio's scrub then removes a number his site still shows.

- **statedom's entry throws on import.** `src/match.js:9` imports `isReactiveGetter` from
  `./state.js`, but it lives in `./guards.js`, so `import "statedom"` fails (found on sitting 4,
  reproduced with Node). It came in with the rename commit (`983a28d`, 2026-11-06). He fixes it in
  his own session (`decisions.md`, sitting 4). statedom is also two commits ahead of GitHub. The
  repo there is already named statedom (`gh`, 2026-12-02), but the local `origin` still says
  dom-signals.
- **The 2024–25 framework rebuild** (agent's choice of display, above). It starts from:
  - `match/versions/2025-01-09_claude_match-core-methods/Match.main.baseline.js`;
  - `type-check/versions/2025-01-16_claude_type-checking-library/typeCheck.baseline.js`;
  - test-framework's brief at `LRU.test.js:96-117`.

  The pastes import a `./Utils.js` that is not in the backup. Match takes a regex `pattern`
  (`Match.main.baseline.js:150`), which make-a's rule now forbids, so decide whether the rebuild
  keeps it.

  The three parts added on sitting 9 start from, and each has gaps to fix first:
  - wowter: the 2024-09-04 Project files (`2024-07_wowter/versions/2024-09-04_claude-project_wowter-project-files/`),
    which run on Node 26. The matcher builds a `RegExp` per route on every request
    (`Router.baseline.js:212-240` in the 08-27 paste), the same regex question as Match's. The
    two adapter chats' output does not run from what the backup holds.
  - rpc: his design message (`2024-09_rpc/versions/2024-09-19_claude_rpc-architectures-and-lib/rpc-ceremony-design.md`).
    In that folder's `server.js:68-79` the global `onError` reads `response.method`, which is
    never set.
  - validator: `2024-09_validator/versions/2024-10-07_claude_jsdoc-conversion/`. `validator.d.ts`
    has no export, so it loads only when renamed; one type error is left at `validator.js:287`
    (`literal`), and `literal.patch.js` was never folded in.
- **The chat-era folders:** every `NOTES.md` carries a private chat link, which comes out of any
  public copy. test-framework's `docs/` and the node-test-guide files reproduce Node's
  documentation, so leave them out. Pasted editor errors carry his old machine's project path
  (for one, `validator.baseline.js:155-225` in validator's `simple-validator-redesign` folder),
  and the theme baselines hold his site's CSS: both stay out too (sitting 9).
- **Four from the 2025 folders** (sitting 10):
  - jsx-loader's `1.js:179` on is a pasted error report with another person's machine path.
    It stays out of any public copy.
  - `simpleFileServer.js:7` holds his home path, and the server stops on a missing path when
    there is no `404.html`.
  - demoz's `/run` takes any file name it is sent (`runScript.js:5-45`), so a name with `../`
    leaves the demos folder. Fix it before demoz is revived or shown running: in a repo of its own,
    with a 1.0.2 on npm (his choice, sitting 14).
  - The January 2025 pastes carry the old machine's project path, as the 2024 ones do.
- **Two from the 2026 folders** (sitting 11):
  - naked-node: old home paths in `CLAUDE.md`, `HANDOFF.md` and the phase 1 document, and a
    local settings file (`.claude/settings.local.json`). It is not a git repository.
  - example: an env example file, a providers file and a harness settings file stay out of any
    public copy.
- **The AI lens, before any of it is public:**
  - local-models: the hard-coded home paths (`scripts/next_edit.js:15`,
    `scripts/fim_quality.js:14`), the ledger's transcript paths, and the mined eval tasks
    (`evals/tasks-v2/workload/`), which hold wedding and electric-larrys code.
  - chronicle: `tmp/`, built from real harness stores, and the `.maestro` handoff doc.
  - pairwork: `research/clones` and `research/misses.jsonl`. His typed outbursts in its
    histories are not quoted without asking.
  - leetcode stays private (above). If it is ever published, its encoded mapping is the answer
    key, so it stays out.
- **make-a, before it is public:**
  - two parser `timed-check.js` files hold a local path;
  - `modules/router/src/validators copy.js` is a stray file;
  - the parser's README documents only the classic layer;
  - its suite did not finish on 2026-12-01 and printed five research-check failures first;
  - `.claude/settings.local.json` is tracked and holds old local paths, and over 40 tracked files
    hold a home path (DECISIONS.md:22 and :3902, the devloop skills, parser research notes);
  - confirm the private-key block at `modules/devloop/tests/proxy.test.js:552` is a throwaway
    fixture;
  - transport's header helper defaults to a report-only CSP (`src/security/headers.js:47-50`)
    while app enforces a nonce CSP.
- **homelab, before the fresh public repo** (his choice, sitting 6). The repo is private on
  GitHub (checked 2026-12-01), and its history carries what must not be public, so the public
  repo starts from a copy with one squashed history. Leave out, or replace with placeholders:
  - the VPSes' public addresses (259 tracked files; production's in 165 commits) and tailnet
    addresses (215);
  - his email (the ACME contact and the tailnet policy; 20 commits);
  - ssh host-key pins and fingerprints, OVH ids, B2 bucket names and Cloudflare ids;
  - home paths, usernames, and the home desktop's hardware, place and disks;
  - the wedding domain, and meagan-site, which stays out;
  - the sealed and sops files (encrypted, but their headers name recipients).

  Never publish `local-backups/` or `tmp/` (ignored, on disk). Run a secret scanner before
  anything is pushed. The counts are the survey's `git grep` and pickaxe counts
  (`recovery/tmp/surveys/2026-12-01-backend-homelab.md`). No values were copied.
- **open-feed, before it is shown on the backend lens:** the hub's `listen()` buffers a body with
  no size cap or timeout (`src/hub.js:197-205`), and a profile PUT does not check that the new
  chain extends the stored one (`:77-79`; readers do catch it).
- **wedding, before the write-up is published:** the admin login is rate-limited per IP only
  (`core/rate-limit.js:97-107`); compose has no `read_only`, `cap_drop` or limits; snapshots are
  unencrypted copies in the same volume (`DEFERRED.md:64-68`; homelab's restic job covers
  off-host).
- **di and nobuild-ts-experiments:** the TypeScript 7 port (di's `ts7-port` branch) and the June
  2026 consolidation (one commit, 89 uncommitted paths) are not on GitHub yet. Push or commit them
  before they are linked.

- **promise-stream: finish it first** (his choice, sitting 3), as "alternate history" (above).
  Start from the 2024-10-13 paste. Neither version streams in settle order yet:
  - the client-script version awaits in source order (`:68-69`);
  - the no-JS DSD version (`:145-266`, his note at `:268`) awaits in array order (`:176-180`),
    with a demo array written in the order its delays settle (`:240-247`).

  Then add the 2024-10-25 split between transport and render as a second section. make-a view
  now does real settle order with no inline script (`modules/view/src/text.js:53-80`,
  `example/board.js:343`), which the write-up names as where it went. The surveyor estimates
  about a day.
- **websocket:** its backend write-up opens with the review of the 2024 code, then the fixes
  (sitting 6).
  - Combine `wws.js` with the 2024-10-30 JSDoc message-map types.
  - Meet RFC 6455's MUSTs that the run on 2026-12-01 found missing: check Origin on the upgrade,
    close on unmasked client frames, check the key as 16 bytes, hold control frames to 125
    bytes and unfragmented, check UTF-8, and cap per message and per connection
    (`wws.js:86-115`, `:265-271`, `:282`, `:385-410`). make-a's `transport/src/websocket` does
    each.
  - Handle fragmentation (`fin` is parsed but unused, `:280`).
  - Send binary frames as binary (`:442`).
  - Fix the close reason length (`:483`) and the `this.isAlive` typo (`:258`).
  - The backup's `repo/server.js:214` calls `DataView.setUint64`, which doesn't exist
    (`setBigUint64` does).
  - The write-up, "RFC 6455 by hand + JSDoc-typed message maps", is the stronger half.
- **The BSON codec** is an assistant answer and broken (wrong double offset, wrong array encoding).
  It belongs on the timeline only.
- **crypto and cookies: rebuild them together** (his choice, sitting 6), as one small library in
  the 2024 spirit: signed cookies, AES-GCM, constant-time checks, one hash on both backends. The
  write-up names what the 2024 versions got wrong, from the runs in `recovery/tmp/scratch/crypto`
  and `cookies`:
  - crypto as pasted cannot be constructed (`base.js:52`, before the fields at `:114-123`);
    `VALID.ACTIONS.reduce` on an object (`:28`) fails only with `inMemory: false` and no methods;
    hashes are compared with `===` (`:204`); AES-CBC is unauthenticated (`node.js:99`); the Node
    hash is an HMAC and the Web hash plain SHA-512 (`node.js:70`, `web.js:44`).
  - the cookie validator lets `;` and CRLF through with a warning (`validateCookie.js:212`),
    crashes on `max-age` (`:220-238`), rejects `lax` and apex domains, and never requires
    HttpOnly.
  - `cookie-handlers.jesse.js` has expletive log messages (`:9`, `:29`). Leave them unquoted.
- **invoicing:**
  - `db.json` was never committed. Keep it, its backups and the tracked `test-csv-import.csv`
    (not opened) out of any public copy.
  - He calls it "a little ugly and maybe not the best layou" and wants it "cleaned up a little
    bit like everything else". He left the demo to the agent: "whatever you think is prudent".
  - *Agent's choice:* a demo that runs in the browser. The server is swapped for localStorage,
    which the app already backs up to, so each visitor has their own copy. The server has no
    login, and a shared instance would let one visitor overwrite the whole database
    (`server.js:19-45`).
  - The end-to-end tests import `../make-a`, so a public copy needs them to stand alone.
- **wedding:**
  - He is anonymizing the repo himself in his own sessions: swappable copy, stock footage. Then
    the write-up links it.
  - He left the write-up's content to the agent: "whatever you think is interesting".
    *Agent's choice:* the engineering (zero dependencies, no regex, node:sqlite, the SQL rate
    limiter, auth, the media pipeline, snapshots, the deploy) plus the schema, with no rows and
    no counts.
- **electric-larrys:**
  - Before the 2026 work is pushed, the shop's real contact details come out of the seed and
    the schema defaults (`prisma/schema.prisma:580-608`).
  - Skip `.claude/worktrees/`, and leave one profane commit message about Vercel unquoted.
- **jessedit.tech's comments:** the routes trusted an unsigned cookie and a `userId` from the
  request body (`src/pages/api/comment.ts:58`, `:70`). The fix is merged to jesseddit's main
  (`111c802`), but not pushed or deployed (2026-11-30). It is a short piece on the
  backend/security lens (sitting 6). The Astro site is not deployed again for it: all the fixes go
  live in the rebuild on make-a (his choice, sitting 14, overturning sitting 6's one deploy). The
  rebuild carries `111c802`'s signed cookie and database checks, and the two still missing:
  - an OAuth `state`, set in a short-lived cookie and checked in the callback (none today,
    `src/pages/api/auth.ts:8-12`, `oauth-callback.ts:10-13`);
  - the client secret moved from the token request's URL into its body
    (`oauth-callback.ts:15-28`).

  The piece can also say that the session key is derived from the OAuth secret
  (`src/utils/session.ts:23-30`), so rotating one logs everyone out, and that the old owner
  check compared a numeric id with a login name (`comment.ts:70` at `111c802^`).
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
  on `origin/branch/gallant-turing-kxl2k6`. He wants that upgrade finished in its own session
  (`decisions.md`, sitting 3). The blog's own upgrade from Astro 3.5 was dropped on sitting 13:
  jessedit.tech is rebuilt on make-a before January 1 instead.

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

`demoz` is an in-page runner, with client or Node execution and console capture, published to npm
and built on wowter. He wrote it for "Runnable demos for the blog's articles" (sitting 10), so it
is the seed for replacing the Stackblitz iframes. Its `/run` endpoint has a gap to fix first,
in a repo of its own (cleanup, above).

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

Nothing. demoz's year, the last item, was settled in chat after sitting 12 (2023-09, by npm).

Q11 of the first list (whether the portfolio becomes a make-a driving app) was answered on
sitting 13: it is one.

The per-project questions are in each entry's `questions` field in `catalog/projects.js`.

**About the data.** Every entry has its `authorship` and `summary` written from the surveys and
walked through with him: the portfolio entries on the lenses, the rest year by year (sittings 7
to 11). For
chat-era work, `origin: 'mixed'` means the work went back and forth between Jesse and an
assistant. It is told in general terms, never line by line. Both should be corrected as he walks
through them.
