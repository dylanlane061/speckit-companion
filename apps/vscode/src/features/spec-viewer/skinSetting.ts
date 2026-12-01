import * as vscode from 'vscode';
import { normalizeSkin, type Skin } from 'speckit-viewer/core/kitchen';

/** The viewer skin as configured; anything unknown reads as classic. */
export function readSkin(): Skin {
    return normalizeSkin(vscode.workspace.getConfiguration('speckit.viewer').get<unknown>('skin', 'classic'));
}

/** Writes `speckit.viewer.skin` where it is set now, so a workspace value is never shadowed. */
export async function writeSkin(skin: Skin): Promise<void> {
    const config = vscode.workspace.getConfiguration('speckit.viewer');
    const set = config.inspect<unknown>('skin');
    const target = set?.workspaceFolderValue !== undefined
        ? vscode.ConfigurationTarget.WorkspaceFolder
        : set?.workspaceValue !== undefined
            ? vscode.ConfigurationTarget.Workspace
            : vscode.ConfigurationTarget.Global;
    await config.update('skin', normalizeSkin(skin), target);
}

/** Flips between Spec Kitchen and the plain classic viewer. */
export async function toggleKitchenWords(): Promise<Skin> {
    const next: Skin = readSkin() === 'kitchen' ? 'classic' : 'kitchen';
    await writeSkin(next);
    return next;
}
