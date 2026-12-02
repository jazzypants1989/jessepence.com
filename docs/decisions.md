# Jesse's decisions

Only what Jesse decided or said, in his words, with the question as it was put to him. An agent's
reading never goes here. The decisions of 2026-11-30 made before this file existed are in
`CATALOG.md` under "Jesse's decisions (2026-11-30)".

## How the work is read

### Which chat version of a project worked?

Not asked; he said it in chat on 2026-11-30, while the agent was checking whether the websocket
and promise-stream demos ran:

> FYI-- often, the last version available in a chat would be pretty broken, and I would fix it up
> myself in the IDE later, so I don't know how much of the scavenged stuff works or which
> versions. I was being really sloppy with version control until I learned the hard way.

### How much to ask him, and how much to dig out of the backup

Not asked; he said it in chat on 2026-11-30, having glanced at the "Waiting on Jesse" list:

> honestly, with half of the questions that I glanced at, your guess is going to be as good as
> mine, and it's going to be a matter of archaeology trying to figure out my intentions and how
> things fit together

## Sitting 1: the open questions (2026-11-30, `sitting-1796083036867-8e9c`)

The settled rows on that page (Q1, Q2, Q7, Q8, Q10, Q11 moved to the app unit, and the removal of
the "own writing" questions) were the agent's archaeology, shown for him to overrule. He overruled
none. They are not his decisions and are recorded in `CATALOG.md`, not here.

### Q4: What happens to jessquery before the January search?

Options: ship v4 before January; commit and release v3 as it stands, v4 later; show the 2023
library, v3 and v4 as work in progress; commit and push v3 now, decide release and showing later.

He chose **Ship v4 before January**:

> It might not be that exact roadmap because I still have some questions, but don't worry-- I'll
> do this in separate sessions.

### Q5: How should the jessquery-to-statedom story be told?

Options: "I rejected my own queue"; "two different layers"; "they compose". Or in his own words.

He chose none of the options and answered in his words:

> I was trying to add signals to jessquery and I didn't fully understand how they worked, so I
> dove deep. I'm still kinda playing around with the idea of "imperative signals" but I don't
> fully know if that is even a thing that can exist lol.

### Q9: What leads the devtools and backend lenses?

As asked: "On the devtools and backend lenses, what leads: the dense validation code
(Match/type-check), or the architecture stories (streaming, websocket)?" Options: architecture leads, with Match/type-check as one code sample; the validation code leads;
split by lens (Match/type-check leads devtools; streaming and the websocket lead backend and
full-stack).

He chose **Split by lens**, and wrote:

> None of this stuff should "lead" because none of it is as good as my recent code. ;)

### Q3: Where is each domain hosted, and which do you still pay for?

> Look in the ../homelab repo for more info. :)

What the page's check printed when he ran it (2026-12-01, addresses left out here):
- jessepence.com, jessedit.tech and jovialpenguin.com answer 200 from one host, with Cloudflare
  name servers.
- jesseddit.com answers 308 to https://jessedit.tech/.
- electriclarrys.com has no A or NS records and no HTTPS answer.

`~/repos/homelab/README.md:15-32` says the three sites moved from Netlify to the OVH VPS
`jovial-penguin-1` (vps1) on 2026-11-05 and 06, and are served through homelab's `next/`.

### Q6: Which 2022 repos were course or video follow-alongs?

He moved three cards from "tutorial" to "Mine (even if from a starter)": codewars-demo,
strapping-young-lad and fastify-prisma-api. He left the other thirteen as tutorial.

## Sitting 2: the frontend lens (2026-11-30, `sitting-1796100407592-4087`)

The decided rows on that page (cra-killer's authorship, the router's Chrome dates, rsc-from-scratch's
credit to Dan Abramov, the RSC series' state, astro-docs-template's unmerged branch, statedom's and
react-state-management's summaries, the CSS demos staying off the lens) were the agent's
archaeology. He overruled none. They are in `catalog/projects.js` and `CATALOG.md`, not here.

### Should make-a's view module go on the frontend lens?

Options: add it, first on the lens; add it after statedom; keep make-a off this lens; add it once
make-a is public.

He chose none and wrote:

> I feel like none of the make-a modules make that much sense in isolation. Maybe it's more of a
> matter of figuring out how to talk about it from different perspectives by highlighting
> different aspects of various modules, etc. does that make sense?

### The order of the frontend lens, and what comes off it

He kept the proposed order: statedom, make-a view, jessquery, the jessedit.tech writing,
rsc-from-scratch, react-router-navigation-viewtransitions, astro-docs-template, cra-killer,
react-state-management. He struck three from the lens: react-state-management, cra-killer and
react-router-navigation-viewtransitions. They stay on the timeline.

### Three lens repos are private on GitHub (statedom, make-a, the router). What happens before January?

Options: make all three public now; public after each is read and cleaned up; keep them private;
decide repo by repo.

He chose **Public after each is read and cleaned up**.

### What happens to the React Server Components series on jessedit.tech?

Options: leave it as it is; show the three written posts and hide the stubs; write more of it;
take it off the site.

He chose none and wrote:

> 10/15 chapters were written and lost. Like 80,000 words. Immense sadness. There's a couple
> unedited chapters that accidentally got published momentarily that got stranded somewhere in the
> git history of the blog, but other than that, all that writing is gone. It's part of what made me
> stop publishing for a while. I was building up my magnum opus and I lost it all. My other
> writing needs to be cleaned up a lot too though. I don't want to start the blog over from
> scratch, but i think I could probably present a lot of that material in a better way now that
> I've learned a lot more in the years after writing it.

### Did you ever show the View Transitions router to React Router or Chrome?

> No. By the time I put aside more time to clean it up, Noam had already published his. I was much
> earlier, but I hate publishing unpolished work. I'm a perfectionist to a fault.

## Sitting 3: the full-stack lens (2026-11-30, `sitting-1796103423565-2a8e`)

The decided rows on that page were the agent's archaeology, and he overruled none of them. They
covered electric-larrys' figures and its scrub before a push, open-feed's summary, invoicing's
and wedding's commit and test figures, the crash questions coming off invoicing and wedding, the
blog's full-stack side, and promise-stream's array order. They are in `catalog/projects.js` and
`CATALOG.md`, not here.

### A note on the wedding app (written on the page's opening item)

> the wedding app is being made to be anonymized. It's already made so that all the copy can be
> changed out easily. I think I'm gonna find some fun stock footage to put in the new public repo
> or something. I'll do that in separate sessions.

### What happens to the live comment bug on jessedit.tech?

Options: fix it in its own jesseddit session; turn comment writes off until it is fixed; leave it
for the revive unit; take comments off the blog.

He chose none and wrote:

> Just send a sub-agent to fix it and finish merging the branch that updates it to the latest
> version of astro.

No such branch exists for the blog. Asked in chat which branch he meant, he answered on
2026-11-30:

> oh lol duh yeah, that was astro-docs-template. Yeah, I got confused. We'll upgrade the blog and
> finish updating the docs template in another session.

### The wedding repo is public on GitHub. What does "no repo" mean for it?

Options: keep it public, never link it; make it private now; private now, then he looks through
the tracked files; link it from the write-up.

He chose **Link it from the write-up**, which overturns "no repo" (2026-11-30), and wrote:

> Yeah, I'll finish removing all my stuff from the public repo in the next week or two,.

### Three facts about electric-larrys

A form, as asked: "What was the shop to you?", "Did the 2023 site take real orders?", and "The
catalog says it is 'to be built in several frameworks as a comparison'. Is that still a plan?"

> A close friend's store.

Real orders: **Yes**. The frameworks comparison: **Yes, still a plan**. He added:

> It's mentioned in some detail in ../pairwork/docs/plan/ and ../pairwork/prompt.md

(`~/repos/pairwork/prompt.md:284`, his words: "I want to build six versions of this using six
frameworks: NextJS, Astro, Remix, Tanstack Start, and make-a.")

### Which side of make-a does the full-stack lens tell?

Options: one program, server to form (app's actions and refusals); the streaming story, 2024 to
now; both, actions first; wait until app streams; keep make-a off this lens.

He chose **Both, actions first**, and wrote:

> ../homelab is going to be a big part of the back-end piece of make-a (at least as inspiration
> if nothing else) and it will be done before january.

### promise-stream: finish settle-order streaming before showing it, or show it as it stands?

Options: show it as it stands, as the 2024 sketch; finish it first; timeline only.

He chose **Finish it first**, and wrote:

> Much of these scraps that were recovered are broken, but there were working versions on my
> hard drive that were lost. Basically, we're making alternate history in a way. We're not lying
> and pretending like this was the code that was written a few years ago, but it's something
> like it and maybe even a little better but in the same spirit. We can even combine a few of
> the old projects into one new project while still openly talking about the inspirations and
> such. Does that make sense?

### invoicing: how is the demo shown, since the server has no login?

Options: a live demo on vps1, reset every hour; a demo that runs in the browser; screenshots or a
short video of a seeded run; write-up and code only.

He chose none and wrote:

> Hmm, whatever you think is prudent and shows off the app in the best way. It's not really super
> polished. I just needed something that made nice printed invoices with a user interface that I
> didn't hate haha. It's a little ugly and maybe not the best layou though. So yeah, maybe it
> should be cleaned up a little bit like everything else.

### wedding: what can the write-up say about guests and RSVP data?

Options: engineering only; engineering plus the schema; schema plus round numbers; schema plus
screenshots from the demo seed.

He chose none and wrote:

> We can talk about whatever you think is interesting.

### The order of the full-stack lens

He moved make-a to the top: make-a, electric-larrys, wedding, invoicing, open-feed,
promise-stream, rsc-from-scratch, jessedit.tech. He struck nothing from the lens.

## Sitting 4: the devtools lens (2026-12-01, `sitting-1796134774905-303e`)

The decided rows on that page were the agent's archaeology, and he overruled none of them. They
covered:
- the two "does this repo belong" questions, answered from the backup's `repo-info.json`;
- new summaries for no-build-typescript and no-decoration;
- authorship for match, type-check, test-framework and streaming-parser;
- the corrected "what came back" table, make-a's commit figures, and pairwork's "T" commits
  (his, under a second `user.name`);
- a cleanup list.

They are in `catalog/projects.js` and `CATALOG.md`, not here. He found the statedom bug on the
page's bug hunt on his third guess.

### What happens to statedom's broken entry?

As asked: statedom's `src/match.js:9` imports `isReactiveGetter` from `./state.js`, which no
longer exports it, so `import ... from "statedom"` throws. Options: fix it in its own statedom
session; fix it with the clean-up before it goes public; leave it to him.

He chose **Fix it in its own statedom session**. Asked in chat whether that session should be
run from here by a subagent, he chose **My own session** (2026-12-01).

### Which side of make-a does the devtools lens tell?

Options: the parser; transport and serialization; how it is built; all three, in an order he
gives; another side.

He chose **The parser**, and wrote:

> We're going to be building LSP servers with the parser and the optimization module will be
> doing the equivalent of a bundler.

### The Match lineage, as shown on the page

On the diff of the 2025-12-23 streaming-parser README against make-a's parser README, he wrote:

> Yes! Thank you. This is the kind of archaeology I'm looking for.

### How do the four chat-era pieces appear on the devtools lens?

As asked about match, type-check, test-framework and streaming-parser. Options: one piece (the
Match lineage); one piece, rebuilt; two pieces; timeline only.

He chose none and wrote:

> It was all intended to work together. Basically, between this stuff, the websocket stuff, and
> the promise stream stuff, I was trying to think of how to evolve myxa into a type-safe, full
> stack framework-- sorta the early version of what become make-a. I was trying to figure out how
> to do something like RSCs but more flexible and fun. Just like today, I was trying to
> understand and perfect the individual pieces before joining them together.

Asked in chat how they should show, given that (options: one 2024-framework piece; one
Match-lineage piece; rebuilt, alternate history; timeline only), he wrote (2026-12-01):

> I'm thinking rebuilt and working together to some degree, but up to you how it is displayed

### no-build-typescript and no-decoration: one piece or two?

Options: one piece, typed JavaScript with no build; two pieces, as the catalog has them;
no-decoration on the lens and no-build-typescript on the timeline.

He chose **Two pieces, as the catalog has them**.

### The order of the devtools lens

He moved no rows and struck nothing on the page. Asked in chat what to record, he chose **Order,
no strikes** (2026-12-01):
1. make-a
2. no-decoration
3. no-build-typescript
4. the Match lineage
5. pairwork
6. statedom
7. jessquery
8. websocket
9. promise-stream

## Sitting 5: the AI-tooling lens (2026-12-01, `sitting-1796137193318-3a74`)

The decided rows on that page were the agent's archaeology, and he overruled none of them. They
covered new summaries for pairwork, local-models and leetcode, chronicle's authorship, leetcode's
authorship, and a cleanup list. They are in `catalog/projects.js` and `CATALOG.md`, not here. One
row, which dated ai-plan to September only, was found wrong after the sitting (the backup's
`2026-08_example` is the August half) and was not applied.

### Which side of pairwork does the AI lens lead with?

Options: verification (the claims ratchet and the gates); the origin (one plan burned, five
plans, one tool); the human's place (sittings and the owner's words); measuring its own tooling;
another lead, or an order of these.

He chose none and wrote:

> We're not where I want to be, but pairwork is all about experimenting with HITL and
> verification-- how to best achieve human-agent cooperation to maximize the contribution of each.
> The human needs to feel involved and like they can trust the agent's output.

### May the pairwork write-up quote the opening of the ai-plan brief?

As asked: the brief opens "I have grown tired of being dependent on Anthropic for my agentic
workflows. I ended up using my entire $200 plan in three days..."
(`make-a/docs/research/agents/ai-plan/INITIAL-PROMPT.md:1`). Options: quote it as it is; tell it
without the quote; leave the origin out.

He chose **Quote it as it is**.

### Which side of make-a goes on the AI lens?

Options: the agent modules (agent, harness, eval), as they are built; devloop; sandbox; none,
pairwork carries make-a here; devloop now and the agent modules when built; another side.

He chose none and wrote:

> All of them. We're finishing building them now.

### How does local-models appear on the AI lens?

Options: a findings write-up; the instrument; inside the make-a story; timeline only; another
way.

He chose none and wrote:

> Don't focus on the findings too much, just the instrument and how it led to the make-a stuff.

### Where does local-models stand: finished, paused, or carried on somewhere else?

He wrote:

> Paused while we work on make-a so we can rebuild the website using it. The eval stuff will be
> in make-a, and local-models will just become focused on education and such. I think I explain
> my thinking in the pairwork/prompt.md

The passages he means are `~/repos/pairwork/prompt.md:128-132` (local-models) and `:266`, `:285`
(the eval work moving into make-a; local-models focused on agentic education).

### Which sentence is chronicle's, for the catalog and the lens?

Options: the README's ("A harness-neutral continuity ledger for AI coding sessions."); the read
side first; his own sentence.

He chose **The read side first**: "Reads the session stores of five coding-agent harnesses into
one ledger, and hands the next agent, in any harness, an evidence-linked 'where we left off'."

### Does chronicle run on your machine today?

He wrote:

> I've used it a few times, but I decided that I needed to be more intentional about how it would
> interact with pairwork, so it's paused until I have that hammered out

### How does leetcode appear, while it has one problem under way?

Options: the coach's design, now; after some problems are done; timeline only; another way.

He chose none and wrote:

> We don't discuss it at all until it's built into the full study app mentioned in prompt.md

The study app is in `~/repos/pairwork/prompt.md:285`. He also struck leetcode from the lens.

### The order of the AI lens

He moved no rows and struck leetcode, and chose **As I moved and struck it above**:
1. pairwork
2. make-a, its AI side
3. chronicle
4. local-models

## Sitting 6: the backend/security lens (2026-12-01, `sitting-1796139687466-6616`)

The decided rows on that page were the agent's archaeology, and he overruled none of them. They
covered:
- new summaries for homelab, crypto and cookies, and homelab's dates;
- homelab's scrub list;
- the websocket security gaps for the rebuild;
- sandbox built on 2026-12-01;
- cleanup lists for make-a and open-feed;
- two more notes on jessedit.tech's session code.

They are in `catalog/projects.js` and `CATALOG.md`, not here.

### A note on the 2024 websocket (written on its handshake excerpt)

> Yep! I had no clue what I was doing lol. Building insecure crap is the best way to learn about
> security as long as no one else is using it 😅

### How does websocket appear on this lens?

As asked: "On sitting 4 it became part of the one 2024–25 rebuild (with match, type-check,
test-framework and promise-stream), and by your Q9 words it goes below the recent work."
Options: the rebuilt piece only; a review of the 2024 code; both, as one piece (the rebuild's
write-up opens with the review: what 2024 lacked, then the fixes); off this lens.

He chose **Both, as one piece**.

### How do crypto and cookies appear?

As asked: "crypto's catalog question was "Should the VALID.ACTIONS.reduce bug be fixed before
showing, or told as-is?". The digging widens it to both December pieces." Options: rebuild crypto
and cookies together; show them as they are, reviewed; timeline only.

He chose **Rebuild crypto and cookies together**: one small library in the 2024 spirit (signed
cookies, AES-GCM, constant-time checks, one hash on both backends), whose write-up names what the
2024 versions got wrong.

### Which side of make-a does the backend/security lens tell?

Options: the React2Shell thread (serialization); what it refuses (transport, app, schema);
sandbox; all of them, through the one rule; keep make-a off this lens.

He chose **All of them, through the one rule**: the write-up hangs serialization, the refusals and
sandbox on "security should be the default, but everything should be configurable"
(make-a `docs/v1/STANDING.md:19`).

### How does homelab appear publicly?

As asked: "Its catalog question was "What must be scrubbed before any public view?"." The page
showed the scrub table, and the agent's reading that the repo's history cannot be shown as it is.
Options: a write-up, no repo; a fresh public repo; decide once it is done.

He chose **A fresh public repo**: `next/` and the decisions copied into a new repo with one
squashed history, addresses and ids replaced by placeholders, and checked with a secret scanner.

### What does "done before January" mean for homelab?

As asked, with steps 15 to 20 of its plan listed. He wrote:

> By hook or by crook, it will be done by January.

### When are jessedit.tech's two OAuth gaps fixed?

The gaps: no OAuth `state`, and the client secret in the token request's URL. Options: before
the deploy, on the same branch; deploy `111c802` now and the gaps after.

He chose **Before the deploy, on the same branch**: one session he clears adds both fixes to
`fix/comment-auth`, then he deploys once.

### Does a security piece name its own known gaps?

Options: name them; fix the cheap ones first and name the rest; keep them in the repos' own docs.

He chose none and wrote:

> We note all of them as we find them and fix them before publishing JAN 1st.

### The order of the backend/security lens

He chose **As proposed, nothing struck**:
1. homelab
2. make-a, its security side
3. wedding, the write-up
4. open-feed
5. jessedit.tech's comment fix
6. websocket, part of the rebuild
7. crypto and cookies, rebuilt together
8. promise-stream, part of the rebuild
9. match and type-check, part of the rebuild

## Sitting 7: the 2022 timeline (2026-12-01, `sitting-1796142374893-ce8d`)

The decided rows on that page were the agent's archaeology. They covered:
- new summaries and authorship for the 32 unreviewed 2022 repos;
- the course names found from code;
- the two open questions (project-manager, technotes) settled as follow-alongs;
- the framework-week and technotes cards;
- client-side-routing's lineage;
- the terpene repos losing the electric-larrys lineage;
- ecommerce2 and electric-larrys starting from next-amazona.

He overruled none, and wrote a note on one (below). They are in `catalog/projects.js` and
`CATALOG.md`, not here.

### A note on 100devs-calculator (written on its row)

The row said the calculator was built along with a calculator video (Web Dev Simplified's, by its
method names) in one commit. He wrote:

> Yeah, I ended up changing a decent amount between the two calculators to make it my own, but I
> wasn't skilled enough to really have much of an idea of what I was doing lol.

### What happens to the exposed strings before January?

As asked: two public repos carry a MongoDB Atlas user and password, terpene-api-demo at
`server.js:6` and crud-example in its history. react-portfolio shows his phone number and a CV.
quotebook and todo-mvc-auth-local carry a `config/.env` that the instructor and a classmate
committed. jessbook's history holds Firebase web keys. Every option starts with him checking
Atlas. Options: scrub what shows today; scrub and rewrite the history; make them private; delete
them on GitHub; only the Atlas check.

He chose **Scrub, and rewrite the history**. After his Atlas check, one session removes the
strings, the phone number and the CV, and rewrites them out of terpene-api-demo's, crud-example's
and react-portfolio's histories, then force-pushes. The backup keeps the originals.

### Which 2022 course repos move to the timeline?

The list proposed codewars-demo, binary-upload-boom and quotebook. He picked those three, plus
100devs-calculator and todo-list-express, and answered "As I picked them above". The other eight
stay in the archive.

### How should the terpene guide appear?

As asked: its open question was "Is the terpene guide worth showing, or only as the root of
electric-larrys?". Options: one card with its versions; five entries as now; one card and a
revive candidate; told inside the store's story; archive all five.

He chose **One card with its versions**, and wrote:

> Yeah, I don't know if this got anywhere impressive enough to merit mentioning in much detail. I
> had big ideas!

### What was the terpene guide for?

He wrote (two names withheld here, because this repo is public):

> It was going to be my first big project before I got in touch with [the store's owners] and got
> involved with Electric Larry's. At the time, I was doing a part-time job at a dispensary, and I
> could see the huge knowledge-gap in the industry. Leon from 100Devs is big about building on what
> you know and trying to fill unpopulated niches, and it's the only thing I could think of.

### How should the three store tries before electric-larrys appear?

The three are ecommerce1, ecommerce-mongo and ecommerce2. Options: one card for the three tries;
inside electric-larrys' story; three entries as now; archive the three.

He chose **Inside electric-larrys' story**: its portfolio write-up opens with the three tries,
and they go to the archive.

### What did 2022 teach you?

> Dang, that's a really open-ended question! It's hard to really look inside my brain from that
> long ago with my terrible memory. I think one big thing was how I started seeing the
> similarities between the frameworks, but everything still seemed so mystical and foreign to me.
> It was hard for me to just pick the popular framework and not worry about the underlying
> abstractions. I don't know. Feel free to ask some leading questions if you think we need more
> details.

## Sitting 8: the 2023 timeline (2026-12-01, `sitting-1796145164664-cb42`)

The decided rows on that page were the agent's archaeology. They covered:
- new summaries and authorship for the 22 unreviewed 2023 entries;
- the jesseddit entry's word count (client-side-routing was written in December 2022);
- three open questions settled from the files (the router's first draft, the theme never
  published, jessedit-prototype being the comments' prototype);
- lineage changes for deno-real-store, node-streams, tiny-rsc and jessedit-prototype;
- the View Transitions copies, the two framework repros and the async-JS chat;
- the new exposures in the cleanup list.

He overruled none. They are in `catalog/projects.js` and `CATALOG.md`, not here.

### Which abstraction was the first to stop feeling mystical, if one did?

As asked: a follow-up on his sitting-7 answer. By the files he rebuilt routing (December 2022),
module systems and bundling (spring 2023), server components (summer 2023), and state and
rendering (myxa, June 2023). Options: routing; modules and bundling; server rendering; state
and reactivity; something else; none yet in 2023, or can't say.

He chose **Routing**, and wrote:

> Once I figure out how CSR basically boiled down to a hash table of functions, I wondered how
> many other seemingly abstruse concepts were actually simple behind the scenes.

### What, if anything, ended the stack-a-week stretch of autumn 2022?

Options: Electric Larry's; writing the blog; picking Next.js, then leaving it; the job search;
it didn't end; can't say.

He chose **Writing the blog**, and wrote:

> the initial plan for after into-the-future was to show the shop built in all the different
> front-end frameworks. I had React, Solid, and Lit versions on the hard drive that got lost, but
> I got distracted by understanding React Server Components before writing the blog articles for
> them.

### What happens to nextjs-test and jessedit-prototype before January?

As asked: nextjs-test (public) has his email and a plaintext password in a commented-out login
(`src/app/login/page.tsx:10-12`), and its metadata names the shop's owners and town.
jessedit-prototype (public) tracks a `.env` and `prisma/dev.db`, neither opened. Every option
starts with him changing that password wherever it is real. Options: add them to the sitting-7
scrub; scrub what shows today; make the two private; delete them on GitHub; different for each.

He chose **Add them to the sitting-7 scrub**: the same session removes the login comment and the
shop details from nextjs-test and the `.env` and `dev.db` from jessedit-prototype, and rewrites
both histories.

### What should the new site show for contact, and what happens to the old files?

As asked: `~/repos/jessepence.com` (public) still has the 2023 site's phone number and gmail
(`src/components/Contact.astro:30-41`) and `public/cv.pdf`. Options: keep them public; email and
CV, no phone; no phone, and rewrite history; not sure yet; a contact form only. The page said
that keeping them means react-portfolio's scrub removes a number his own site still shows.

He chose **Keep them public**. The new site shows phone, email and a CV, and nothing in
jessepence.com is scrubbed.

### A note on the year (written on the year's summary)

The summary said many of the async-JS plan's topics turned up as headings of the RSC series'
"Reviving Thenables" draft. He wrote:

> Yeah, i was flirting with combining the series with the RSC stuff as the culmination.

### Where do the 22 entries go?

The board proposed six lines of their own, ten entries inside other cards and six in the
archive. He answered **As proposed**, and wrote on the board:

> a little messy, but pretty close to accurate and not worth correcting any of the little things

### Where does the name myxa come from?

> lol, i was just looking for free 4 letter names on npm. In my head, it worked because it "myxed
> (sic) together elements of various different frameworks" or something like that lol.

### Where did calling the server like a function first click?

As asked: `server$` is SolidStart's own API, so the idea did not start in his code, and
jessedit-prototype is the first place in the backup where he used one (April 2023). Options:
Solid's `server$` in the prototype; React's server actions in rsc-from-scratch; somewhere else;
can't say.

He answered in words only, nearest "Somewhere else":

> Watching Ryan Carniato's streams where he talked about his ideas behind server$ and how they
> compared to RSC's. I started watching his streams somewhere around the client-side routing
> article and got really into them at the beginning of the year of 2023. He was way ahead of his
> time with most of his ideas.

### Which kind of colour-blindness is vscode-theme for?

> Mild Deutan

### Did the writing or the demos teach him more (into-the-future, spring 2023)?

Options: the writing; the demos; both, one feeding the other; neither; can't say.

He chose **Both, one feeding the other**.

### How did he use chat in autumn 2023?

Options: as a tutor; for drafts he then fixed; as faster docs; all of those, by the day; barely,
in 2023; can't say.

He chose **All of those, by the day**.

## Sitting 9: the 2024 timeline (2026-12-01, `sitting-1796165838882-0372`)

The decided rows on that page were the agent's archaeology. They covered:
- new summaries and authorship for the 18 unreviewed 2024 entries, in general terms;
- validator's open question (neither validator nor type-check continues the other), its
  18 chats, and its lineage from rpc and to make-a's schema as an echo;
- forms' lineage to validator dropped, and wowter's "runtime adapters" as built dropped;
- wowter told as a named predecessor of make-a's router, with no code carried;
- rpc as his design and three unfinished attempts, leading to validator;
- sanitize-prollyfill's dates, concurrently to the archive, and web-components-ssr's lineage to
  the streaming parser;
- six snippets no longer called an assistant's answer, and the theme chats as one thread;
- two cleanup notes.

He overruled none, and moved one card on the board (below). They are in `catalog/projects.js`
and `CATALOG.md`, not here.

### What was the first half of 2024?

As asked: the backup has 22 chats from January to July and no repo but the kata; the blog has
no commit between 2023-12-23 and November 2026. Options: writing the RSC series; building in
the editor, without chat; kata, reading and watching; mostly away from code; a mix of these;
can't say.

He chose **A mix of these**, and wrote:

> mostly RSC series and experimenting with the react codebase

### Do wowter, rpc and validator join the rebuilt 2024 framework, or stay timeline lines?

As asked: the rebuild chosen after sitting 4 has no router, no typed calls and no schema
validation, and the 2024 files hold a version of each. Options: all three join the rebuild;
some of them join; none join; decide in the revive unit.

He chose **All three join the rebuild**, and wrote:

> Maybe we have a rebuilt version for each year where you see which parts were supposed to go
> where and the progression of my vision/ambition?

### Where do the 18 entries go?

The board proposed four lines of their own (wowter, rpc, validator, forms), eight entries
inside other cards and six in the archive. He answered **As I moved them on the board**. His
board is the proposal with one move: concurrently from the archive to "inside another card".
The board did not ask which card. Asked in chat (options: wowter's line; the rebuilt 2024
framework; its own line after all; back to the archive), he chose **The rebuilt 2024
framework** (2026-12-01).

### Which library was the Sanitizer prollyfill for?

As asked: its brief says "a dom manipulation library". Options: jessquery; droxy; another
library; can't say.

> jessquery

### Was wowter published to npm?

As asked: its `package.json` says version 1.0.11. Options: yes, and the line may link it; yes,
but leave it unlinked; no; can't say.

> Yes, and the line may link it

### What was DynamicForm (forms) built for, if anything in particular?

> An RSC native form library, but I was already thinking about how something like that would
> fit into my budding framework. It naturally follows from type-safe RPC's.

### Where did "no regex" come from, if you remember?

> It's just one of those things where the more I learn it and understand it, the more I hate
> it. There's no reason for it to be so abstruse.

### What did 2024's work leave him with?

As asked: on 2026-11-30 he said he "was rarely happy with the result that I got from the LLMs
until this year"; in October 2024 he opened 137 chats. Options: how each part works inside;
how to work with a model; what the framework should be; all three; something else; can't say.

He chose none and wrote:

> This was around the turning point when I felt like I was gaining some mastery as I was
> digging deep into the intricacies of modern JS frameworks. After months of studying them, I
> found that I actually didn't like how RSC's were implemented, but I didn't really have a
> good idea of what I thought would be better.

## Sitting 10: the 2025 timeline (2026-12-01, `sitting-1796169354713-6f1d`)

The decided rows on that page were the agent's archaeology. They covered:
- new summaries and authorship for the 20 unreviewed 2025 entries, in general terms;
- the four "local copies" of 2025-08-20 (wowter, droxy, myxa, demoz) told as an npm install of
  that day, and the recovery told as three sources: GitHub, npm and chats;
- cache as the January 2025 parser's token store, inside the streaming parser's card, and
  doc-sync beside type-check;
- js-reactivity-benchmark moved from 2025-01 to 2025-12, as a clone made 38 minutes before
  statedom's first commit;
- reactive as the try before statedom, with no code carried;
- template-dsl's lineage to make-a's view and wiz's to make-a's kernel dropped, and jsx-loader
  as six tries that do not run;
- demoz as a demo runner whose 2025-08 date is the day it came back from npm;
- orm and webview-app keeping the month of their first question;
- reflection as a plan never built, with open-feed added to its lineage;
- the seven snippets' authorship, sqlite made private, and the loose files' question answered;
- four cleanup notes.

He overruled none, and left the board as it was. They are in `catalog/projects.js` and
`CATALOG.md`, not here.

### When did the drive fail?

As asked: the files only bound it. January's work is on a Windows path, the last January chat
is the 16th, a file timed 2025-03-27 has a Mac path, and the first hand-copied file is saved on
2025-08-14. Options: January 2025, about where the chats stop; between February and April;
between May and mid-August; can't say.

He chose **January 2025, about where the chats stop**.

### What were February to July 2025?

As asked: the files hold nine chats, five with text, and no commit in the repos checked.
Options: stepping back after the loss; a job, with the code somewhere else; building on his
own, outside chat and git; reading, writing and studying, with little code; away from code for
other reasons; a mix of these; can't say.

He chose **Stepping back after the loss**, and wrote:

> A lot of weeping and cursing

### When did the better idea than RSC arrive?

As asked: on sitting 9 he said 2024 left him disliking how RSCs were implemented without "a
good idea of what I thought would be better"; on 2025-12-04 he wrote "It's not RSCs because it
doesn't require a bundler and there's no concept of client vs. server components." Options: in
autumn 2025, with make-a's design; earlier, already in the work the drive took; later, in 2026;
it is still open; can't say.

He chose **In autumn 2025, with make-a's design**, and wrote:

> I couldn't stop thinking about this stuff over the summer

### Where do the 20 entries go?

The board proposed two lines of their own (reactive, demoz), the loose files inside a new line
for the drive and the recovery, five entries inside a new line for the summer's no-build
questions (html-partials-dsd, tree-shaking-no-bundler, webview-app, template-dsl, wiz), four
inside existing cards (cache in the streaming parser's, doc-sync in type-check's,
js-reactivity-benchmark in statedom's, reflection in open-feed's), and eight archived. Options:
as proposed; as I moved them on the board; no new lines; another way.

He chose **As proposed**.

### Was the July 2025 ORM brief a real task at a job?

As asked: the brief says "I've been tasked" and "My company doesn't allow any outside
libraries". Options: a real task at a job; a way of framing the prompt; something else; can't
say.

> A real task at a job

### What was demoz for, and roughly when was it written?

As asked: its `package.json` lists the keywords "demo framework" and "stackblitz", and the copy
is version 1.0.1 from npm, installed 2025-08-20. Options for its purpose: runnable demos for
the blog's articles; teaching or talks; showing off wowter; something else; can't say.

> Runnable demos for the blog's articles

> During the async article series. So, 2024ish?

(The backup dates that series' demos to September 2023. The catalog keeps his words.)

### Where are the six jsx-loader files from?

As asked: their file times are 2025-08-20 to 08-22, from a chat that is gone, and they hook
React's react-server-dom-esm loader. Options: the 2024 React experiments, copied out in August
2025; new in August 2025; can't say.

> The 2024 React experiments, copied out in August 2025

### What did the name wiz mean?

> The internal Google framework that inspired Misko to write Qwik. They've released a few
> aspects of it such as jsaction.

### Was make-a the first thing he built with Claude Code?

As asked: make-a's scaffold commit of 2025-11-07 says "three Claude Code agent sessions".
Options: yes, make-a was the first; no, something came before it; can't say.

> Yes, make-a was the first

### Did the Agent Council come from October 2025's prompts that ask for several perspectives?

As asked: six of his October messages ask for "three angles" or "four perspectives", and the
council's list starts with a Frontend Veteran and a Curious Junior. Options: yes; no, it came
from somewhere else; can't say.

> Yes

### What did 2025 leave him with?

As asked: in January he called the work "a fully featured full-stack framework"; by August he
was copying files out of chats; in November and December five repos took 318 commits. Options:
what losing the work taught; how he works; what the framework should be; all three, in that
order or another; something else; can't say.

He chose **All three, in that order or another**, and wrote:

> The importance of backing up your stuff lol

## Sitting 11: the 2026 timeline (2026-12-01, `sitting-1796171944253-ac55`)

The decided rows on that page were the agent's archaeology. They covered:
- naked-node's summary reversed: the wedding site came first, and naked-node is one afternoon
  (2026-01-28) trying its patterns as a framework;
- example moved from 2026-08 to 2026-09, as a second copy of the first four plans of the
  2026-09-11 bake-off;
- css-highlight-editor's lineage moved to make-a's `code` module, told as an echo;
- css-reactive and css-layer-imports told as an assistant's work to a brief of a sentence or two,
  css-layer-imports' demo set to none, and demos told as one page of unrecorded origin;
- no new entries for the folders the catalog does not know (experiment, make-a-backups,
  wedding-backup, recovery);
- two cleanup notes.

He overruled none. They are in `catalog/projects.js` and `CATALOG.md`, not here.

### What does the timeline say about February to early June 2026?

As asked: no commit in any of the 16 repos from January 29 to June 10, six prompts in Claude
Code from February to May, and eight chats with text; the files give no reason for the quiet.
The timeline is public. Options: time away from code, and what it was; time away from code,
nothing named; the work only; work that is somewhere else; no line; something else, or can't
say.

He chose **Time away from code, and what it was**, and wrote:

> Private Life emergency and getting married

### When did "rarely happy with the result" change?

As asked: on 2026-11-30 he said "I was rarely happy with the result that I got from the LLMs
until this year and that the vast majority was me tweaking things until it made me happy." When
in 2026 did that change? Options: by January 2026; in June and July, on coming back; in
September, with the bake-off and verification; at another point in the year; no one moment; it
was how he worked, more than which model; can't say.

He chose no option, and wrote:

> Last November, Opus 4.5

(That is November 2025, before the year asked about. *Agent's reading:* it is the month Claude
Code's prompt history begins, 2025-11-04, and make-a's scaffold is committed, 2025-11-07.)

### Where do the six entries and the essay draft go?

The board proposed two lines of their own (css-highlight-editor and the Child Actors draft),
naked-node inside the wedding site's card, example inside pairwork's, and css-reactive,
css-layer-imports and demos archived. Options: as proposed; as I moved them on the board; one
line for January's pages; another way.

He moved the Child Actors draft to the archive, and chose **As I moved them on the board**.

### Was "Child Actors and the Theater of Emergence" published, and what happens to it now?

As asked: draft 3 is 2,763 words, from one chat on 2026-02-04, and neither title phrase is in
jesseddit's files or history.

> No, it stayed a draft

> Leave it off the timeline

### What became of naked-node's idea?

As asked: its notes call make-a the "parent framework", and no file in make-a or the wedding
site names it. Options: it went into make-a; it stayed in the wedding site's own code; dropped;
still planned; something else; can't say.

He chose **Something else**, and wrote nothing more.

### Which five models or tools made the five plans of September 11?

> Deepseek Flash 4.1, Gemini Flash 3.8, Qwen Flash 3.8, GPT Terra 5.6, and GLM-flash-5-3 I
> think

### What is the 2026 section's opening sentence about?

As asked: January has 34 commits in two repos, and June 11 to November 30 has 6,925 in 16.
Options: how he works with agents; the range of what was built; make-a; coming back; something
else; can't say.

He chose **make-a**: the sentence is about the framework, with the rest told as in its orbit.

(He left "What was the Responsive Table Patterns page for?" empty.)

## Sitting 12: revive (2026-12-01, `sitting-1796181638855-c3a6`)

The page put 18 cleanup and rebuild pieces on a board of four lanes (before January 1, in
January, after January, not shown), with the agent's size guesses in days. Three decided rows:
his own sessions are not on the board; a piece is published only once its listed gaps are
fixed; the 2024–25 pieces are not put before January 1.

### When is each piece ready?

As asked: the proposal put ten cards before January 1, six in January and two after (the rest
of the framework rebuild, the RSC drafts). Options: as proposed; everything before January 1;
as I moved them on the board; another way, or can't say.

He chose **Everything before January 1**, and wrote:

> We'll get it all done, don't worry. :)

That overrules the decided row that kept the 2024–25 pieces after January 1.

### How does the rest of December go?

As asked: split the 30 days from December 2 across the site, revive, his own sessions, make-a
itself, and away or other. He set no split, and wrote:

> I'm not a fan of time estimates like this. You always think things will take longer than they
> will. We'll do it all, and we'll do it all thoroughly.

### What does the framework rebuild become?

As asked, with his sitting 9 idea: "Maybe we have a rebuilt version for each year where you see
which parts were supposed to go where and the progression of my vision/ambition?" Options: one
rebuild, its write-up told by year; a runnable version per year, in one repo; a small demo per
year on the timeline; one rebuild now, per-year versions after January; something else, or not
yet.

He chose **A runnable version per year, in one repo**: tagged stages, 2023 (myxa as npm has it),
2024 (wowter, rpc, validator, promise-stream and the websocket wired), 2025 (with Match,
type-check and test-framework), each of which runs.

### Who builds the revive work?

Options: his own Claude Code sessions, with sub-agents; Pairwork milestones; a mix; undecided.

He chose **A mix**, and wrote:

> Starting with just CC because PW has some rough edges.

### Three facts

When the search starts, and whether January 1 is the day the site goes live:

> Jan 2nd, and yes.

Which portfolio has to be up first: **All five at once**.

Which year demoz's line sits in: **2024, as I remember it**.

### His own sessions (written on the "yours" row)

The row said jessquery v4, the wedding anonymizing, the statedom import fix and finishing
homelab stay off the board, in his own sessions. He wrote:

> Just give me a markdown document for each with a prompt summarizing what you need.

### Which date does demoz's line carry? (asked in chat after the sitting)

As asked: on sitting 12 he placed it in 2024 "as I remember it", but npm shows demoz 1.0.0 and
1.0.1 published on 2023-09-20, the month of the async series' demos, which the page had not
shown. Options: 2023-09, by npm; 2024, as he remembers; both, noted.

He chose **2023-09, by npm**.

## Sitting 13: the app (2026-12-01, `sitting-1796182762112-4f09`)

The page showed where each piece stands today, four decided rows (both sites drawn from the one
catalog; a file beside the catalog for each lens's order and line; jessepence.com as a Node
service on vps1; the build in its own Claude Code sessions), and seven questions. He overruled
no row. The rows are recorded in `CATALOG.md`, not here.

### Does the portfolio become one of make-a's driving apps? (Q11)

As asked: in make-a's road, what a driving app finds is filed in FINDINGS.md and FRICTION.md and
mended in make-a by a sweep. Options: a driving app of milestone 2; a driver, with a January
exception (a gap that would hold back January 1 worked around in the site, fixed in make-a
after); built on make-a, but not a driver; something else, or not yet. The agent's lean was the
January exception.

He chose **A driving app of milestone 2**, and wrote:

> We'll fix whatever you need ASAP

### How does the site get make-a, given that homelab builds it from GitHub?

As asked: make-a is private on GitHub and not on npm. Options: publish make-a to npm as an
alpha; a git dependency on public make-a, pinned to a commit; `file:` paths, as study chose,
with homelab's build taught to fetch make-a beside the site; packed files; a copy of the modules
inside the site's repo; something else.

He chose **`file:` paths, as study chose**, and wrote:

> Well publish around Christmas

### Which make-a modules the site imports, and when

As asked: a board of nine cards. On January 1: app, markdown, code, the page for agents and MCP,
graph-viz, the contact form as an action in place of EmailJS (the agent's idea), sandbox. After
January: agent (a model that answers questions about the work). Not on the portfolio: passkey.
Options: as proposed; as I moved them on the board; another way.

He chose **As proposed** and moved no card.

### Where does jessedit.tech fit?

Options: it stays Astro, upgraded as planned; Astro for January, make-a after; rebuilt on make-a
before January 1 (the Astro upgrade chosen on sitting 3 dropped); one make-a app answering both
domains; something else.

He chose **Rebuilt on make-a before January 1**, without comment. That overturns the blog's
Astro upgrade (sitting 3). astro-docs-template's upgrade stands.

### Do the 70 archive entries appear anywhere public?

Options: not shown; a short list under each year on the timeline; one archive page on
jessedit.tech; something else, or can't say.

He chose **Not shown**.

### Do the two timeline lines without an entry become entries?

As asked: "The drive and the recovery" and "The summer's no-build questions", from sitting 10.
Options: both become entries; only the drive and the recovery; only the no-build questions;
both stay lines; something else, or can't say.

He chose **Both become entries**.

### Do the 18 revive pieces get prompt documents, like his own four?

Options: one prompt document per piece; one per group (such as the cleanups, the write-ups and
the rebuilds); none; something else.

He chose **One per group**.

## Sitting 14: the roadmap (2026-12-02, `sitting-1796232744636-2ab7`)

The page put the 38 steps of `recovery/docs/roadmap.js`, with the links between them and how each is
checked. He overruled none of the decided rows (twelve links, five checks, one new step and one
new link). They are the agent's, and are recorded in `roadmap.js`, not here.

### Which order does the road take?

As asked: a board of every step but the launch, in three lanes (first; next; then, as each one's
wait ends) and a fourth, "Off the road". Options: as proposed; as I moved them on the board; no
order, only the links; another way.

He chose **As I moved them on the board**. He moved three cards: "make-a read and cleaned for the
public" and "homelab done" from the first lane to the third, and "Check MongoDB Atlas, and change
the nextjs-test password where it is real" off the road.

### A note on the Atlas check (written on the table of links from his own answers)

> the atlas stuff hasn't been active for years.

### Does the comment fix go live on the Astro site before the rebuild replaces it?

Options: yes, and the rebuild's launch waits on it; yes, but nothing waits on it; no, only in the
rebuild; something else. The first half is written (`111c802`) and not deployed.

He chose **No, only in the rebuild** (the two steps come off, and the rebuild's sign-in has to have
all three fixes), and wrote:

> No one has commented in a while. :)

That overturns sitting 6's one deploy of the Astro site.

### Does the launch wait on make-a being on npm?

Options: the launch waits on it; homelab's change waits on it; public on GitHub is enough; nothing
waits on it; something else.

He chose **The launch waits on it** (on January 1 both sites install make-a from npm by version),
and wrote:

> I'm going to be very busy this month, but it will all happen.

### Eight more write-ups are named, with no step. Where do they get written?

The eight: electric-larrys; the framework by year; promise-stream; websocket; crypto and cookies;
jessedit.tech's comment fix; make-a's security side; pairwork. Options: a step each; part of the
step that builds each; one writing step, near the end; no write-ups for these; something else.

He chose **A step each**, and wrote:

> I would rather have more steps if it makes sure that we do everything thoroughly.

### Where does demoz get its fix?

Options: a repo of its own (the fix and a 1.0.2 on npm, which the blog then uses); rebuilt inside
the new jessedit.tech; make-a's sandbox instead; something else.

He chose **A repo of its own**.

### Which session fixes the wedding repo's three gaps?

As asked: the same three were in two prompts. Options: your anonymizing session; the write-up's
session; a session of their own, at any time; something else. He chose none and wrote:

> I have other stuff I need to do in that repo, so just make sure everything we need here is clearly
> stated in a markdown file somewhere and I know where to find it when I do it.

### A repo that stays out of the portfolio was public on GitHub. What happens to it?

The repo is not named here, as this file is public. Options: make it private; leave it public,
never linked; look, or ask, first; delete it on GitHub; something else.

He chose **Delete it on GitHub**, and wrote:

> It's gone.

### Which of the steps done on his word does a script measure?

Ten could be measured, some only in part. Options: as proposed (six of them); as I picked them; all
on my word; measured, and then my word; something else.

He chose **As proposed**: astro-docs-template, homelab's public repo, the three framework stages,
crypto and cookies, the live demos, and open-feed's gaps.

### Is the password in nextjs-test's commented-out login still used anywhere? (asked in chat after the sitting)

It was the other half of the Atlas card, and his note on the sitting covered Atlas only.

> No.

### Are the five repos with exposed strings scrubbed, or made private? (in chat after the sitting)

He raised it himself:

> Are those five repos even going to be public? None of those projects are very impressive.

The agent proposed making all five private and skipping the scrub, with deleting them as the other
way. He ran the command that made them private. That overturns the scrub he chose on sittings 7
and 8.
