/**
 * @jest-environment jsdom
 *
 * The Spec Kitchen skin on the rail: a station picture, the kitchen name over the plain
 * label, and a state line, without changing what the tab does. Classic stays untouched.
 */

import { render } from 'preact';
import { StepTab, type StepTabProps } from '../StepTab';
import { navState, viewerState } from '../../signals';
import type { NavState, SpecDocument } from '../../types';

(globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = {
    postMessage: () => undefined,
};

function doc(type: string, exists: boolean, label?: string): SpecDocument {
    return {
        type,
        label: label ?? type,
        fileName: `${type}.md`,
        filePath: `/x/${type}.md`,
        exists,
        isCore: true,
        category: 'core',
    };
}

function baseProps(over: Partial<StepTabProps> = {}): StepTabProps {
    return {
        doc: doc('plan', true, 'Plan'),
        index: 1,
        currentDoc: 'spec',
        taskCompletionPercent: 0,
        isViewingRelatedDoc: false,
        parentPhaseForRelated: 'spec',
        activeStep: null,
        currentStep: 'tasks',
        stepHistory: {},
        onClick: () => undefined,
        ...over,
    };
}

function renderTab(props: StepTabProps): HTMLDivElement {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<StepTab {...props} />, container);
    return container;
}

function cleanup(container: HTMLDivElement): void {
    render(null, container);
    container.remove();
}

function setSkin(skin?: 'classic' | 'kitchen'): void {
    navState.value = (skin ? { skin } : {}) as unknown as NavState;
}

describe('StepTab — kitchen skin', () => {
    afterEach(() => {
        navState.value = null;
        viewerState.value = null;
    });

    it('leaves the classic tab as it was when no skin is set', () => {
        setSkin();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        viewerState.value = { highlights: ['specify', 'plan'], activeSubstep: null } as any;
        const c = renderTab(baseProps());
        try {
            expect(c.querySelector('.kart')).toBeNull();
            expect(c.querySelector('.step-label')?.textContent).toBe('Plan');
            expect(c.querySelector('.step-status')?.textContent).toBe('✓');
            expect(c.querySelector('button')!.className).not.toContain('kitchen-station');
        } finally {
            cleanup(c);
        }
    });

    it('shows the kitchen name over the plain label, with the finished picture', () => {
        setSkin('kitchen');
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        viewerState.value = { highlights: ['specify', 'plan'], activeSubstep: null } as any;
        const c = renderTab(baseProps());
        try {
            const button = c.querySelector('button')!;
            expect(button.className).toContain('kitchen-station');
            expect(button.className).toContain('done');
            expect(c.querySelector('.step-label')?.textContent).toBe('Meal plan');
            expect(c.querySelector('.kitchen-plain')?.textContent).toBe('Plan');
            expect(c.querySelector('.kitchen-station__state')?.textContent).toBe('Meal planned');
            const art = c.querySelector('.kart')!;
            expect(art.getAttribute('data-art')).toBe('cookbook');
            expect(art.getAttribute('data-state')).toBe('done');
            expect(art.getAttribute('aria-hidden')).toBe('true');
        } finally {
            cleanup(c);
        }
    });

    it('lights the station while its step runs', () => {
        setSkin('kitchen');
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        viewerState.value = { highlights: ['specify'], activeSubstep: null } as any;
        const c = renderTab(baseProps({
            doc: doc('plan', false, 'Plan'),
            activeStep: 'plan',
            currentStep: 'plan',
            stepHistory: { plan: { startedAt: '2026-05-20T20:05:00Z', completedAt: null } },
        }));
        try {
            expect(c.querySelector('button')!.className).toContain('in-flight');
            expect(c.querySelector('.kart')!.getAttribute('data-state')).toBe('lit');
            expect(c.querySelector('.kitchen-station__state')?.textContent).toBe('Planning the meal');
        } finally {
            cleanup(c);
        }
    });

    it('keeps the plain label and a plain card for a step the kitchen has no word for', () => {
        setSkin('kitchen');
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        viewerState.value = { highlights: [], activeSubstep: null } as any;
        const c = renderTab(baseProps({ doc: doc('security-review', true, 'Security Review') }));
        try {
            expect(c.querySelector('.step-label')?.textContent).toBe('Security Review');
            expect(c.querySelector('.kitchen-plain')).toBeNull();
            expect(c.querySelector('.kart')!.getAttribute('data-art')).toBe('card');
        } finally {
            cleanup(c);
        }
    });
});
