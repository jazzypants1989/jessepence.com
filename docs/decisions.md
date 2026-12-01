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
