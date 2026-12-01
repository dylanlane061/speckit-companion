/**
 * @jest-environment jsdom
 *
 * The kitchen's moments play once as a state changes: a lit station lands as it finishes, and a
 * spec that becomes completed lifts its cover. Neither plays on a page that opens already done.
 */

import { render } from 'preact';
import { act } from 'preact/test-utils';
import { StepTab } from '../StepTab';
import { SpecHeader } from '../SpecHeader';
import { navState, viewerState } from '../../signals';
import type { NavState, SpecDocument, ViewerState } from '../../types';

(globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage: () => undefined };

const plan: SpecDocument = { type: 'plan', label: 'Plan', fileName: 'plan.md', filePath: '/x/plan.md', exists: true, isCore: true, category: 'core' };

function vs(status: string, extra: Partial<ViewerState> = {}): ViewerState {
    return { status, activeStep: 'plan', steps: {}, pulse: null, highlights: [], activeSubstep: null, footer: [], history: [], stepHistory: {}, ...extra } as ViewerState;
}

function tab(history: Record<string, { startedAt?: string; completedAt?: string | null }>) {
    return <StepTab doc={plan} index={1} currentDoc="spec" taskCompletionPercent={0} isViewingRelatedDoc={false} parentPhaseForRelated="spec" activeStep={history.plan?.completedAt ? null : 'plan'} currentStep="plan" stepHistory={history} onClick={() => undefined} />;
}

beforeEach(() => {
    jest.useFakeTimers();
    navState.value = { skin: 'kitchen', coreDocs: [], relatedDocs: [], currentDoc: 'spec', workflowPhase: 'plan', taskCompletionPercent: 0, isViewingRelatedDoc: false, activityPanelEnabled: false, specContextName: 'Photo' } as NavState;
});

afterEach(() => {
    jest.useRealTimers();
    navState.value = null;
    viewerState.value = null;
    document.body.innerHTML = '';
});

describe('kitchen moments', () => {
    it('lands a station once as it goes from lit to done, then settles', () => {
        const host = document.createElement('div');
        document.body.appendChild(host);
        viewerState.value = vs('planning');
        act(() => { render(tab({ plan: { startedAt: '2026-01-01T00:00:00Z' } }), host); });
        expect(host.querySelector('.kart')?.getAttribute('data-state')).toBe('lit');
        expect(host.querySelector('.kart[data-landed]')).toBeNull();

        viewerState.value = vs('planned', { highlights: ['plan'] });
        act(() => { render(tab({ plan: { startedAt: '2026-01-01T00:00:00Z', completedAt: '2026-01-01T00:01:00Z' } }), host); });
        expect(host.querySelector('.kart')?.getAttribute('data-landed')).toBe('true');

        act(() => { jest.advanceTimersByTime(1300); });
        expect(host.querySelector('.kart[data-landed]')).toBeNull();
    });

    it('leaves a station that opens already done still', () => {
        const host = document.createElement('div');
        viewerState.value = vs('planned', { highlights: ['plan'] });
        act(() => { render(tab({ plan: { startedAt: '2026-01-01T00:00:00Z', completedAt: '2026-01-01T00:01:00Z' } }), host); });
        expect(host.querySelector('.kart')?.getAttribute('data-state')).toBe('done');
        expect(host.querySelector('.kart[data-landed]')).toBeNull();
    });

    it('lifts the cover when the spec is served, and not when it opens served', () => {
        const host = document.createElement('div');
        viewerState.value = vs('completed');
        act(() => { render(<SpecHeader />, host); });
        expect(host.querySelector('.kitchen-served')).toBeNull();

        const live = document.createElement('div');
        viewerState.value = vs('implemented');
        act(() => { render(<SpecHeader />, live); });
        act(() => { viewerState.value = vs('completed'); });
        expect(live.querySelector('.kitchen-served')?.getAttribute('aria-hidden')).toBe('true');
        act(() => { jest.advanceTimersByTime(2700); });
        expect(live.querySelector('.kitchen-served')).toBeNull();
    });

    it('never plays in classic', () => {
        navState.value = { ...navState.value!, skin: undefined };
        const live = document.createElement('div');
        viewerState.value = vs('implemented');
        act(() => { render(<SpecHeader />, live); });
        act(() => { viewerState.value = vs('completed'); });
        expect(live.querySelector('.kitchen-served')).toBeNull();
    });
});
