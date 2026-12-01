import { navState } from '../../signals';
import { useEffect, useState } from 'preact/hooks';
import { kitchenReportAction } from 'speckit-viewer/core/kitchen';
import { KitchenHandoff } from 'speckit-viewer/view';
import type { VSCodeApi } from '../../types';

declare const vscode: VSCodeApi;

const HANDOFF_MS = 1200;

function prefersReducedMotion(): boolean {
    return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A bug or idea page's next steps: the secondary actions, then the one main action on the right. */
export function ReportFooter() {
    const actions = navState.value?.reportActions ?? [];
    // Turn it into a recipe plays the napkin-to-recipe-card handoff, then sends the action as the card lands:
    // Create Spec opens over this page, so sending it first would hide the handoff. Reduced motion sends at once.
    const [handoff, setHandoff] = useState(false);
    useEffect(() => {
        if (!handoff) return;
        const send = setTimeout(() => vscode.postMessage({ type: 'reportAction', id: 'idea.createSpec' }), HANDOFF_MS);
        const done = setTimeout(() => setHandoff(false), HANDOFF_MS + 200);
        return () => {
            clearTimeout(send);
            clearTimeout(done);
        };
    }, [handoff]);
    if (actions.length === 0) return null;
    const primary = actions.find((a) => a.primary);
    const ordered = [...actions.filter((a) => a !== primary), ...(primary ? [primary] : [])];
    const kitchen = navState.value?.skin === 'kitchen';
    const word = (label: string) => (kitchen ? kitchenReportAction(label) : null);
    const primaryWord = primary && word(primary.label);

    // The handoff sits beside the footer, not in it: the footer is its own containing block.
    return (
        <>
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
                        onClick={() => {
                            if (kitchen && a.id === 'idea.createSpec' && !prefersReducedMotion()) {
                                if (!handoff) setHandoff(true);
                                return;
                            }
                            vscode.postMessage({ type: 'reportAction', id: a.id });
                        }}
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
        {handoff && <KitchenHandoff title={navState.value?.specContextName ?? ''} />}
        </>
    );
}
