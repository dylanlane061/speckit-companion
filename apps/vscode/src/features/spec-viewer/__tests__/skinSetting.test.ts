import * as vscode from 'vscode';
import { readSkin, toggleKitchenWords, writeSkin } from '../skinSetting';

function config(values: { global?: unknown; workspace?: unknown; folder?: unknown }) {
    const update = jest.fn().mockResolvedValue(undefined);
    const current = values.folder ?? values.workspace ?? values.global ?? 'classic';
    (vscode.workspace.getConfiguration as jest.Mock).mockReturnValue({
        get: jest.fn(() => current),
        inspect: jest.fn(() => ({ globalValue: values.global, workspaceValue: values.workspace, workspaceFolderValue: values.folder })),
        update,
    });
    return update;
}

describe('the viewer skin setting', () => {
    it('reads anything unknown as classic', () => {
        config({ global: 'neon' });
        expect(readSkin()).toBe('classic');
    });

    it('writes to user settings when nothing narrower is set', async () => {
        const update = config({});
        await writeSkin('kitchen');
        expect(update).toHaveBeenCalledWith('skin', 'kitchen', vscode.ConfigurationTarget.Global);
    });

    it('writes where a workspace value already decides it, so the change shows', async () => {
        const update = config({ global: 'classic', workspace: 'kitchen' });
        await writeSkin('classic');
        expect(update).toHaveBeenCalledWith('skin', 'classic', vscode.ConfigurationTarget.Workspace);
    });

    it('toggles between kitchen and classic', async () => {
        const update = config({ global: 'kitchen' });
        await expect(toggleKitchenWords()).resolves.toBe('classic');
        expect(update).toHaveBeenCalledWith('skin', 'classic', vscode.ConfigurationTarget.Global);
    });
});
