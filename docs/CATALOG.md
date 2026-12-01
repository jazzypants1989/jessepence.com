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
  it made me happy."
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

Jesse started his current projects from scratch, without the 2024 code. Several 2024 ideas came back
anyway:

| 2024–25 (hand-crafted era) | Today |
|---|---|
| promise-stream: a pending promise goes over the wire as a stand-in, `{__isPromise, __id}`, and is filled in when it settles (Oct 2024) | The same idea in a new format: make-a `serialization` writes `{"$later": n}`, then a `{"$settled": n}` line as each settles (`modules/serialization/README.md:203-209`); `view`'s `later()` / `toStream` |
| websocket: RFC 6455 by hand; 30 s ping, 10 s timeout, 1 MB message limit (`wws.js:24-32`) | **The same defaults reappear** in transport's server (`src/server/frames.js:19-20`, `upgrade.js:13`). These are common values, nothing in make-a cites the 2024 code, and its comments cite a "WebSocket synthesis" of 2025-12-17 (`src/websocket/heartbeat.js:20-23`). So do not say "carried over". |
| HTTP/WebSocket/SSE transport strategies (promise-stream, 2024-10-25) | Transport's carriers: `pair`, `spawn`/`stdio`, `events` (SSE), `lines`, `socket` (WebSocket). HTTP is the server and `call`, not a carrier. `src/sse`, `src/websocket` are the earlier code. |
| A regex-free `Lexer` and Match (Jan 2025), pasted into the 2025-12-23 streaming-parser chat | `@make-a/parser`, begun the next day (`818e2031`, 2025-12-24). Its classic layer keeps `Stream.from`, `Rule.create`, `Lexer.create`, `oneOrMore`; the stream class is `TransformParser`. **The one carryover the files prove.** |
| wowter's regex route matching, then a regex-less trie router (snippet, Oct 2024) | make-a `router/src/radix.js` |
| validator, switched from TypeScript to JSDoc (2024-10-07) | make-a `schema`; JSDoc with `.d.ts` files across make-a and pairwork |
| Match / type-check (Dec 2024 – Jan 2025) | The same habit (JSDoc-typed guards in plain JS) in statedom's `guards.js`. No shared names or API. |
| test-framework over `node:test`, BrowserTestController | The same goal in make-a's `runner` (Chrome over CDP) and `@make-a/test` (runs `node --test`, reads TAP). No shared names or API. |
| ai-plan: code in `~/repos/example` (2026-08-27, by the backup), then five plans and three syntheses in make-a's `docs/research/agents/ai-plan` (2026-09-11 to 09-13, by file times) | maestro (first commit 2026-09-13), renamed pairwork on 2026-11-07; make-a's agent modules, which pairwork is to move onto |

*Agent's reading:* this is the strongest single story for the devtools and backend portfolios. In
about a month in 2024 he built ideas by hand, lost them in the crash, rebuilt from scratch with
agents in 2025–26, and arrived at similar designs. Checked on sitting 4, row by row: the parser
is the one proven carryover. The promise and carrier rows are the same idea in new forms. The
websocket numbers match but are unproven, and the Match and test-framework rows are the same
habit only. Tell it as echoes, with the parser as the one thread the files show.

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

## Cleanup before a piece is shown

- **The exposed 2022 and 2023 strings** (sittings 7 and 8). He checks MongoDB Atlas first,
  deleting any user or cluster still alive. Then one session he clears:
  - removes the Atlas string from terpene-api-demo's `server.js:6`;
  - removes react-portfolio's phone number (`src/components/contact/Contact.jsx:45`) and its CV;
  - rewrites them out of terpene-api-demo's, crud-example's and react-portfolio's histories,
    and force-pushes.

  The same session also takes the two 2023 repos (sitting 8):
  - nextjs-test: the commented-out login with his email and a plaintext password
    (`src/app/login/page.tsx:10-12`), and the shop's owners and town in its metadata
    (`src/app/layout.tsx:8-13`). Before that he changes the password wherever it is real;
  - jessedit-prototype: its tracked `.env` and `prisma/dev.db`, never opened here;
  - and rewrites both histories.

  The backup keeps the originals. The course's `config/.env` in quotebook and todo-mvc-auth-local
  and jessbook's Firebase web keys stay as they are. Never open the `.env` files.

  jessepence.com's own phone number, gmail and CV stay public: the new site shows them (sitting
  8). He chose that knowing react-portfolio's scrub then removes a number his site still shows.

- **statedom's entry throws on import.** `src/match.js:9` imports `isReactiveGetter` from
  `./state.js`, but it lives in `./guards.js`, so `import "statedom"` fails (found on sitting 4,
  reproduced with Node). It came in with the rename commit (`983a28d`, 2026-11-06). He fixes it in
  his own session (`decisions.md`, sitting 4). statedom is also two commits ahead of GitHub, whose
  remote is still named dom-signals.
- **The 2024–25 framework rebuild** (agent's choice of display, above). It starts from:
  - `match/versions/2025-01-09_claude_match-core-methods/Match.main.baseline.js`;
  - `type-check/versions/2025-01-16_claude_type-checking-library/typeCheck.baseline.js`;
  - test-framework's brief at `LRU.test.js:96-117`.

  The pastes import a `./Utils.js` that is not in the backup. Match takes a regex `pattern`
  (`Match.main.baseline.js:150`), which make-a's rule now forbids, so decide whether the rebuild
  keeps it.
- **The chat-era folders:** every `NOTES.md` carries a private chat link, which comes out of any
  public copy. test-framework's `docs/` and the node-test-guide files reproduce Node's
  documentation, so leave them out.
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
  backend/security lens (sitting 6). Before he deploys it, one session he clears adds the two
  remaining fixes to `fix/comment-auth` (his choice, sitting 6):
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
  on `origin/branch/gallant-turing-kxl2k6`. He wants that upgrade finished, and the blog upgraded
  from Astro 3.5 the same way, both in their own sessions (`decisions.md`, sitting 3).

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
surveys, and so do the 2022 and 2023 entries (sittings 7 and 8). The other 44 timeline and
archive entries still carry one template sentence per `origin`, until their year's sitting. For
chat-era work, `origin: 'mixed'` means the work went back and forth between Jesse and an
assistant. It is told in general terms, never line by line. Both should be corrected as he walks
through them.
