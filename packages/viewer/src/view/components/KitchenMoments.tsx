import { useEffect, useRef, useState } from 'preact/hooks';

/**
 * True for `ms` after `value` moves from a state `from` accepts to one `to` accepts, and never on
 * the first render, so a station that was already done or a spec that was already served stays still.
 */
export function useMoment<T>(value: T, from: (v: T) => boolean, to: (v: T) => boolean, ms: number, enabled: boolean): boolean {
    const previous = useRef(value);
    const [on, setOn] = useState(false);
    useEffect(() => {
        const was = previous.current;
        previous.current = value;
        if (!enabled || !from(was) || !to(value)) return;
        setOn(true);
        const timer = setTimeout(() => setOn(false), ms);
        return () => clearTimeout(timer);
    }, [value, enabled]);
    return on;
}

/** The served moment: the cover lifts off the plate and the bell rings, once. Decoration only. */
export function KitchenServed() {
    return (
        <span class="kitchen-served" aria-hidden="true">
            <svg viewBox="0 0 96 56" width="96" height="56" focusable="false">
                <ellipse cx="34" cy="48" rx="30" ry="5" fill="#FFFEFA" stroke="#2B2926" stroke-width="2.5" />
                <ellipse cx="34" cy="44" rx="16" ry="5" fill="#C98F5A" stroke="#2B2926" stroke-width="2" />
                <g class="kitchen-served__lid">
                    <path d="M8 44a26 22 0 0 1 52 0z" fill="#E7EEF0" stroke="#2B2926" stroke-width="2.5" />
                    <circle cx="34" cy="20" r="3.5" fill="#2B2926" />
                </g>
                <g class="kitchen-served__bell">
                    <path d="M70 46h22M74 46a7 9 0 0 1 14 0" fill="#F4D35E" stroke="#2B2926" stroke-width="2.5" stroke-linejoin="round" />
                    <path d="M81 36v-3" stroke="#2B2926" stroke-width="2.5" stroke-linecap="round" />
                </g>
            </svg>
        </span>
    );
}

/**
 * The idea-to-spec handoff: the napkin with the idea's name flies across, turns into a recipe card
 * and drops into the recipe box. Played once when Turn it into a recipe runs. Decoration only.
 */
export function KitchenHandoff({ title }: { title: string }) {
    return (
        <div class="kitchen-handoff" aria-hidden="true">
            <div class="kitchen-handoff__napkin">
                <span class="kitchen-hand">{title}</span>
            </div>
            <div class="kitchen-handoff__card">
                <span class="kitchen-handoff__band" />
                <span>{title}</span>
            </div>
            <svg class="kitchen-handoff__box" viewBox="0 0 120 80" focusable="false">
                <path d="M8 26h104v46a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#C98F5A" stroke="#2B2926" stroke-width="3" />
                <path d="M4 18h112v10H4z" fill="#9C6A3D" stroke="#2B2926" stroke-width="3" />
                <rect x="42" y="44" width="36" height="14" rx="2" fill="#FFFEFA" stroke="#2B2926" stroke-width="2" />
            </svg>
        </div>
    );
}
