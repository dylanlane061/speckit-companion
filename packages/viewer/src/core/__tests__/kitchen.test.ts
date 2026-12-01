import {
    kitchenFooterContext,
    kitchenFooterLabel,
    kitchenOverviewLabel,
    kitchenQuestionsLabel,
    kitchenRailLabel,
    kitchenStatusLabel,
    kitchenSectionLabel,
    kitchenStepLabel,
    normalizeSkin,
    stationArt,
    stationStateText,
} from '../kitchen';
import { STATUSES } from '../../contract/specContext';

describe('kitchen skin', () => {
    describe('normalizeSkin', () => {
        it('accepts kitchen and falls back to classic for anything else', () => {
            expect(normalizeSkin('kitchen')).toBe('kitchen');
            expect(normalizeSkin('classic')).toBe('classic');
            expect(normalizeSkin(undefined)).toBe('classic');
            expect(normalizeSkin('Kitchen')).toBe('classic');
        });
    });

    describe('stations', () => {
        it('names the pipeline as one meal, in order', () => {
            expect(['spec', 'plan', 'tasks', 'implement', 'converge'].map(kitchenStepLabel))
                .toEqual(['Recipe card', 'Meal plan', 'Prep list', 'Cooking', 'Check it']);
        });

        it('knows the spec document by its step name too', () => {
            expect(kitchenStepLabel('specify')).toBe('Recipe card');
            expect(stationArt('specify')).toBe('recipe');
            expect(stationStateText('specify', 'done')).toBe('Recipe written');
        });

        it('gives every step its own picture', () => {
            const types = ['spec', 'plan', 'tasks', 'implement', 'converge', 'assessment', 'fix', 'test',
                'intake', 'research', 'problem', 'concept', 'decision'];
            const arts = types.map(stationArt);
            expect(new Set(arts).size).toBe(arts.length);
        });

        it('falls back for a custom step it has no word for', () => {
            expect(kitchenStepLabel('security-review')).toBeNull();
            expect(stationArt('security-review')).toBe('card');
            expect(stationStateText('security-review', 'done')).toBeNull();
        });

        it('says what a station is doing or finished', () => {
            expect(stationStateText('plan', 'in-flight')).toBe('Planning the meal');
            expect(stationStateText('plan', 'done')).toBe('Meal planned');
            expect(stationStateText('plan', 'locked')).toBe('Waiting');
            expect(stationStateText('plan', 'current')).toBeNull();
        });
    });

    describe('statuses', () => {
        it('has a kitchen word for every lifecycle status', () => {
            for (const status of STATUSES) expect(kitchenStatusLabel(status)).not.toBeNull();
        });

        it('keeps one word, one meaning across statuses', () => {
            const words = STATUSES.map(kitchenStatusLabel);
            expect(new Set(words).size).toBe(words.length);
        });

        it('reads the in-between status as done but not confirmed', () => {
            expect(kitchenStatusLabel('implemented')).toBe('Out of the oven');
            expect(kitchenStatusLabel('completed')).toBe('Served');
            expect(kitchenStatusLabel(null)).toBeNull();
        });
    });

    describe('footer', () => {
        it('names the next step by the label the host gave it', () => {
            expect(kitchenFooterLabel('approve', 'Plan')).toBe('Plan the meal');
            expect(kitchenFooterLabel('start', 'Tasks')).toBe('Prep');
            expect(kitchenFooterLabel('approve', 'Implement')).toBe('Start cooking');
            expect(kitchenFooterLabel('approve', 'Security Review')).toBeNull();
        });

        it('counts notes and new tasks', () => {
            expect(kitchenFooterLabel('refine', 'Refine (1)')).toBe('Stir in 1 note');
            expect(kitchenFooterLabel('refine', 'Refine (3)')).toBe('Stir in 3 notes');
            expect(kitchenFooterLabel('implement-gaps', 'Implement 2 new tasks')).toBe('Cook 2 new tasks');
        });

        it('keeps utility actions plain', () => {
            expect(kitchenFooterLabel('open-tasks', 'Open tasks')).toBeNull();
            expect(kitchenFooterLabel('delete', 'Delete')).toBeNull();
        });

        it('retells the context line', () => {
            expect(kitchenFooterContext('Next: Plan', 'Plan the meal')).toBe('Next up: Plan the meal');
            expect(kitchenFooterContext('Next: Security Review', null)).toBeNull();
            expect(kitchenFooterContext('Converge added 1 task')).toBe('Back on the stove: the check added 1 task.');
            expect(kitchenFooterContext('Run complete')).toBe('Served. Come and get it.');
        });
    });

    describe('labels around the rail', () => {
        it('switches the overview name when the spec is finished', () => {
            expect(kitchenOverviewLabel('planning')).toBe("How it's going");
            expect(kitchenOverviewLabel('completed')).toBe('How it turned out');
        });

        it('names the rail and the questions button', () => {
            expect(kitchenRailLabel('spec')).toBe('The stove');
            expect(kitchenRailLabel('other')).toBeNull();
            expect(kitchenQuestionsLabel(2)).toBe('2 questions for the chef');
        });
    });

    it('never uses a retired word', () => {
        const retired = /mise en place|grandma|slow cooker|golden brown|final taste|cooling on the rack|on the side|farm to table|fixin'/i;
        const all = [
            ...['spec', 'plan', 'tasks', 'implement', 'converge', 'story', 'assessment', 'fix', 'test',
                'intake', 'research', 'problem', 'concept', 'decision'].flatMap((t) => [
                kitchenStepLabel(t), stationStateText(t, 'in-flight'), stationStateText(t, 'done'),
            ]),
            ...STATUSES.map(kitchenStatusLabel),
        ];
        for (const word of all) expect(retired.test(word ?? '')).toBe(false);
    });

    describe('section headings', () => {
        it('names the spec sections from the vocabulary', () => {
            expect(kitchenSectionLabel('Functional Requirements')).toBe('Ingredients');
            expect(kitchenSectionLabel('User Story 1 - Pick a photo (Priority: P1)')).toBe("The diner's order");
            expect(kitchenSectionLabel('Acceptance Scenarios')).toBe('How it should taste');
            expect(kitchenSectionLabel('Out of Scope')).toBe('Not on the menu');
            expect(kitchenSectionLabel('Open Questions')).toBe('Questions for the chef');
        });

        it('leaves every other heading plain', () => {
            expect(kitchenSectionLabel('Summary')).toBeNull();
            expect(kitchenSectionLabel('Research')).toBeNull();
        });
    });
});
