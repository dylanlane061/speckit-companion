import { navState } from '../../signals';
import { kitchenReportAction } from 'speckit-viewer/core/kitchen';
import type { VSCodeApi } from '../../types';

declare const vscode: VSCodeApi;

/** A bug or idea page's next steps: the secondary actions, then the one main action on the right. */
export function ReportFooter() {
    const actions = navState.value?.reportActions ?? [];
    if (actions.length === 0) return null;
    const primary = actions.find((a) => a.primary);
    const ordered = [...actions.filter((a) => a !== primary), ...(primary ? [primary] : [])];
    const kitchen = navState.value?.skin === 'kitchen';
    const word = (label: string) => (kitchen ? kitchenReportAction(label) : null);
    const primaryWord = primary && word(primary.label);

    return (
        <footer class="actions">
            {primary && (
                <span class="footer-context">{primaryWord ? `Next up: ${primaryWord}` : `Next: ${primary.label}`}</span>
            )}
            <div class="actions-right">
                {ordered.map((a) => (
                    <button
                        key={a.id}
                        type="button"
                        class={a === primary ? 'primary' : 'secondary'}
                        onClick={() => vscode.postMessage({ type: 'reportAction', id: a.id })}
                    >
                        {word(a.label) ? (
                            <>
                                {word(a.label)}
                                <span class="kitchen-plain">{a.label}</span>
                            </>
                        ) : a.label}
                    </button>
                ))}
            </div>
        </footer>
    );
}
