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
