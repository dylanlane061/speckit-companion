import type { StationArt } from '../../core/kitchen';

/** How a station looks: not started, working, or finished. */
export type KitchenArtState = 'cold' | 'lit' | 'done';

export interface KitchenArtProps {
    art: StationArt;
    state: KitchenArtState;
    /** The step just finished: the picture lands once, then sits still. */
    landed?: boolean;
}

const INK = '#1E1C1A';

function Check() {
    return (
        <svg class="kart-check" viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="11" cy="11" r="10" fill="#3F8F5A" stroke="#2B2926" stroke-width="2" />
            <path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
}

function Pan({ blob = true }: { blob?: boolean }) {
    return (
        <>
            <path d="M100 98h40" stroke="#8A5A33" stroke-width="8" stroke-linecap="round" />
            <path d="M18 92h86l-6 16a6 6 0 0 1-6 4H30a6 6 0 0 1-6-4z" fill="#5A5550" stroke={INK} stroke-width="3" />
            {blob && <ellipse class="kart-blob" cx="60" cy="90" rx="24" ry="6" fill="#2A1E15" />}
            <path d="M16 92h90" stroke="#8E877E" stroke-width="4" stroke-linecap="round" />
        </>
    );
}

function Egg({ cx = 58 }: { cx?: number }) {
    return (
        <>
            <ellipse cx={cx} cy="89" rx="22" ry="6" fill="#FFFEFA" stroke={INK} stroke-width="2" />
            <circle cx={cx} cy="87" r="6" fill="#F4D35E" stroke={INK} stroke-width="1.5" />
        </>
    );
}

// Not `h`: Storybook's classic JSX transform injects a factory by that name.
function Lined({ x, y, w, height }: { x: number; y: number; w: number; height: number }) {
    return (
        <>
            <rect x={x} y={y} width={w} height={height} rx="4" fill="#FFFEFA" stroke={INK} stroke-width="3" />
            <path d={`M${x} ${y + 14}h${w}`} stroke="#E46A6A" stroke-width="2" />
        </>
    );
}

function Picture({ art }: { art: StationArt }) {
    switch (art) {
        case 'recipe':
            return (
                <>
                    <Lined x={22} y={28} w={106} height={86} />
                    <path d="M30 58h90M30 72h90M30 86h90M30 100h90" stroke="#D6E5F2" stroke-width="1.5" />
                    <path class="kart-done" d="M34 56h66M34 70h66M34 84h50M34 98h40" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                    <g class="kart-live">
                        <path class="kart-draw" d="M34 56h66" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" fill="none" />
                        <path class="kart-draw kart-d2" d="M34 70h66" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" fill="none" />
                        <path class="kart-draw kart-d3" d="M34 84h50" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" fill="none" />
                        <g class="kart-pencil">
                            <g transform="translate(34 56)">
                                <path d="M0 0l5-13 26-26 8 8-26 26z" fill="#F4D35E" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                                <path d="M0 0l5-13 8 8z" fill="#F7E3C0" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                                <path d="M31-39l8 8 4-4-8-8z" fill="#E46A6A" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                            </g>
                        </g>
                    </g>
                </>
            );
        case 'cookbook':
            return (
                <>
                    <g class="kart-rest">
                        <rect x="42" y="24" width="66" height="90" rx="5" fill="#2F5D3F" stroke={INK} stroke-width="3" />
                        <path d="M52 24v90" stroke={INK} stroke-width="3" />
                        <rect x="60" y="40" width="40" height="22" rx="3" fill="#FFFEFA" stroke={INK} stroke-width="2" />
                        <path d="M88 112v18l5-5 5 5v-18" fill="#E46A6A" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                    </g>
                    <g class="kart-live">
                        <path d="M16 46V120Q46 113 75 121Q104 113 134 120V46" fill="#2F5D3F" stroke={INK} stroke-width="3" stroke-linejoin="round" />
                        <path d="M75 46Q50 36 22 42V112Q50 106 75 116z" fill="#FFFEFA" stroke={INK} stroke-width="3" stroke-linejoin="round" />
                        <path d="M75 46Q100 36 128 42V112Q100 106 75 116z" fill="#FFFEFA" stroke={INK} stroke-width="3" stroke-linejoin="round" />
                        <path d="M32 58h32M32 70h32M32 82h26M86 58h32M86 70h32M86 82h24" stroke="#9CB8A3" stroke-width="2.5" stroke-linecap="round" />
                        <path class="kart-flip" d="M75 46Q100 36 128 42V112Q100 106 75 116z" fill="#F1ECE2" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                        <path d="M108 38v32l5-5 5 5V38" fill="#E46A6A" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                    </g>
                </>
            );
        case 'bag':
            return (
                <>
                    <g class="kart-done">
                        <path d="M96 66l14-38 8 3-12 38z" fill="#E0A85A" stroke={INK} stroke-width="2" stroke-linejoin="round" />
                        <path d="M46 66c-5-14 6-22 10-28c2 10-2 19-2 28z" fill="#3F8F5A" stroke={INK} stroke-width="2" />
                        <circle cx="80" cy="60" r="9" fill="#D9473B" stroke={INK} stroke-width="2" />
                    </g>
                    <g class="kart-live">
                        <g class="kart-fall"><circle cx="56" cy="84" r="12" fill="#D9473B" stroke={INK} stroke-width="2" /></g>
                        <g class="kart-fall kart-d2"><path d="M76 100l-8-34h16z" fill="#F08A2B" stroke={INK} stroke-width="2" stroke-linejoin="round" /><path d="M72 66l-4-9M76 66v-10M80 66l4-9" stroke="#3F8F5A" stroke-width="3" stroke-linecap="round" /></g>
                        <g class="kart-fall kart-d3"><ellipse cx="98" cy="86" rx="9" ry="11" fill="#FFF8EA" stroke={INK} stroke-width="2" /></g>
                    </g>
                    <g class="kart-bump">
                        <path d="M30 64h90l-6 56H36z" fill="#C98F5A" stroke={INK} stroke-width="3" stroke-linejoin="round" />
                        <path d="M30 64l6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5" fill="none" stroke="#9C6A3D" stroke-width="2" />
                        <rect x="56" y="84" width="38" height="20" rx="3" fill="#FFFEFA" stroke={INK} stroke-width="2" />
                    </g>
                </>
            );
        case 'pot':
            return (
                <>
                    <g class="kart-live">
                        <path class="kart-steam" d="M58 40c-7-7 7-11 0-20" fill="none" stroke="#F7F3EA" stroke-width="4" stroke-linecap="round" />
                        <path class="kart-steam kart-d2" d="M75 38c-7-7 7-11 0-20" fill="none" stroke="#F7F3EA" stroke-width="4" stroke-linecap="round" />
                        <path class="kart-steam kart-d3" d="M92 40c-7-7 7-11 0-20" fill="none" stroke="#F7F3EA" stroke-width="4" stroke-linecap="round" />
                        <path class="kart-flame" d="M51 124c-6-7-4-14 0-21c4 7 6 14 0 21z" fill="#5B8DEF" />
                        <path class="kart-flame kart-f2" d="M63 124c-6-7-4-15 0-23c4 8 6 16 0 23z" fill="#5B8DEF" />
                        <path class="kart-flame kart-f3" d="M75 124c-6-8-4-16 0-25c4 9 6 17 0 25z" fill="#5B8DEF" />
                        <path class="kart-flame kart-f2" d="M87 124c-6-7-4-15 0-23c4 8 6 16 0 23z" fill="#5B8DEF" />
                        <path class="kart-flame" d="M99 124c-6-7-4-14 0-21c4 7 6 14 0 21z" fill="#5B8DEF" />
                        <path class="kart-flame kart-f3" d="M75 112c-2-3-1-7 0-10c1 3 2 7 0 10z" fill="#FFB27A" />
                    </g>
                    <rect x="22" y="124" width="106" height="7" rx="3" fill="#5A5550" />
                    <rect x="32" y="114" width="6" height="12" fill="#5A5550" />
                    <rect x="112" y="114" width="6" height="12" fill="#5A5550" />
                    <g class="kart-on">
                        <path d="M26 66h-10M124 66h10" stroke={INK} stroke-width="6" stroke-linecap="round" />
                        <path d="M32 58h86v32a16 16 0 0 1-16 16H48a16 16 0 0 1-16-16z" fill="#F7F3EA" stroke={INK} stroke-width="3" />
                        <path d="M32 76h86" stroke="#9CB8A3" stroke-width="3" />
                        <rect class="kart-live" x="26" y="52" width="98" height="8" rx="4" fill="#2F5D3F" stroke={INK} stroke-width="3" />
                        <g class="kart-done">
                            <path d="M28 56Q75 22 122 56z" fill="#2F5D3F" stroke={INK} stroke-width="3" />
                            <circle cx="75" cy="33" r="6" fill={INK} />
                        </g>
                    </g>
                    <g class="kart-live">
                        <circle class="kart-bubble" cx="58" cy="46" r="4" fill="none" stroke="#B9D3BF" stroke-width="2" />
                        <circle class="kart-bubble kart-d2" cx="80" cy="46" r="3" fill="none" stroke="#B9D3BF" stroke-width="2" />
                        <circle class="kart-bubble kart-d3" cx="96" cy="46" r="4" fill="none" stroke="#B9D3BF" stroke-width="2" />
                    </g>
                </>
            );
        case 'magnifier':
            return (
                <>
                    <Lined x={30} y={34} w={90} height={80} />
                    <path d="M40 56h50M40 72h50M40 88h50" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                    <g class="kart-live">
                        <path class="kart-tick" d="M96 56l4 4 8-9" stroke="#3F8F5A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                        <path class="kart-tick kart-d2" d="M96 72l4 4 8-9" stroke="#3F8F5A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                        <path class="kart-tick kart-d3" d="M96 88l4 4 8-9" stroke="#3F8F5A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                        <g class="kart-scan">
                            <circle cx="64" cy="54" r="14" fill="rgba(244,211,94,.3)" stroke={INK} stroke-width="4" />
                            <path d="M74 64l14 14" stroke={INK} stroke-width="7" stroke-linecap="round" />
                        </g>
                    </g>
                    <g class="kart-done" transform="rotate(-12 75 76)">
                        <circle cx="75" cy="76" r="26" fill="rgba(63,143,90,.12)" stroke="#3F8F5A" stroke-width="4" />
                        <path d="M63 77l8 8 16-17" stroke="#3F8F5A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                </>
            );
        case 'napkin':
            return (
                <>
                    <g transform="rotate(-4 75 89)">
                        <rect x="30" y="56" width="90" height="66" rx="3" fill="#FFFFFF" stroke={INK} stroke-width="3" />
                        <path d="M75 58v62M32 89h86" stroke="#EFEAE2" stroke-width="2" />
                        <path class="kart-draw kart-stay" d="M40 78q8-8 16 0t16 0t16 0" stroke="#2B4F8F" stroke-width="3" fill="none" stroke-linecap="round" />
                        <path class="kart-draw kart-d2 kart-stay" d="M40 100q8-8 16 0t16 0" stroke="#2B4F8F" stroke-width="3" fill="none" stroke-linecap="round" />
                    </g>
                    <path class="kart-live kart-rays" d="M75 6v-4M56 14l-4-4M94 14l4-4M52 30h-6M98 30h6" stroke="#F4D35E" stroke-width="3" stroke-linecap="round" />
                    <g class="kart-bulb">
                        <circle cx="75" cy="28" r="13" fill="#F4D35E" stroke={INK} stroke-width="3" />
                        <rect x="69" y="39" width="12" height="9" rx="2" fill="#BDB6AC" stroke={INK} stroke-width="2" />
                    </g>
                </>
            );
        case 'bubbles':
            return (
                <>
                    <g class="kart-live">
                        <g class="kart-say"><rect x="16" y="52" width="44" height="30" rx="11" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /><path d="M30 64h16M30 71h10" stroke="#2B2926" stroke-width="3" stroke-linecap="round" /></g>
                        <g class="kart-say kart-d2"><rect x="53" y="40" width="44" height="30" rx="11" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /><path d="M67 52h16M67 59h10" stroke="#2B2926" stroke-width="3" stroke-linecap="round" /></g>
                        <g class="kart-say kart-d3"><rect x="90" y="52" width="44" height="30" rx="11" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /><path d="M101 67h4M110 67h4M119 67h4" stroke="#2B2926" stroke-width="4" stroke-linecap="round" /></g>
                    </g>
                    <g class="kart-done">
                        <rect x="53" y="40" width="44" height="30" rx="11" fill="#FFFEFA" stroke={INK} stroke-width="2.5" />
                        <path d="M64 55l7 7 13-14" stroke="#3F8F5A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                    <circle cx="38" cy="112" r="12" fill="#E9E4DA" stroke={INK} stroke-width="2.5" />
                    <circle cx="75" cy="116" r="12" fill="#F4D35E" stroke={INK} stroke-width="2.5" />
                    <circle cx="112" cy="112" r="12" fill="#B9D3BF" stroke={INK} stroke-width="2.5" />
                </>
            );
        case 'plates':
            return (
                <>
                    <circle cx="38" cy="58" r="12" fill="#E9E4DA" stroke={INK} stroke-width="2.5" />
                    <circle cx="75" cy="54" r="12" fill="#F4D35E" stroke={INK} stroke-width="2.5" />
                    <circle cx="112" cy="58" r="12" fill="#B9D3BF" stroke={INK} stroke-width="2.5" />
                    <g class="kart-rattle"><ellipse cx="38" cy="100" rx="22" ry="9" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /></g>
                    <g class="kart-rattle kart-d2"><ellipse cx="75" cy="100" rx="22" ry="9" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /></g>
                    <g class="kart-rattle kart-d3"><ellipse cx="112" cy="100" rx="22" ry="9" fill="#FFFEFA" stroke={INK} stroke-width="2.5" /></g>
                </>
            );
        case 'sketch':
            return (
                <>
                    <rect x="16" y="40" width="118" height="80" rx="4" fill="#FFFEFA" stroke={INK} stroke-width="3" />
                    <circle class="kart-sketch" cx="40" cy="78" r="16" fill="none" stroke="#2B4F8F" stroke-width="3" />
                    <circle class="kart-sketch kart-d2" cx="75" cy="78" r="16" fill="none" stroke="#2B4F8F" stroke-width="3" />
                    <circle class="kart-sketch kart-d3" cx="110" cy="78" r="16" fill="none" stroke="#2B4F8F" stroke-width="3" />
                    <path class="kart-pick kart-stay" d="M52 78a23 23 0 1 0 46 0a23 23 0 1 0 -46 0" fill="none" stroke="#E46A6A" stroke-width="3.5" stroke-linecap="round" />
                </>
            );
        case 'scale':
            return (
                <>
                    <path d="M75 46v70M55 118h40" stroke="#5A5550" stroke-width="5" stroke-linecap="round" />
                    <g class="kart-tip">
                        <path d="M33 46h84" stroke="#5A5550" stroke-width="5" stroke-linecap="round" />
                        <path d="M35 46v16M115 46v16" stroke="#5A5550" stroke-width="2" />
                        <path d="M20 62a15 8 0 0 0 30 0z" fill="#3F8F5A" stroke={INK} stroke-width="2.5" />
                        <path d="M100 62a15 8 0 0 0 30 0z" fill="#D9A33A" stroke={INK} stroke-width="2.5" />
                    </g>
                    <circle cx="75" cy="44" r="6" fill="#F4D35E" stroke={INK} stroke-width="2" />
                </>
            );
        case 'smoke':
            return (
                <>
                    <g class="kart-live">
                        <circle class="kart-smoke" cx="50" cy="74" r="8" fill="#9C968C" />
                        <circle class="kart-smoke kart-d2" cx="64" cy="70" r="9" fill="#BDB6AC" />
                        <circle class="kart-smoke kart-d3" cx="74" cy="76" r="7" fill="#9C968C" />
                    </g>
                    <Pan />
                    <g class="kart-live kart-peer">
                        <circle cx="64" cy="40" r="15" fill="rgba(244,211,94,.25)" stroke="#E9E4DA" stroke-width="4" />
                        <path d="M75 51l12 12" stroke="#E9E4DA" stroke-width="7" stroke-linecap="round" />
                    </g>
                    <ellipse class="kart-done" cx="60" cy="88" rx="34" ry="14" fill="none" stroke="#E46A6A" stroke-width="3" stroke-dasharray="7 5" />
                </>
            );
        case 'spatula':
            return (
                <>
                    <g class="kart-rest"><Pan blob={false} /><g class="kart-done"><Egg cx={60} /></g></g>
                    <g class="kart-live">
                        <Pan />
                        <g class="kart-scrape">
                            <path d="M76 34l-18 50" stroke="#C98F5A" stroke-width="6" stroke-linecap="round" />
                            <rect x="44" y="82" width="26" height="9" rx="2" fill="#E9E4DA" stroke={INK} stroke-width="2" />
                        </g>
                    </g>
                </>
            );
        case 'spoon':
            return (
                <>
                    <Pan blob={false} />
                    <Egg cx={56} />
                    <g class="kart-live">
                        <g class="kart-dip">
                            <path d="M92 26l-16 42" stroke="#E9E4DA" stroke-width="5" stroke-linecap="round" />
                            <ellipse cx="74" cy="72" rx="9" ry="5" fill="#E9E4DA" stroke={INK} stroke-width="2" />
                        </g>
                        <path class="kart-tick" d="M108 40l6 6 12-13" stroke="#8FD1A3" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                    <g class="kart-done">
                        <path d="M120 60l-26 26" stroke="#E9E4DA" stroke-width="5" stroke-linecap="round" />
                        <ellipse cx="91" cy="89" rx="8" ry="5" fill="#E9E4DA" stroke={INK} stroke-width="2" />
                    </g>
                </>
            );
        case 'story':
            return (
                <>
                    <rect x="34" y="24" width="82" height="96" rx="4" fill="#FFFEFA" stroke={INK} stroke-width="3" />
                    <path d="M52 40v66" stroke="#C9C2B7" stroke-width="3" />
                    <circle class="kart-pop" cx="52" cy="44" r="6" fill="#3F8F5A" />
                    <circle class="kart-pop kart-d2" cx="52" cy="72" r="6" fill="#3F8F5A" />
                    <circle class="kart-pop kart-d3" cx="52" cy="100" r="6" fill="#3F8F5A" />
                    <path d="M64 44h40M64 72h34M64 100h38" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                </>
            );
        default:
            return (
                <>
                    <Lined x={30} y={30} w={90} height={84} />
                    <path class="kart-draw kart-stay" d="M40 60h60" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                    <path class="kart-draw kart-d2 kart-stay" d="M40 76h60" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                    <path class="kart-draw kart-d3 kart-stay" d="M40 92h44" stroke="#2B4F8F" stroke-width="3" stroke-linecap="round" />
                </>
            );
    }
}

/** A station's picture on the kitchen line. Decoration only: the label beside it carries the meaning. */
export function KitchenArt({ art, state, landed }: KitchenArtProps) {
    return (
        <span class="kart" data-art={art} data-state={state} data-landed={landed ? 'true' : undefined} aria-hidden="true">
            <svg class="kart-svg" viewBox="0 0 150 140" focusable="false">
                <Picture art={art} />
            </svg>
            {state === 'done' && <Check />}
        </span>
    );
}
