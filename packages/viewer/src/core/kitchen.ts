/**
 * The Spec Kitchen skin's vocabulary and station pictures. KITCHEN.md at the repo root owns
 * every word here; change the two together. Every lookup returns null for anything it does not
 * know, so a caller always falls back to the plain label it already had.
 */

export type Skin = 'classic' | 'kitchen';

export const SKINS: readonly Skin[] = ['classic', 'kitchen'];

export function normalizeSkin(value: unknown): Skin {
    return value === 'kitchen' ? 'kitchen' : 'classic';
}

/** The picture a station on the line draws for a document type. */
export type StationArt =
    | 'recipe' | 'cookbook' | 'bag' | 'pot' | 'magnifier'
    | 'napkin' | 'bubbles' | 'plates' | 'sketch' | 'scale'
    | 'smoke' | 'spatula' | 'spoon' | 'story' | 'card';

interface StationWords {
    kitchen: string;
    running: string;
    done: string;
    art: StationArt;
}

const RECIPE: StationWords = { kitchen: 'Recipe card', running: 'Writing the recipe', done: 'Recipe written', art: 'recipe' };

// A workflow-driven scan names the spec document after its step (`specify`); older paths call it `spec`.
const STATIONS: Record<string, StationWords> = {
    spec: RECIPE,
    specify: RECIPE,
    plan: { kitchen: 'Meal plan', running: 'Planning the meal', done: 'Meal planned', art: 'cookbook' },
    tasks: { kitchen: 'Prep list', running: 'Prepping', done: 'Ready to cook', art: 'bag' },
    implement: { kitchen: 'Cooking', running: "Cookin'", done: 'Out of the oven', art: 'pot' },
    done: { kitchen: 'Cooking', running: "Cookin'", done: 'Out of the oven', art: 'pot' },
    converge: { kitchen: 'Check it', running: 'Checking against the recipe', done: 'Matches the recipe', art: 'magnifier' },
    story: { kitchen: 'What happened', running: 'Writing it up', done: 'Written up', art: 'story' },
    assessment: { kitchen: 'Find what burned', running: 'Finding what burned', done: 'Found it', art: 'smoke' },
    fix: { kitchen: 'Fix the dish', running: 'Fixing the dish', done: 'Fixed', art: 'spatula' },
    test: { kitchen: 'Taste it again', running: 'Tasting it again', done: 'Tasted', art: 'spoon' },
    intake: { kitchen: 'Jot it down', running: 'Jotting it down', done: 'Jotted down', art: 'napkin' },
    research: { kitchen: 'Ask around', running: 'Asking around', done: 'Asked around', art: 'bubbles' },
    problem: { kitchen: "Who's hungry?", running: "Finding who's hungry", done: 'Problem defined', art: 'plates' },
    concept: { kitchen: 'Sketch the dish', running: 'Sketching the dish', done: 'Dish sketched', art: 'sketch' },
    decision: { kitchen: 'Make it or skip it?', running: 'Deciding', done: 'Decided', art: 'scale' },
};

/** The kitchen name for a document on the rail, or null for a type the kitchen has no word for. */
export function kitchenStepLabel(docType: string): string | null {
    return STATIONS[docType]?.kitchen ?? null;
}

/** The picture a station draws; an unknown document type gets a plain card. */
export function stationArt(docType: string): StationArt {
    return STATIONS[docType]?.art ?? 'card';
}

export type StationState = 'current' | 'done' | 'in-flight' | 'locked' | null;

/** The short line under a station's name: what it is doing, or what it finished. */
export function stationStateText(docType: string, state: StationState): string | null {
    const words = STATIONS[docType];
    if (state === 'locked') return 'Waiting';
    if (!words) return null;
    if (state === 'in-flight') return words.running;
    if (state === 'done') return words.done;
    return null;
}

const STATUS_WORDS: Record<string, string> = {
    draft: 'On a napkin',
    specifying: 'Writing the recipe',
    specified: 'Recipe written',
    planning: 'Planning the meal',
    planned: 'Meal planned',
    tasking: 'Prepping',
    'ready-to-implement': 'Ready to cook',
    implementing: "Cookin'",
    implemented: 'Out of the oven',
    completed: 'Served',
    archived: 'In the freezer',
    active: 'On the stove',
    'tasks-done': 'Ready to cook',
};

/** The kitchen word for a lifecycle status, or null. */
export function kitchenStatusLabel(status: string | null | undefined): string | null {
    return status ? STATUS_WORDS[status] ?? null : null;
}

const NEXT_STEP_WORDS: Record<string, string> = {
    specification: 'Write the recipe',
    specify: 'Write the recipe',
    plan: 'Plan the meal',
    tasks: 'Prep',
    implement: 'Start cooking',
    complete: 'Serve it',
    approve: 'Looks good',
};

function countIn(label: string): number | null {
    const match = /(\d+)/.exec(label);
    return match ? Number(match[1]) : null;
}

/** The kitchen label for a footer action, by its catalogue id and the label the host gave it. */
export function kitchenFooterLabel(id: string, label: string): string | null {
    switch (id) {
        case 'approve':
        case 'start':
            return NEXT_STEP_WORDS[label.trim().toLowerCase()] ?? null;
        case 'complete':
            return 'Serve it';
        case 'reactivate':
            return 'Reheat';
        case 'archive':
            return 'Put it in the freezer';
        case 'regenerate':
            return 'Remake';
        case 'converge':
            return /again/i.test(label) ? 'Check again' : 'Check against the recipe';
        case 'refine': {
            const n = countIn(label);
            return n === null ? 'Stir in notes' : kitchenStirLabel(n);
        }
        case 'implement-gaps': {
            const n = countIn(label);
            return n === null ? null : `Cook ${n} new task${n === 1 ? '' : 's'}`;
        }
        default:
            return null;
    }
}

/** The footer's one-line context, retold in the kitchen; null keeps the plain sentence. */
export function kitchenFooterContext(context: string, forwardKitchenLabel?: string | null): string | null {
    if (!context) return null;
    if (/^Step running/i.test(context)) return 'Let it simmer. Buttons come back when this step is done.';
    if (context === 'Run complete') return 'Served. Come and get it.';
    if (/^Archived/i.test(context)) return 'In the freezer, read-only.';
    const added = /^Converge added (\d+)/.exec(context);
    if (added) {
        const n = Number(added[1]);
        return `Back on the stove: the check added ${n} task${n === 1 ? '' : 's'}.`;
    }
    if (/^Next: /.test(context) && forwardKitchenLabel) return `Next up: ${forwardKitchenLabel}`;
    return null;
}

const RAIL_WORDS: Record<string, string> = { spec: 'The stove', bug: 'The line', idea: 'The line' };

/** The heading above the rail's stations. */
export function kitchenRailLabel(kind: string): string | null {
    return RAIL_WORDS[kind] ?? null;
}

/** The Overview's kitchen name: "How it's going" until the spec is finished. */
export function kitchenOverviewLabel(status: string | null | undefined): string {
    return status === 'implemented' || status === 'completed' || status === 'archived'
        ? 'How it turned out'
        : "How it's going";
}

/** The open-questions button in the kitchen. */
export function kitchenQuestionsLabel(count: number): string {
    return count === 1 ? '1 question for the chef' : `${count} questions for the chef`;
}

const SECTION_WORDS: Array<[RegExp, string]> = [
    [/^(functional\s+)?requirements\b/i, 'Ingredients'],
    [/^user\s+(stor(y|ies)|scenarios)\b/i, "The diner's order"],
    [/^acceptance\s+(scenarios|criteria)\b/i, 'How it should taste'],
    [/^(non-goals|out\s+of\s+scope)\b/i, 'Not on the menu'],
    [/^open\s+questions\b/i, 'Questions for the chef'],
];

/** The kitchen word for a document section heading, or null to leave the heading plain. */
export function kitchenSectionLabel(heading: string): string | null {
    const text = heading.replace(/^[\d.\s]+/, '').trim();
    return SECTION_WORDS.find(([pattern]) => pattern.test(text))?.[1] ?? null;
}

/** The switch at the foot of the rail that swaps kitchen words for the plain viewer. */
export const KITCHEN_WORDS_TOGGLE = { label: 'Kitchen words', hint: 'Off shows plain Spec Kit terms' } as const;

const OVERVIEW_WORDS: Record<string, string> = {
    'Run overview': 'Cook times',
    Expectations: 'Kitchen boundaries',
    'Must stay true': 'Leave it be',
    'Deliberately out of scope': 'Not on the menu',
    Verified: 'Taste-tested',
    Decisions: "Cook's calls",
    Coverage: 'Every ingredient accounted for',
    Requirement: 'Ingredient',
    Delivery: 'Prep list',
    'OUT OF DATE': 'Gone cold',
    "Reported — the run's own account": 'Took their word for it',
};

/** The kitchen name for an Overview heading or label, by its plain wording; null keeps the plain one. */
export function kitchenOverviewWord(plain: string): string | null {
    return OVERVIEW_WORDS[plain] ?? null;
}

/** The three job sizes, smallest first, as the kitchen names them. */
export const KITCHEN_SIZES: ReadonlyArray<{ verdict: 'simple' | 'normal' | 'oversized'; kitchen: string; plain: string }> = [
    { verdict: 'simple', kitchen: 'Snack', plain: 'Simple' },
    { verdict: 'normal', kitchen: 'Supper', plain: 'Normal' },
    { verdict: 'oversized', kitchen: 'Holiday feast', plain: 'Oversized' },
];

/** The converge result in the cook times: clean matches the recipe, gaps put it back on the stove. */
export function kitchenConvergeWord(tone: 'gaps' | 'clean'): string {
    return tone === 'clean' ? 'Matches the recipe' : 'Back on the stove';
}

/** Margin notes: a review comment's states and the words around writing one. */
export const KITCHEN_NOTES = {
    pending: 'Not stirred in yet',
    applied: 'Stirred in',
    stirOne: 'Stir in',
    jot: 'Jot a note',
} as const;

/** The footer's refine button: Stir in N notes. */
export function kitchenStirLabel(count: number): string {
    return `Stir in ${count} note${count === 1 ? '' : 's'}`;
}

/** The sidebar panes' kitchen names, by their plain view title. */
export const KITCHEN_PANES: Readonly<Record<'Specs' | 'Bugs' | 'Ideas', string>> = {
    Specs: 'Recipe box',
    Bugs: 'Kitchen mishaps',
    Ideas: 'Cravings',
};

const GROUP_WORDS: Record<string, string> = {
    active: 'On the stove',
    completed: 'On the table',
    archived: 'In the freezer',
    'to-fix': 'Still burnt',
    'to-test': 'Needs a taste',
    verified: 'Tastes right',
    closed: 'Not a mishap',
    assessing: 'Mulling it over',
    decided: 'Decided',
};

/** The kitchen name for a sidebar group by its id (active, to-fix, assessing...), or null. */
export function kitchenGroupLabel(id: string): string | null {
    return GROUP_WORDS[id] ?? null;
}

const VERDICT_WORDS: Record<string, string> = {
    go: 'Cook it',
    'needs-clarification': 'Needs more info',
    kill: 'Skip it',
};

/** An idea's decision in the kitchen: Cook it, Needs more info or Skip it. */
export function kitchenVerdictLabel(verdict: string | null | undefined): string | null {
    return verdict ? VERDICT_WORDS[verdict] ?? null : null;
}

/** The two ends of the idea-to-spec link. */
export const KITCHEN_LINKS = { fromIdea: 'From a craving', toSpec: 'Became a recipe' } as const;

const REPORT_BADGE_WORDS: Record<string, string> = {
    go: 'Cook it',
    'needs-clarification': 'Needs more info',
    kill: 'Skip it',
    verified: 'Tastes right',
    failed: 'Still burnt',
    partial: 'Still burnt',
    'to fix': 'Still burnt',
    valid: 'Still burnt',
    applied: 'Needs a taste',
    invalid: 'Not a mishap',
};

/** A bug or idea page's header badge in the kitchen, by the plain badge text; null keeps it plain. */
export function kitchenReportBadge(badge: string | null | undefined): string | null {
    return badge ? REPORT_BADGE_WORDS[badge.trim().toLowerCase()] ?? null : null;
}

const REPORT_ACTION_WORDS: Record<string, string> = {
    'Create spec from this idea': 'Turn it into a recipe',
    'Continue assessment': 'Keep mulling it over',
    'Reopen from intake': 'Start from the napkin',
    Research: 'Ask around',
    'Define the problem': "Who's hungry?",
    'Shape a concept': 'Sketch the dish',
    Decide: 'Make it or skip it?',
    'Fix bug': 'Fix the dish',
    'Fix again': 'Fix it again',
    'Test fix': 'Taste it again',
    'Test again': 'Taste it again',
};

/** A bug or idea footer action in the kitchen, by its plain label; null keeps the plain one. */
export function kitchenReportAction(label: string): string | null {
    return REPORT_ACTION_WORDS[label] ?? null;
}

const STORY_STAGE_WORDS: Record<string, string> = {
    Assess: 'What burned',
    Fix: 'How we fixed it',
    Test: 'How we tasted it',
};

/** The bug Story's step names in the kitchen. */
export function kitchenStoryStage(stage: string): string | null {
    return STORY_STAGE_WORDS[stage] ?? null;
}

const IDEA_HEADING_WORDS: Record<string, string> = {
    'Specs made from this idea': KITCHEN_LINKS.toSpec,
    'What is blocking': "What's blocking",
    'Revisit trigger': 'Bring it back if',
};

/** An idea page's section heading in the kitchen. */
export function kitchenIdeaHeading(plain: string): string | null {
    return IDEA_HEADING_WORDS[plain] ?? null;
}
