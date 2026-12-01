import type { JSX } from 'preact';

/**
 * Visual + semantic variant. `destructive` is the danger/delete affordance
 * (red border + error color).
 */
export type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'enhancement'
    | 'destructive';

export interface ButtonProps extends Omit<JSX.HTMLAttributes<HTMLButtonElement>, 'icon'> {
    label: string;
    variant?: ButtonVariant;
    icon?: string;
    disabled?: boolean;
    /** Spec 099: render a spinner and force the button disabled (e.g. "Generating…"). */
    loading?: boolean;
    /** A second, smaller line under the label (the kitchen skin's plain term). */
    sublabel?: string;
}

export function Button({ label, variant = 'secondary', icon, loading, disabled, sublabel, class: cls, ...rest }: ButtonProps) {
    const className = [variant, loading && 'is-loading', cls].filter(Boolean).join(' ');
    return (
        <button class={className} disabled={disabled || loading} aria-busy={loading} {...rest}>
            {loading && <span class="btn-spinner" aria-hidden="true" />}
            {!loading && icon && <span class="icon">{icon}</span>}
            {sublabel ? (
                <span class="btn-two-line">
                    <span>{label}</span>
                    <span class="kitchen-plain">{sublabel}</span>
                </span>
            ) : label}
        </button>
    );
}
