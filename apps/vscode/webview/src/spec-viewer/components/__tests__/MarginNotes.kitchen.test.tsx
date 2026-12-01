/**
 * @jest-environment jsdom
 *
 * Margin notes in the kitchen: a note says Not stirred in yet or Stirred in over its plain state,
 * the composer is Jot a note, and the footer's review button is Stir in N notes. Classic keeps its words.
 */

import { h, render, type ComponentChild } from 'preact';
import { InlineComment } from '../InlineComment';
import { InlineEditor } from '../InlineEditor';
import { navState, pendingRefinements } from '../../signals';
import { updateRefineButton } from '../../editor/refinements';
import type { NavState, Refinement } from '../../types';

(globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage: () => undefined };

function note(status: Refinement['status']): Refinement {
    return { id: 'r1', lineNum: 3, lineContent: 'FR-001', comment: 'HEIC too', lineType: 'paragraph', status };
}

function mount(node: ComponentChild): HTMLDivElement {
    const host = document.createElement('div');
    document.body.appendChild(host);
    render(node, host);
    return host;
}

function skin(value?: 'kitchen') {
    navState.value = (value ? { skin: value } : {}) as NavState;
}

afterEach(() => {
    document.body.innerHTML = '';
    navState.value = null;
    pendingRefinements.value = [];
});

describe('margin notes in the kitchen', () => {
    it('marks a pending note Not stirred in yet and an applied one Stirred in, plain term underneath', () => {
        skin('kitchen');
        const pending = mount(h(InlineComment, { refinement: note('pending'), mode: 'line', onDelete: () => undefined }));
        expect(pending.querySelector('.comment-state')?.textContent).toBe('Not stirred in yetPending');
        const applied = mount(h(InlineComment, { refinement: note('applied'), mode: 'line', onDelete: () => undefined }));
        expect(applied.querySelector('.comment-state')?.textContent).toBe('Stirred inApplied');
    });

    it('calls the composer Jot a note', () => {
        skin('kitchen');
        const host = mount(h(InlineEditor, { mode: 'line', lineNum: 4, lineType: 'paragraph', onSubmit: () => undefined, onCancel: () => undefined, onContextAction: () => undefined }));
        expect(host.querySelector('.editor-header-target')?.textContent).toBe('Jot a note on line 4');
        expect(host.querySelector('.editor-add')?.textContent).toBe('Jot a note');
    });

    it('names the footer button Stir in N notes over Refine (N)', () => {
        skin('kitchen');
        document.body.innerHTML = '<div class="actions-right"></div>';
        pendingRefinements.value = [note('pending'), { ...note('pending'), id: 'r2' }];
        updateRefineButton();
        const btn = document.getElementById('refine-submit-btn')!;
        expect(btn.firstChild?.textContent).toBe('Stir in 2 notes');
        expect(btn.querySelector('.kitchen-plain')?.textContent).toBe('Refine (2)');
    });

    it('keeps the classic words', () => {
        skin();
        const pending = mount(h(InlineComment, { refinement: note('pending'), mode: 'line', onDelete: () => undefined }));
        expect(pending.querySelector('.comment-state')?.innerHTML).toBe('Pending');
        document.body.insertAdjacentHTML('beforeend', '<div class="actions-right"></div>');
        pendingRefinements.value = [note('pending')];
        updateRefineButton();
        expect(document.getElementById('refine-submit-btn')?.innerHTML).toBe('✨ Refine (1)');
    });
});
