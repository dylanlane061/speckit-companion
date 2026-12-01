/**
 * @jest-environment jsdom
 *
 * The Spec Kitchen rail: the stove heading, the Kitchen words switch at its foot, and a
 * classic rail that carries none of it.
 */

import { render } from 'preact';
import { NavigationBar } from '../NavigationBar';
import { navState, viewerState, viewerMode } from '../../signals';
import type { NavState, SpecDocument } from '../../types';

const postMessage = jest.fn();
(globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage };

function doc(type: string, label: string): SpecDocument {
    return { type, label, fileName: `${type}.md`, filePath: `/x/${type}.md`, exists: true, isCore: true, category: 'core' };
}

function nav(over: Partial<NavState> = {}): NavState {
    return {
        coreDocs: [doc('specify', 'Specification'), doc('plan', 'Plan'), doc('tasks', 'Tasks')],
        relatedDocs: [],
        currentDoc: 'specify',
        workflowPhase: 'tasks',
        taskCompletionPercent: 0,
        isViewingRelatedDoc: false,
        activityPanelEnabled: false,
        ...over,
    };
}

function renderBar(ns: NavState): HTMLDivElement {
    const container = document.createElement('div');
    document.body.appendChild(container);
    navState.value = ns;
    render(<NavigationBar />, container);
    return container;
}

afterEach(() => {
    document.body.innerHTML = '';
    navState.value = null;
    viewerState.value = null;
    viewerMode.value = null;
    postMessage.mockClear();
});

describe('NavigationBar in the kitchen', () => {
    it('names the spec station by its step name and heads the rail as the stove', () => {
        const c = renderBar(nav({ skin: 'kitchen' }));
        expect(c.querySelector('.rail-label')?.textContent).toBe('The stove');
        expect(c.querySelector('[data-phase="specify"] .step-label')?.textContent).toBe('Recipe card');
    });

    it('puts a Kitchen words switch at the foot of the rail that turns the kitchen off', () => {
        const c = renderBar(nav({ skin: 'kitchen' }));
        const toggle = c.querySelector<HTMLButtonElement>('.kitchen-words [role="switch"]');
        expect(toggle?.getAttribute('aria-checked')).toBe('true');
        expect(c.querySelector('.kitchen-words__label')?.textContent).toBe('Kitchen words');
        toggle!.click();
        expect(postMessage).toHaveBeenCalledWith({ type: 'setSkin', skin: 'classic' });
    });

    it('leaves the classic rail without the switch or kitchen words', () => {
        const c = renderBar(nav());
        expect(c.querySelector('.kitchen-words')).toBeNull();
        expect(c.querySelector('.kitchen-station')).toBeNull();
        expect(c.querySelector('.rail-label')?.textContent).toBe('Pipeline');
    });
});
