/** @jest-environment jsdom */
import { h, render, type ComponentChild } from 'preact';
import { ExpectationsSection, IntentSection, OverviewTiming, VerifiedSection } from '../OverviewDossier';
import { navState } from '../../signals';
import type { NavState, ViewerState } from '../../types';

const base = (overrides: Partial<ViewerState>): ViewerState => ({
    status: 'completed',
    activeStep: 'implement',
    steps: {},
    pulse: null,
    highlights: [],
    activeSubstep: null,
    footer: [],
    history: [],
    stepHistory: {},
    ...overrides,
});

const timed: Partial<ViewerState> = {
    stepHistory: {
        specify: { startedAt: '2026-01-01T00:00:00Z', completedAt: '2026-01-01T00:02:04Z', durationTrusted: true },
        implement: { startedAt: '2026-01-01T00:10:00Z', completedAt: '2026-01-01T00:16:38Z', durationTrusted: true },
    } as ViewerState['stepHistory'],
};

function skin(value?: 'kitchen') {
    navState.value = (value ? { skin: value } : {}) as NavState;
}

function draw(node: ComponentChild): HTMLDivElement {
    const host = document.createElement('div');
    render(node, host);
    return host;
}

afterEach(() => { navState.value = null; });

describe('the Overview in the kitchen', () => {
    it('calls the timing Cook times and names each step by its station', () => {
        skin('kitchen');
        const host = draw(h(OverviewTiming, { state: base(timed) }));
        expect(host.querySelector('.dossier-kicker')?.textContent).toBe('Cook timesRun overview');
        const names = Array.from(host.querySelectorAll('.dossier-timing__name')).map(n => n.textContent);
        expect(names).toEqual(['Recipe cardSpecify', 'CookingImplement']);
    });

    it('shows the job size as Snack, Supper or Holiday feast with the picked one marked', () => {
        skin('kitchen');
        const host = draw(h(IntentSection, { state: base({ intent: 'x', classification: { verdict: 'normal', projectedFiles: 6, projectedTasks: 8 } as ViewerState['classification'] }) }));
        expect(host.querySelector('.kitchen-size .is-picked')?.textContent).toBe('SupperNormal');
        expect(host.querySelector('.kitchen-size p')?.textContent).toBe('Sized normal: 6 files, 8 tasks projected');
    });

    it('names the boundaries and the checks from the vocabulary', () => {
        skin('kitchen');
        const fence = draw(h(ExpectationsSection, { state: base({ context: ['constraint: keep SSO avatars'], expectations: ['Gravatar'] }) }));
        expect(Array.from(fence.querySelectorAll('.dossier-fence h3')).map(n => n.textContent))
            .toEqual(['Leave it beMust stay true', 'Not on the menuDeliberately out of scope']);
        const checks = draw(h(VerifiedSection, { state: base({ verified: [{ what: 'Suite green' }] as unknown as ViewerState['verified'] }) }));
        expect(checks.querySelector('.dossier-count')?.textContent).toBe('0 taste-tested · 1 took their word for it');
    });

    it('keeps the classic Overview word for word', () => {
        skin();
        const host = draw(h(OverviewTiming, { state: base(timed) }));
        expect(host.querySelector('.dossier-kicker')?.textContent).toBe('Run overview');
        expect(host.querySelector('.kitchen-plain')).toBeNull();
        const fence = draw(h(ExpectationsSection, { state: base({ context: ['constraint: a'] }) }));
        expect(fence.querySelector('h3')?.innerHTML).toBe('Must stay true');
    });
});
