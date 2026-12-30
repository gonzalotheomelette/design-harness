---
name: find-references
description: Gather real references for a new surface before any layout exists, and show them to the designer one at a time for a yes or no. Use before shaping or building any new page, screen, flow, section or component, inside an established look or not, and whenever the designer asks for references, inspiration or examples. Also use when the designer turns references down as weak or asks to look further.
---

# Find references

Layouts come from references the designer said yes to, never from the model's own idea of the category. This skill
is that step. It ends when the designer has said yes to enough references to build from, and its last act, once the
surface is built, is checking the build against them.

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
| Motion | Live sites, watched in the browser. A still from a gallery cannot show motion |
| The product's own category | The best-regarded live products in the category, opened directly |

The four galleries are Godly (renamed Recent, at recent.design; its Interface filter shows product UI), Land-book,
Siteinspire and Awwwards.

Rules for searching:

- **For product UI, a gallery answers how it could look, never how it should work.** The galleries show mostly
  marketing sites. Take structure, density and states from shipped products, and craft from the galleries, inside the
  product's own look. Always look for an empty state, a sign-in, a dashboard or an end page, even inside a daily
  tool; for any other surface used many times a day they are optional. When you show one, say which part of it you would use.
- **Ask before every Mobbin search.** Say what you want to search for and wait for a yes.
- **Search wide before showing anything.** Use at least two sources and several queries that describe the job, not
  the look ("one call becomes several documents", not "clean SaaS hero"). A shortlist drawn from one query is the
  "superficial search" this step exists to avoid.
- **Keep only references that do the job.** Each one must answer the job from step 1, and you must be able to say in
  one line what it does for that job. Drop anything that only sells a mood. A gallery find for product UI is kept for
  its craft instead: name the exact part you would use and the state or moment it serves, or drop it.
- **No source whose terms forbid commercial use** (the Awwwards MCP server, for one). Client work is commercial.
- One browser job at a time; close what you opened.

## 3. Show them one at a time

Show each reference on its own, as a live URL, with:

- what it does for this job, in one line;
- what it is not good at, in one line;
- which state it shows.

Ask for a yes or a no and wait. Speak product, not process: never name this skill, its steps or any scoring.
Record every answer, with the date, in the project's references doc, so the next surface starts from what was
already decided.

If the designer calls the set weak, go back to step 2 with new sources and new queries. Never fill the gap with
layouts you draw yourself.

## 4. Hand over the yeses

Layout work starts from the yeses (`/impeccable shape` or a prototype), and every layout says which reference it
came from. When the designer steers away from a layout, come back here, not to a new drawing.

## 5. Check the build

Once the surface is built, run `audit-reference-originality` (the `references` plugin) against the yeses it drew on,
and show the result beside the references. Copied text, imagery, numbers or motion are fixed before the surface is
shown as done.
