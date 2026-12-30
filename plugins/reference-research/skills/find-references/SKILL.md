---
name: find-references
description: Gather real references for a new surface before any layout exists, choose the ones worth building from, and name them beside the mocks they led to. Use before shaping or building any new page, screen, flow, section or component, inside an established look or not, and whenever the designer asks for references, inspiration or examples. Also use when the designer turns references down as weak or asks to look further.
---

# Find references

Layouts come from real references, never from the model's own idea of the category. This skill is that step. You
choose the references; the designer judges the mocks built from them. Its last act, once the surface is built, is
checking the build against them.

Where the project has its own design rules or design skill, those set the order of work and the look, and this skill
is their references step.

## 1. Write the job

Before searching, write four lines in plain words, and use them to judge every candidate:

- **The job:** what the person using this surface is trying to get done.
- **How often:** once, now and then, or many times a day. Frequent jobs want quiet, fast surfaces; one-off moments
  can carry more.
- **The states:** empty, typical, busiest, error. A reference that only shows the typical state answers a quarter of
  the question.
- **The kind of surface:** product UI (screens people operate) or marketing (pages that persuade or show work).

## 2. Look in the right places

Start with the project's own references doc (`docs/references.md` or wherever the project keeps it) when it covers
this job. Then search by the kind of surface:

| Kind of surface | Where to look |
|---|---|
| Product UI: app screens, flows, settings, lists, forms, dashboards | Mobbin (`search_screens`, `search_flows`) and the live products it surfaces, for how the job works. Then the four galleries, as the first rule below says, for the craft: type, composition, colour, illustration |
| Marketing: landing pages, case studies, about pages, pricing | Godly, Land-book, Siteinspire and Awwwards, browsed in the browser, then the live sites |
| Charts and figures | Data Vis Dispatch (datawrapper.de/blog, weekly), where an editor picks the best charts from the world's newsrooms, then the original piece. The issues' own images are the quick way in; many entries are only links. For charts inside a product, apps known for them, opened directly: Weathergraph puts everything about a day on one time line |
| Motion | Live sites, watched in the browser. A still from a gallery cannot show motion |
| The product's own category | The best-regarded live products in the category, opened directly |

The four galleries are Godly (renamed Recent, at recent.design; press the Interface filter on its home page for product UI), Land-book,
Siteinspire and Awwwards.

Rules for searching:

- **Taste comes from the curated galleries, not from Mobbin.** People choose what goes into Godly, Land-book,
  Siteinspire and Awwwards, so they set the level to reach. Mobbin collects shipped screens without judging them: use
  it for how a flow works, never as the bar for how good it should look. A Dribbble search is unfiltered too, and most
  of what it returns is the generic look to avoid: take from it only a piece you would defend against a gallery one.
- **Search a gallery for the idea, not the industry.** "Dentist" or "parking" returns marketing pages. Look for the kind of
  thing the surface does: a control that changes a picture, many small units, one figure that matters, a live state.
- **Open the piece and look closely.** A thumbnail shows a mood. Open it at full size, watch it move, and write down
  what was done: what is large, what is quiet, where the one colour comes from, what the object shows.
- **For product UI, a gallery answers how it could look, never how it should work.** The galleries show mostly
  marketing sites. Take structure, density and states from shipped products, and craft from the galleries, inside the
  product's own look. Always look for an empty state, a sign-in, a dashboard or an end page, even inside a daily
  tool; for any other surface used many times a day they are optional.
- **Ask before every Mobbin search.** Say what you want to search for and wait for a yes. With nobody there to answer,
  skip Mobbin, open at least one live product or its help pages instead, and say so when you show the work.
- **Search wide before choosing anything.** Use at least two sources and several queries that describe the job, not
  the look ("one call becomes several documents", not "clean SaaS hero"). A shortlist drawn from one query is the
  "superficial search" this step exists to avoid.
- **Match how often it is used.** A piece admired as a one-off widget is the wrong lead for a list open all day. For a
  frequent tool, lead with something dense that is calm: a schedule, a departures board, a ledger, an instrument. The
  galleries hold few of these, so look at the index and archive pages of the sites they list, and at real boards and
  timetables. Take states and actions from a live product, since such a page has none.
- **The first striking piece is the one every search finds.** Compare at least three real candidates, opened at full
  size, from different sources before choosing the lead, and do not lead with one this designer has already been shown.
- **Keep only references that do the job.** Each one must answer the job from step 1, and you must be able to say in
  one line what it does for that job. Drop anything that only sells a mood. A gallery find for product UI is kept for
  its craft instead: name the exact part you would use and the state or moment it serves, or drop it.
- **No source whose terms forbid commercial use** (the Awwwards MCP server, for one). Client work is commercial.
- One browser job at a time; close what you opened.

## 3. Choose them

Pick the references yourself, with product judgment: the few that answer the job best, not every one that is decent.
Do not ask the designer to choose between references or to approve them one by one, unless they ask to see them first.

For each one you keep, write down its live URL, what it does for this job, what it is not good at, and which state it
shows. If none is good enough, go back to step 2 with new sources and new queries. Never fill the gap with layouts you
draw yourself.

## 4. Build from them, and say which

Layout work starts from the chosen references (`/impeccable shape` or a prototype), with `high-craft` when it
should look high-end: it takes one reference as the lead and sets the work beside it. Show the results as mocks on one
comparison page, each saying in plain words which reference it came from and what it took, with your own pick marked.
Speak product, not process: never name this skill, its steps or any scoring.

Record the designer's answer to each mock, with the date and the reference behind it, in the project's references doc,
so the next surface starts from what was already decided. When the designer steers away, come back to step 2, not to a
new drawing.

## 5. Check the build

Once the surface is built, run `audit-reference-originality` (the `references` plugin) against the references it
drew on, and show the result beside them. Copied text, imagery, numbers or motion are fixed before the surface is
shown as done.
