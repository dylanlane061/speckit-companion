# KITCHEN.md

Spec Kitchen is this fork's skin for SpecKit Companion: the same spec-driven workflow, told as a Southern kitchen. This file is the source of truth for its wording and its look. Read it before changing any label, color, illustration or animation in the kitchen skin, and update it in the same change when a decision moves.

The designs it came from: the [Spec Kitchen UI canvas](https://claude.ai/artifact/9dEwttycG2T4DsNU9xEreN) (screens and interactive prototypes) and the [kitchen glossary](https://claude.ai/artifact/QWXqwLr6M28CWNPdKUwkvs) (every option considered, plus the clarity audit).

## The one rule

The kitchen adds flavor, never confusion. A kitchen word stays only if a developer who has never seen the app would guess its meaning from the word alone. If it fails that test, use the plain Spec Kit term.

## Wording rules

1. **One meal, in order.** The pipeline reads as one meal: Recipe card, Meal plan, Prep, Cooking, Check against the recipe, Served. Every term sits on that line.
2. **Literal over clever.** No phrase that needs cooking knowledge (mise en place, roux, farm to table), and none that implies the wrong thing (a slow cooker sounds slow).
3. **One word, one meaning.** Taste means checking. Burner and station mean nothing (both retired). Batch means tasks done together. Before adding a word, search this file for it.
4. **Fixed roles.** You are the chef. The AI assistant is the cook, and its parallel workers are line cooks. The user in a user story is the diner. There is no Grandma.
5. **Don't pun everything.** Technical documents, utility controls, errors, warnings, destructive confirms and anything that touches GitHub keep their plain names.

## How wording is shown

- **Two-line labels.** The kitchen word on top, the plain term underneath in smaller type, everywhere a step, status or section name appears.
- **Buttons name the real command.** The label is the kitchen action and the second line says what runs, such as "Plan the meal" over "Runs /plan".
- **A "What's happening" card** explains the current state in plain language on every screen that has steps.
- **A Kitchen words toggle** swaps every kitchen word back to the plain term. Screenshots for docs use plain words. Off is the classic viewer itself (`speckit.viewer.skin` set to `classic`), so plain words never need a second copy of the vocabulary. The switch sits at the foot of the rail in the kitchen, and the SpecKit: Toggle Kitchen Words command flips it from anywhere, classic included.
- **Hover tells the truth.** Every themed label's tooltip gives the plain term.

## Vocabulary

### Specs

| Kitchen | Plain term |
| --- | --- |
| Recipe box | Specs (the sidebar list) |
| Recipe card | Spec, spec.md |
| Ingredients | Requirements |
| The diner's order | User story |
| How it should taste | Acceptance scenarios |
| Not on the menu | Non-goals |
| Questions for the chef | Open questions |
| House rules | Constitution |
| Cook's handbook | Steering docs |
| Meal plan | Plan, plan.md |
| Prep list | Tasks, tasks.md |
| Batch 1, Batch 2 | Wave 1, Wave 2 |
| Phase 1: (plain name) | Task phase, plain wording |
| Cooking, Cookin' | Implement |
| Line cooks | Parallel workers |
| Check against the recipe, Check it | Converge |
| Set it and forget it | Auto |
| Resume cooking | Resume |
| Remake | Regenerate |
| Reheat | Reactivate |
| Health inspector | Doctor |
| Peek in the oven | Status |

Step buttons: Write the recipe (/specify), Plan the meal (/plan), Prep (/tasks), Start cooking (/implement), Check against the recipe (/converge).

### Footer and rail

| Kitchen | Plain term |
| --- | --- |
| Next up: (step button) | Next: (step) |
| Looks good | Approve |
| Serve it | Mark Completed |
| Put it in the freezer | Archive |
| Check again | Converge again |
| Cook N new tasks | Implement N new tasks |
| Let it simmer. Buttons come back when this step is done. | Step running, actions unlock when it settles |
| Served. Come and get it. | Run complete |
| Back on the stove: the check added N tasks. | Converge added N tasks |
| The stove (spec rail), The line (bug and idea rail) | Pipeline, Reports, Stages |
| N questions for the chef | N open questions |
| Kitchen words (Off shows plain Spec Kit terms) | The skin switch at the foot of the rail |
| What happened: Writing it up, Written up | Story |

### Statuses

| Kitchen | Plain term | Color |
| --- | --- | --- |
| On a napkin | Draft | Neutral |
| Writing the recipe | Specifying | Running |
| Recipe written | Specified | Done |
| Planning the meal | Planning | Running |
| Meal planned | Planned | Done |
| Prepping | Creating tasks | Running |
| Ready to cook | Tasks created | Done |
| Cookin' | Implementing | Running |
| Out of the oven | Implemented, not yet confirmed | Attention |
| Served | Completed | Done |
| In the freezer | Archived | Neutral |
| Your move | Next step is ready | Attention |
| Waiting | Not started | Neutral |

Sidebar groups: On the stove (Active), On the table (Completed), In the freezer (Archived).

### Review and overview

| Kitchen | Plain term |
| --- | --- |
| Margin notes | Review comments |
| Jot a note | Add comment |
| Not stirred in yet | Pending comment |
| Stirred in | Applied comment |
| Stir in N notes | Refine (N) |
| Stir in (on one note) | Refine |
| Answer them | Clarify |
| How it's going, How it turned out | Overview (running, finished) |
| Cook times | Per-phase timing |
| Snack, Supper, Holiday feast | Sizing: simple, normal, oversized |
| Kitchen boundaries | Expectations |
| Leave it be | Must stay true |
| Taste-tested | Verified: a command ran |
| Took their word for it | Reported: nothing ran |
| Gone cold | Out of date check |
| Cook's calls | Decisions |
| Every ingredient accounted for | Coverage |
| Matches the recipe | Converged, nothing missing |
| Back on the stove | Converge added tasks |

### Ideas

| Kitchen | Plain term |
| --- | --- |
| Cravings | Ideas (the sidebar list) |
| Jot one down | Assess idea (+) |
| Mulling it over | Assessing |
| Decided | Decided |
| Jot it down | Intake, intake.md |
| Ask around | Research, research.md |
| Who's hungry? | Problem (define), problem.md |
| Sketch the dish | Concept (shape), concept.md |
| Make it or skip it? | Decision, decision.md |
| Cook it | go |
| Needs more info | needs-clarification |
| Skip it | kill |
| Turn it into a recipe | Create spec from this idea |
| Keep mulling it over | Continue assessment |
| Start from the napkin | Reopen from intake |
| What's blocking | What is blocking |
| Bring it back if | Revisit trigger |
| Became a recipe, From a craving | The idea-to-spec link, both directions |

### Bugs

| Kitchen | Plain term |
| --- | --- |
| Kitchen mishaps | Bugs (the sidebar list) |
| Report one | Assess bug (+) |
| Find what burned | Assess, assessment.md |
| Fix the dish | Fix, fix.md |
| Taste it again | Test, test.md |
| What happened | Story |
| What burned, How we fixed it, How we tasted it | The Story timeline steps |
| Still burnt | To fix, or the fix did not hold |
| Needs a taste | Waiting for a test |
| Tastes right | Verified |
| Not a mishap | Closed as invalid |
| Fix it again, Assess again | Fix again, Assess again |

Proposal, not in Companion today: when an assessment says the fix is large, offer **Too big to patch? Write a recipe**. It opens Create Spec filled in from the assessment, and the spec shows **From a mishap**.

### Keep plain

Research, Data model, Contracts and Quickstart (the plan's supporting documents), More actions, Create GitHub issues, Delete, Copy path, Filter, Sort, Refresh, settings, every error and warning, and the Workflow Builder's controls.

### Retired, do not reintroduce

| Retired | Why | Use instead |
| --- | --- | --- |
| Mise en place | Not common enough | Meal plan |
| Prepping, Prepped (for the plan) | Clashed with the prep list | Planning the meal, Meal planned |
| Main course, Courses | Implies an order of service | The diner's order |
| Taste tests (for scenarios) | Taste is for checking | How it should taste |
| Final taste, Golden brown | Taste again; golden is not a verdict | Check against the recipe, Matches the recipe |
| Grandma, Ask Grandma | Unclear who she is; backwards roles | Questions for the chef, Answer them |
| Cooling on the rack | Reads as not done | Out of the oven |
| Slow cooker | Suggests slow | Set it and forget it |
| Burner (for waves), Station, Making the roux | Overloaded or jargon | Batch, Phase |
| On the side | Means served separately | Not stirred in yet |
| Don't touch Grandma's pie | A joke to decode | Leave it be |
| Farm to table | About sourcing, not tracing | Every ingredient accounted for |
| Test batches, Pantry inventory | Wrong picture | Research, Data model |
| Needs seasoning | Sounds like a small tweak | Needs more info |
| More fixin's | Reads as fixes | More actions |

## Visual direction

A vintage Southern kitchen, not a cozy cliché: jadeite milk glass, cast iron, butcher block and index-card recipe cards. Avoid cream-and-terracotta, gingham everywhere, and emoji.

### Palette

| Role | Hex |
| --- | --- |
| Wall, page ground (jadeite) | #DCEBDF |
| Tile grout lines | #EAF4EC |
| Card paper | #FFFEFA |
| Cast iron, the line of stations | #2B2926 |
| Cast iron, active station | #3A3734 |
| Ink | #2B2926 |
| Secondary ink | #4D5A50 |
| Deep green: links, toggles, lids | #2F5D3F |
| Butcher block counter, edge | #C98F5A, #9C6A3D |
| Index card rules, header rule | #D6E5F2, #E46A6A |
| Handwriting ink | #2B4F8F |
| Running (flame), glow | #F06A2B, #FFB27A |
| Done | #3F8F5A |
| Attention, your move | #F4D35E, #D9A33A |
| Burnt, error | #C0392B |
| Gas flame | #5B8DEF |

### Kitchen at night

Dark and high-contrast VS Code themes get the same kitchen after dark, keyed off the webview's `vscode-dark` or `vscode-high-contrast` body class: wall #17211B with grout #1F2C24, card paper #1E2420, cast iron #0F0E0D, ink #EEE8DE, secondary ink #B7C2B9, green #8FD1A3, handwriting #A9C4F5, margin-note paper #3A3320 with butter ink. Text on the cream primary button and the butter converge tile stays #2B2926 in both. Every pairing was checked at WCAG AA.

Green, yellow and red mean status and nothing else. Flame orange means running. Secondary ink is for metadata only, and every pairing meets WCAG AA.

### Type

- **Bricolage Grotesque** for interface text and headings.
- **Kalam** (handwriting) only for what a person wrote: idea names, margin notes, questions, napkins.
- A monospace face only for code. Tabular numbers for IDs and times.
- Sentence case everywhere. No all-caps labels.

### Layout

Every screen with steps has three parts, top to bottom:

1. **The tile wall** with the title and a status pill (kitchen word over plain term).
2. **The line**, a cast-iron strip with one station per step. Each station has an illustration, a knob and a two-line label.
3. **The butcher-block counter**, where the current step's output lands, beside the "What's happening" card and the main button.

Spec documents render as index cards: a dark top band, a red header rule and pale blue ruled lines.

### Illustrations and motion

Each step has its own picture with three states: cold (dimmed), running (animated) and done (still, with a green check). The knob turns when a step starts.

| Step | Running animation | Done |
| --- | --- | --- |
| Recipe card (Specify) | A pencil writes the card line by line | Filled card |
| Meal plan (Plan) | A cookbook's pages flip | Closed book, ribbon out |
| Prep list (Tasks) | Ingredients drop into a grocery bag | Packed bag |
| Cooking (Implement) | A pot on blue gas flames, steam and bubbles | Lidded pot |
| Check it (Converge) | A magnifying glass scans and ticks each line | Green "matches" stamp |
| Jot it down (Intake) | A light bulb glows over a napkin | Written napkin |
| Ask around (Research) | Speech bubbles pop | Answered bubble |
| Who's hungry? (Problem) | Diners rattle empty plates | Set plates |
| Sketch the dish (Concept) | Three options sketched, one circled | Circled option |
| Make it or skip it? (Decision) | A scale tips | Verdict badge: Cook it, Needs more info, Skip it |
| Find what burned (Assess) | Smoke rises, a magnifying glass looks | Burnt spot circled |
| Fix the dish (Fix) | A spatula scrapes the pan | Fresh food in the pan |
| Taste it again (Test) | A spoon dips, a tick appears | Spoon resting; red X if still burnt |

Handoffs are moments: when a step finishes, its picture lands on the line once. When an idea becomes a spec, the napkin flies across the counter, turns into a recipe card and drops into the recipe box. Serving a spec lifts the cover off the plate and rings a bell.

Motion rules:

- Animate while something is running, and once when the state changes. Nothing moves on a screen that is waiting for you, except a soft pulse on the button that is your move.
- Never animate errors, warnings or destructive confirms.
- Respect reduced motion: every animation stops and shows its final frame.
- Illustrations are decoration (`aria-hidden`); the label and the "What's happening" card carry the meaning.

## How the skin is built

The skin is one setting, `speckit.viewer.skin` (`classic` or `kitchen`, default `classic`), and every piece of it is additive: with the setting on classic, nothing renders differently. It is shaped so it could be offered upstream as a skin feature rather than carried as a fork.

| Piece | Where |
| --- | --- |
| Vocabulary and station pictures: one lookup per label, null for anything unknown so the plain label stays | `packages/viewer/src/core/kitchen.ts` |
| Palette, type, layout and every animation, scoped to `.sk-viewer[data-skin='kitchen']` | `packages/viewer/styles/themes/kitchen.css`, imported after the VS Code theme in `apps/vscode/webview/styles/spec-viewer.css` |
| Fonts: Bricolage Grotesque and Kalam as latin `.woff2` with their OFL licences, copied to `dist/styles/fonts` by `scripts/build-css.mjs` and shipped by the `.vscodeignore` `!dist/webview/**/*.woff2` rule | `packages/viewer/styles/fonts/` |
| Station pictures (cold, lit, done) | `packages/viewer/src/view/components/KitchenArt.tsx` |
| Rail stations, Overview label, rail heading | `StepTab.tsx`, `NavigationBar.tsx` in `packages/viewer/src/view/components/` |
| Status badge and questions button | `SpecHeader.tsx` |
| Margin notes: sticky-note comments in handwriting, Not stirred in yet and Stirred in, Jot a note, the Stir in N notes button | `InlineComment.tsx`, `InlineEditor.tsx`, `editor/refinements.ts` in `apps/vscode/webview/src/spec-viewer/` |
| Overview: Cook times panel, Snack/Supper/Holiday feast sizing, Kitchen boundaries, Taste-tested, Cook's calls, Every ingredient accounted for (`kitchenOverviewWord` by the plain label) | `OverviewDossier.tsx` |
| Section headings in a document (Ingredients over Requirements): a `data-kitchen` attribute set after render, drawn by CSS, so the heading text that comment anchors and the contents read stays plain | `packages/viewer/src/view/App.tsx` |
| Footer buttons and context line | `apps/vscode/webview/src/spec-viewer/components/footer/CatalogFooter.tsx` (`Button` takes a `sublabel`) |
| Kitchen words switch on the rail; the `setSkin` message; the Toggle Kitchen Words command | `NavigationBar.tsx`, `messageHandlers.ts`, `apps/vscode/src/features/spec-viewer/skinSetting.ts` (writes where the value is set now, so a workspace value is never shadowed) |
| Sidebar: Recipe box, Kitchen mishaps and Cravings as pane titles (`TreeView.title`, set only in the kitchen), kitchen group names with the plain one as the row description, Cook it / Needs more info / Skip it on decided ideas, and From a craving on a spec made from an idea. The Specs title bar has a fixed budget of six buttons (`manifest.test.ts`), so the toggle stays on the rail and in the Command Palette. VS Code draws the pane header itself, so it title-cases the names and keeps its own fonts and colours | `specExplorerProvider.ts`, `processes/processPaneProvider.ts`, `ideas/ideasPane.ts`, `extension.ts` |
| Bug and idea pages: the report badge (Cook it, Tastes right, Still burnt...), the idea name in Kalam, kitchen footer actions over their plain labels, the Story's What burned / How we fixed it / How we tasted it, and the idea page's Became a recipe, What's blocking and Bring it back if | `SpecHeader.tsx`, `footer/ReportFooter.tsx`, `report-pages/BugStoryPage.tsx`, `report-pages/IdeaDecisionPage.tsx` |
| Moments: a station that goes from lit to done lands once (its picture drops in and its check pops); a spec that becomes completed shows a cloche by the badge whose cover lifts while a bell swings. Both play only on the transition, never on a page that opens done, and the bell makes no sound | `KitchenMoments.tsx` (`useMoment`, `KitchenServed`), `StepTab.tsx`, `SpecHeader.tsx` |
| The idea-to-spec handoff: Turn it into a recipe plays the napkin flying, turning into a recipe card and dropping into the recipe box, then sends the action as the card lands (1.2s), because Create Spec opens over the idea page. Reduced motion and classic send at once; a second click while it plays does nothing | `KitchenMoments.tsx` (`KitchenHandoff`), `footer/ReportFooter.tsx` |
| The setting, passed on every render and on change | `package.json`, `specViewerProvider.ts` (`readSkin`), `html/generator.ts` (`data-skin` on `<body>`), `extension.ts` |

Stories: every component the skin touches has a `Kitchen ·` story beside its classic ones (`parameters: { skin: 'kitchen' }` stamps the root, the render seeds `navState.skin`), and `Scenes/Teamboard Run` K1 to K3 feed `docs/screenshots/generated/kitchen-*.png` through `npm run clips:capture`. `desktop-check.mjs --shots` has a `shot-kitchen` step for the real window.

Rules for changing it:

- A new kitchen word goes in `core/kitchen.ts` and in this file's vocabulary, never inline in a component.
- A component asks `navState.value?.skin === 'kitchen'` and falls back to the classic markup; classic markup and class names stay exactly as upstream has them, so merges stay small.
- Animations live only under `.kart[data-state='lit']`; a station that is waiting or done does not move.
- No prop or variable named `h` or `Fragment` in a kitchen component: Storybook's classic JSX transform injects both.

## Design references

The approved screens live in `content/design/kitchen/` as `.dc.html` design-tool files (the same format as the Workflow Builder mockups beside them). Read them for layout, markup, SVG and animation keyframes; they are references, not code to ship. Each file is plain HTML inside `<x-dc>` with a `renderVals()` script that drives its states.

| File | What it shows |
| --- | --- |
| `Kitchen.dc.html` | The bold treatment: tile wall, the line of stations with one animation per step, the butcher-block counter where each step's output lands, the "What's happening" card and the knob button. The target look for the spec viewer. |
| `Main.dc.html` | The spec viewer while the plan runs: header, vertical stove rail, recipe-card document, footer, Kitchen words toggle. |
| `Cooking.dc.html` | The task list during implement: phases, batches (waves), line cooks, the doneness gauge. |
| `Review.dc.html` | Margin notes: pending, being written, stirred in; the Stir in N notes footer. |
| `Overview.dc.html` | How it turned out: cook times, Snack/Supper/Holiday feast, boundaries, taste-tested vs took their word, cook's calls, every ingredient accounted for. |
| `Idea.dc.html` | An idea's five steps with their animations, the three verdicts, and the napkin-to-recipe-card handoff into a pre-filled Create Spec form. |
| `Bug.dc.html` | A bug's three steps, the What happened timeline, the three outcomes, and the proposed Too big to patch? Write a recipe action. |
| `Panel.dc.html` | The sidebar: Recipe box, Cravings, Kitchen mishaps, the links between them, the Kitchen words toggle. |
| `Lifecycle.dc.html` | Every status in order and the button or command that moves it on. |

## Remaining work

Items 1 to 12 below are built; "How the skin is built" says where each piece lives. Classic was checked pixel for pixel: every classic documentation image captured on this branch matches the same capture of the commit before the skin.

Still open, each a choice rather than a gap in what is listed:

- **The bold counter layout.** `Kitchen.dc.html`'s full-width line of stations above a butcher-block counter, with the "What's happening" card and the knob button, is not built; the viewer keeps `Main.dc.html`'s vertical rail, and the counter moment plays on the rail.
- **Plain words in the kitchen look.** Off is the classic viewer; there is no mode that keeps the kitchen look with plain words.
- **Became a recipe in the sidebar.** An idea row does not name the spec made from it (that needs an async scan); the idea page does.
- **Create Spec** opens in its standard look after the handoff.

Done items, for the record:

1. **Verify what exists.** `npm ci`, the three check levels from `CLAUDE.md`, then F5 with `speckit.viewer.skin` set to `kitchen` on the demo fixtures in `specs/_0N_demo-*`. Run the regenerate steps the branch skipped: `npm run canvas:build`, `npm run mod:build`, `npm run clips:capture`, and commit their output. Fix anything that does not match the design references.
2. **Fonts.** Bundle Bricolage Grotesque and Kalam (both SIL Open Font License) as `.woff2` files the webview can load under its content policy, with `@font-face` in `kitchen.css`, the `.vsix` packing rules from `CLAUDE.md`, and the licence files.
3. **Kitchen words toggle.** A quick way to flip between kitchen and plain words without opening Settings (the design puts it at the foot of the panel and the rail), writing `speckit.viewer.skin`.
4. **Overview page** in the kitchen, per `Overview.dc.html`, using the vocabulary's review-and-overview table.
5. **Review margin notes**: handwritten notes, Not stirred in yet and Stirred in states, per `Review.dc.html`.
6. **Stories.** A kitchen variant beside the existing stories for every component this skin touches, so the clip capture and the visual checks cover it.
7. **The sidebar panes**: Recipe box, Cravings and Kitchen mishaps labels, groups and icons per `Panel.dc.html`, behind the same setting, including the From a craving and Became a recipe links.
8. **Ideas and bugs pages**: verdict and outcome badges, the What happened timeline labels, per `Idea.dc.html` and `Bug.dc.html`.
9. **The counter moment**: when a step finishes, its output lands on the counter with one entrance animation, as in `Kitchen.dc.html`; the served moment (cover lifts, bell rings) on completion.
10. **The idea-to-spec handoff animation** from `Idea.dc.html`, played when Create spec from this idea runs.
11. **Dark mode**: a "kitchen at night" palette for dark VS Code themes, meeting the same contrast rules.
12. **Site docs**: one page under `apps/website/src/content/docs/` explaining the skin, per the one-owner table.
Not started:

13. **Later, separately**: the Too big to patch? Write a recipe bug-to-spec proposal is new behaviour, not a skin; build it only after the skin is done, and keep it behind its own decision.

Done means: classic renders exactly as upstream; every kitchen screen matches its design reference; `npm run test:all` passes; reduced motion stops every animation; and contrast meets WCAG AA in light and dark.
