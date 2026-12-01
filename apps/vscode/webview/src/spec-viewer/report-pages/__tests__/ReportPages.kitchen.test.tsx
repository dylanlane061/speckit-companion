/**
 * @jest-environment jsdom
 *
 * Bug and idea pages in the kitchen: the Story's steps, the footer's actions, the header badge
 * and the idea's name. Classic keeps its words.
 */

import * as fs from 'fs';
import * as path from 'path';
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { buildBugStory } from '../../../../../src/features/reports/bugStory';
import { BugStoryPage } from '../BugStoryPage';
import { ReportFooter } from '../../components/footer/ReportFooter';
import { SpecHeader } from '../../components/SpecHeader';
import { navState } from '../../signals';
import type { NavState } from '../../types';

(globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage: () => undefined };

const CART = path.resolve(__dirname, '../../../../../tests/fixtures/bug-reports/.specify/bugs/cart-total-skips-first');
const read = (name: string) => {
    const file = path.join(CART, name);
    return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined;
};

function draw(node: preact.ComponentChild): HTMLDivElement {
    const host = document.createElement('div');
    render(node, host);
    return host;
}

function nav(over: Partial<NavState>) {
    navState.value = { coreDocs: [], relatedDocs: [], currentDoc: 'story', workflowPhase: 'story', taskCompletionPercent: 0, isViewingRelatedDoc: false, activityPanelEnabled: false, ...over } as NavState;
}

afterEach(() => { navState.value = null; });

describe('report pages in the kitchen', () => {
    it("tells the bug's Story as What burned, How we fixed it and How we tasted it", () => {
        nav({ skin: 'kitchen' });
        const story = buildBugStory({ assessment: read('assessment.md'), fix: read('fix.md'), test: read('test.md') })!;
        const when = Array.from(draw(<BugStoryPage story={story} />).querySelectorAll('.rp-step__when')).map(n => n.textContent?.split(' · ')[0]);
        expect(when).toEqual(['What burned', 'How we fixed it', 'How we tasted it']);
    });

    it('names the footer actions from the vocabulary with the plain label underneath', () => {
        nav({ skin: 'kitchen', reportActions: [{ id: 'idea.createSpec', label: 'Create spec from this idea', primary: true }] } as unknown as Partial<NavState>);
        const host = draw(<ReportFooter />);
        expect(host.querySelector('.footer-context')?.textContent).toBe('Next up: Turn it into a recipe');
        expect(host.querySelector('button')?.textContent).toBe('Turn it into a recipeCreate spec from this idea');
    });

    it('gives the header badge the report kitchen word and writes an idea name by hand', () => {
        nav({ skin: 'kitchen', badgeText: 'GO', specContextName: 'Saved filters', report: { kind: 'idea', page: 'decision' } } as unknown as Partial<NavState>);
        const host = draw(<SpecHeader />);
        expect(host.querySelector('.spec-badge')?.textContent).toBe('Cook itGO');
        expect(host.querySelector('.spec-header-title')?.classList.contains('kitchen-hand')).toBe(true);
    });

    it('keeps classic report pages word for word', () => {
        nav({ reportActions: [{ id: 'bug.fix', label: 'Fix bug', primary: true }], badgeText: 'VERIFIED', specContextName: 'Cart', report: { kind: 'bug', page: 'story' } } as unknown as Partial<NavState>);
        expect(draw(<ReportFooter />).querySelector('button')?.innerHTML).toBe('Fix bug');
        const header = draw(<SpecHeader />);
        expect(header.querySelector('.spec-badge')?.innerHTML).toBe('VERIFIED');
        expect(header.querySelector('.spec-header-title')?.className).toBe('spec-header-title');
    });
});

describe('the idea-to-spec handoff', () => {
    it('plays the napkin-to-card handoff once when Turn it into a recipe runs, and still sends the action', () => {
        jest.useFakeTimers();
        const post = jest.fn();
        (globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage: post };
        nav({ skin: 'kitchen', specContextName: 'Saved filters', reportActions: [{ id: 'idea.createSpec', label: 'Create spec from this idea', primary: true }] } as unknown as Partial<NavState>);
        const host = document.createElement('div');
        act(() => { render(<ReportFooter />, host); });
        act(() => { host.querySelector('button')!.click(); });
        act(() => { host.querySelector('button')!.click(); });
        expect(host.querySelector('.kitchen-handoff')?.getAttribute('aria-hidden')).toBe('true');
        expect(host.querySelector('.kitchen-handoff__napkin')?.textContent).toBe('Saved filters');
        expect(post).not.toHaveBeenCalled();
        act(() => { jest.advanceTimersByTime(1250); });
        expect(post).toHaveBeenCalledTimes(1);
        expect(post).toHaveBeenCalledWith({ type: 'reportAction', id: 'idea.createSpec' });
        act(() => { jest.advanceTimersByTime(300); });
        expect(host.querySelector('.kitchen-handoff')).toBeNull();
        jest.useRealTimers();
    });

    it('sends at once with no handoff when reduced motion is on', () => {
        const post = jest.fn();
        (globalThis as { vscode?: { postMessage: (m: unknown) => void } }).vscode = { postMessage: post };
        window.matchMedia = ((query: string) => ({ matches: query.includes('reduce') })) as unknown as typeof window.matchMedia;
        nav({ skin: 'kitchen', reportActions: [{ id: 'idea.createSpec', label: 'Create spec from this idea', primary: true }] } as unknown as Partial<NavState>);
        const host = document.createElement('div');
        act(() => { render(<ReportFooter />, host); });
        act(() => { host.querySelector('button')!.click(); });
        expect(post).toHaveBeenCalledWith({ type: 'reportAction', id: 'idea.createSpec' });
        expect(host.querySelector('.kitchen-handoff')).toBeNull();
        delete (window as { matchMedia?: unknown }).matchMedia;
    });

    it('plays nothing in classic', () => {
        nav({ reportActions: [{ id: 'idea.createSpec', label: 'Create spec from this idea', primary: true }] } as unknown as Partial<NavState>);
        const host = document.createElement('div');
        act(() => { render(<ReportFooter />, host); });
        act(() => { host.querySelector('button')!.click(); });
        expect(host.querySelector('.kitchen-handoff')).toBeNull();
    });
});
