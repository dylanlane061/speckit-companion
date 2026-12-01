import * as path from 'path';
import * as vscode from 'vscode';
import { ProcessPaneProvider } from '../processPaneProvider';
import { bugsPaneConfig } from '../../bugs/bugsPane';
import { ideasPaneConfig } from '../../ideas/ideasPane';

const BUGS = path.resolve(__dirname, '../../../../tests/fixtures/bug-reports');
const IDEAS = path.resolve(__dirname, '../../../../tests/fixtures/idea-reports');
const context = {} as vscode.ExtensionContext;

function settings(skin: string) {
    (vscode.workspace.getConfiguration as jest.Mock).mockReturnValue({
        get: jest.fn((key: string, fallback?: unknown) => (key === 'skin' ? skin : fallback)),
    });
}

function open(root: string | undefined): void {
    (vscode.workspace as { workspaceFolders: unknown }).workspaceFolders = root ? [{ uri: { fsPath: root }, name: 'ws' }] : undefined;
}

afterEach(() => open(undefined));

describe('the sidebar in the kitchen', () => {
    it('names the bug groups from the vocabulary and keeps the plain name beside them', () => {
        settings('kitchen');
        open(BUGS);
        const groups = new ProcessPaneProvider(context, bugsPaneConfig).getChildren();
        expect(groups.map(g => [g.label, g.description])).toEqual([
            ['Still burnt (1)', 'To fix'],
            ['Tastes right (1)', 'Verified'],
        ]);
    });

    it('names the idea groups and the decisions in the kitchen', () => {
        settings('kitchen');
        open(IDEAS);
        const groups = new ProcessPaneProvider(context, ideasPaneConfig).getChildren();
        expect(groups.map(g => g.label)).toEqual(['Mulling it over (1)', 'Decided (3)']);
        const decided = ideasPaneConfig.read(IDEAS).filter(idea => idea.state === 'decided');
        expect(decided.map(idea => ideasPaneConfig.describe(idea))).toEqual(
            expect.arrayContaining(['Cook it (go)', 'Skip it (kill)', 'Needs more info (needs-clarification)']),
        );
    });

    it('leaves classic groups exactly as they were', () => {
        settings('classic');
        open(BUGS);
        const groups = new ProcessPaneProvider(context, bugsPaneConfig).getChildren();
        expect(groups.map(g => [g.label, g.description])).toEqual([
            ['To fix (1)', undefined],
            ['Verified (1)', undefined],
        ]);
    });
});
