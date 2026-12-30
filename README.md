# Omelette's design setup

How Omelette designs with Claude Code: a few outside design plugins, each pinned to a commit that was read and
checked, and the working rules every session starts with. Nothing here gates or grades the work. The designer steers.

Four shelves. Design goes in every product; Motion, Illustration and Video go in only where the work needs them.

**Design**

| Piece | What it does | Pinned |
|---|---|---|
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) (Anthropic) | Commits to an aesthetic direction and a real type pairing before any code. Installed for the whole machine, for sessions outside a project, and switched off in projects, where Impeccable sets direction | `a7ba5b9` |
| [Impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus) | Commands run on a narrow target: `/impeccable critique the pricing cards`, `audit`, `polish`, `bolder`, `quieter`, `typeset`, `layout`, `animate`. A detector with 62 rules and no model behind it. A hook that leaves notes after UI edits and never blocks | 4.8.2, `4ae73c5` |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) (Google Chrome) | What the web platform now does natively. The pin covers the skill only: its search runs `npx modern-web-guidance@latest`, so the guides it returns are whatever Google last published | `4f2b13e` |
| [Reference research](plugins/reference-research) (Omelette) | `find-references`: the references step below, with where to look for each kind of surface. `high-craft`: how to reach a top studio's level: one outstanding piece studied at full size, a picture made for real (a 3D render starter is included), and the new work fixed beside it until the gap closes | this repo |
| [References](https://github.com/mengto/skills/tree/main/agent-skills/codex) (Meng To) | `audit-reference-originality` compares the build with its references and flags copied text, files, numbers, imagery and motion, citing both sides | `07274a3` |

**Motion**

| Piece | What it does | Pinned |
|---|---|---|
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Animation and interaction craft for product UI: whether to animate, how, and reviewing it. 14 of 16 skills; the Swift and Expo ones are left out | `a81dbca` |
| [GSAP skills](https://github.com/greensock/gsap-skills) (GreenSock) | Timelines, ScrollTrigger (pin, scrub), SplitText, MorphSVG, Flip, with React cleanup. Only for sites with scroll storytelling or already on GSAP: it recommends GSAP whenever no library is named, so in a project on Motion it competes with Emil's skills | 1.0.0, `aed9cfd` |

**Illustration**

| Piece | What it does | Pinned |
|---|---|---|
| [Illustration skills](https://github.com/mengto/skills/tree/main/agent-skills/illustration) (Meng To) | 14 styles of spot illustration drawn as SVG, from flat and outlined cartoon to halftone, one-line, isometric and vintage emblem. Each style has three example cards, a measured palette, a parts kit and a render-and-lint loop. One style per product, in that style's own palette | `07274a3` |

**Video**, for Omelette's own case studies

| Piece | What it does | Pinned |
|---|---|---|
| [Stageshow](https://github.com/benjitaylor/skills/tree/main/stageshow) (Benji Taylor) | Faux product UI as stills or short animations, filmed frame by frame to catch jumps and text that does not fit. For case imagery and product heroes | 1.1.1, `299140f` |
| [HyperFrames](https://github.com/heygen-com/hyperframes) (HeyGen) | HTML in, MP4 out: whole case-study films with titles, captions, transitions and local voiceover, and `capture <url>` to bring a live site in as an editable scene | 0.9.30, `cda8422` |

Product UI references come from [Mobbin](https://mobbin.com)'s MCP (`search_screens`, `search_flows`), added once per
machine with `claude mcp add --transport http --scope user mobbin https://api.mobbin.com/mcp` and a Mobbin sign-in.

`dotfiles/CLAUDE.md` holds the working rules every session on this machine starts with.

## How work runs

- **The project leads.** Where a project has its own design skill or theme doc, that sets the order of work and the
  look. The skills here are steps inside it: `find-references` before layouts, Impeccable on narrow targets,
  modern-web-guidance once building starts (its own text says to run it first; it does not come before the design),
  Emil's skills when something moves. With no design rules in the project, Impeccable leads.
- **References first, as a step.** `find-references` carries it out, in this order, for every new surface (a first
  one or one inside an established look):
  1. Write the surface's job, how often it is done, and its states (empty, typical, busiest, error), in plain words.
  2. Gather real references for that job and choose the best without asking the designer to pick: the project's own
     references doc when it covers the job, then Mobbin for how product UI works, and curated galleries (Godly, Land-book,
     Siteinspire, Awwwards) for its craft and for marketing pages.
  3. Only then run `/impeccable shape`, build the layouts it deals from those references, and show them as mocks on one
     page, each naming its reference. Impeccable's surface round
     otherwise lists layouts from the model's own knowledge.
     For a surface that should look high-end, `high-craft` takes one of those references as the lead, sets the mock
     beside it at the same scale and closes the gaps before the designer sees either.
  4. Once built, check the result against its references with `audit-reference-originality`.

  When the designer steers away from what was shown, go back to step 2, never to hand-drawn alternates. Show the
  result beside its reference. Never invent a new visual language without asking.
- **With nobody there to answer**, skip Impeccable's decision page and its outside challengers: write the brief from what
  is known, choose one direction with a reason, and go on. Most of its new-work text is about that page.
- **Plain product language at every decision.** A choice says what each option is and what it is good and bad at,
  never a skill's vocabulary ("the roll", "dealt", challengers). Sketches go out as live URLs, checked to render in
  the browser they are opened in.
- **Steer on narrow targets.** One section or component at a time, with an Impeccable command, never a whole page at once.
- **Checks catch slips, not taste.** Impeccable's detector and its hook flag contrast, overflow, legibility and the
  common AI looks. Whether the work is good is the designer's call.
- **Leave Impeccable's live mode off.** It can start `claude` with permissions bypassed.

## Install on a new machine

```bash
git clone https://github.com/gonzalotheomelette/design-harness.git ~/dev/design-harness
```

```bash
~/dev/design-harness/dotfiles/install.sh
```

```bash
claude plugin marketplace add gonzalotheomelette/design-harness
```

Then list your projects and sync. Each project gets the Design shelf and Emil's skills, installed for that project
only; extras go after a tab on its line (`gsap-skills`, `illustration`, `hyperframes`). frontend-design and Stageshow
are installed once for the machine.

```bash
cp ~/dev/design-harness/dotfiles/projects.example.txt ~/dev/design-harness/dotfiles/projects.txt
```

```bash
~/dev/design-harness/dotfiles/sync.sh
```

Run `sync.sh` again after any change to the catalogue, or after adding a project to `projects.txt`. It installs what
is missing, updates what is there, uninstalls what a project should no longer have, and prints what each project ends
up with. Restart open sessions to load the changes.

HyperFrames keeps its test media in Git LFS, so its install fails on a machine without `git-lfs` and pulls about
400 MB on one with it. It needs Node 22, FFmpeg and a Chrome it downloads itself. Its skills send a usage beacon and
ask for a rating after each render: set `HYPERFRAMES_NO_TELEMETRY=1` in the project's `.claude/settings.local.json`
`env`. Its `media-use` skill offers a HeyGen sign-in first; the local voice and transcription it falls back to are
free. `reverse-any-video` and `style-sampling` are paid and unused.

`install.sh` links `~/.claude/CLAUDE.md` to the clone, so the clone has to stay where it is. Stageshow's filming
needs `playwright-core` installed in Stageshow's own folder, since it loads it from there (`npm i --no-save
playwright-core` in that folder), and Chrome, or `CHROME_PATH` set to another Chromium. It films Stageshow's own
stages, not arbitrary page elements. The illustration skills' kits and lint run on plain Node; their `render.mjs`
needs `playwright-core` the same way (in the skill's folder, the current folder or globally) and `CHROME_PATH` set to
Brave.

## Start a new product

Every client product starts with no context. In its folder, after installing the plugins above:

1. **`/impeccable init`.** It scans the project, then interviews you about the product: who uses it, in what
   situation, what job they do, what makes it different, what real evidence exists. It writes `PRODUCT.md` from
   your answers only, and marks anything undecided rather than inventing it. It never asks about looks.
2. **The first surface.** Run the references step under "How work runs" first, then `/impeccable shape <surface>`
   to agree a brief before any code. This is where the look is settled, through Impeccable's new-work step, which
   can start from a generated image when image generation is available. It writes `DESIGN.md`. Every later new
   surface takes the same references step before its `shape`.
3. **Refine on narrow targets** with `critique`, `polish`, `bolder`, `quieter`, `typeset`, `layout`, `animate`.
   For product-UI stills and animations, ask for them and Stageshow takes over.

Commit `PRODUCT.md`, `DESIGN.md` and `.impeccable/config.json`; `.impeccable/config.local.json` stays on the machine.
Checked on Nov 10 2026 in an empty project: the plugins install with the commands above, Impeccable reports that
`init` is required, and `/impeccable doctor` finds no drift.

## Updating a pin

Read the plugin's diff since the pinned commit, then move its `sha` in `.claude-plugin/marketplace.json` in a PR.
Once merged, `dotfiles/sync.sh` brings every listed project onto it.

To try a branch before merging, add `"ref": "<branch>"` to the `omelette` source in `~/.claude/settings.json`
(`extraKnownMarketplaces`) and in `~/.claude/plugins/known_marketplaces.json`, run `sync.sh`, and take the `ref` out
again after the merge.

## Why each piece is here

Chosen on Dec 11 2026 from what people who ran these skills published, and from how each one did in Omelette's own
projects. Every outside test is one run per skill, mostly judged by its author, on sites that sell something of
their own, so these are consistent signals rather than proof.

| Piece | Why | Left out, and why |
|---|---|---|
| Impeccable | The only skill that visibly changed the design in [Subframe's test](https://www.subframe.com/tips/best-claude-code-skills-for-ui-design), the only run that invented no product facts in [SkillGild's](https://skillgild.dev/learn/claude-code-frontend-design-skills), and the one Omelette's critiques and shapes were built from. It costs the most (about 7 times a run without a skill) and pushes its own look | Taste Skill (off-brand without a reference, and its new version excludes dense product UI), UI UX Pro Max ("new colors, same AI layout", [Velox](https://veloxthemes.com/blog/claude-code-skills-web-design)), hallmark (wrong inside an existing design system, [Setproduct](https://www.setproduct.com/blog/design-skills-for-ai-agents-compared)) |
| frontend-design, machine only | A steady, cheap default with no project ([SkillGild](https://skillgild.dev/learn/claude-code-frontend-design-skills), [AgentCraft](https://agentcraft.dev/en/blog/claude-design-skills-tested/)). Off in projects: two direction skills pull against each other ([DesignBookmark](https://designbookmark.com/skills)), and it never ran once in Omelette's projects | |
| Emil Kowalski's skills | The motion set most guides keep ([Molveau](https://www.molveau.ca/guides/motion-animation-skills-compared), [Hashin](https://hashp.substack.com/p/claude-code-design-skills-a-guided)); it judges whether to animate, which library skills do not. Fits mana (Motion, Sonner, phone first) | write-swift and animate-expo: no native project. Motion techniques: no outside evidence of results, and several motion packs on the same element give conflicting advice |
| find-references | Omelette's weakest step was finding references ("very lame references"). Guides agree on sources by kind of surface, Mobbin for product UI and galleries for marketing ([UI Research](https://agent-skills.md/skills/travisjneuman/.claude/ui-research)) | The Awwwards MCP: non-commercial use only. video-to-superprompt: never used, and it builds from a single reference |
| audit-reference-originality | Omelette worried about copying a reference ("we can't just copy that exactly") and nothing else checks it | |
| Stageshow | Both of Omelette's case-film jobs shipped with it | HyperFrames waits for a narrated film |

## What was here before

Until Nov 9 2026 this repository held Omelette's own design harness: a review-before-show hook, a fresh-context
reviewer, an art-direction critic and nine skills. A day of runs on the Omelette site showed its checks working and its
taste side failing: every direction it produced was turned down, and a rebuild without its rules drifted into another
brand's look. It was retired for the simpler setup above. Its code is kept at the
[`v0.19.0`](https://github.com/gonzalotheomelette/design-harness/tree/v0.19.0) tag.
It is deprecated and no longer listed in the marketplace, so no project can switch it on.
