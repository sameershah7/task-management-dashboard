import "./badge.css"

export type BadgeVariant = 'neutral' | 'primary' | 'warning' | 'danger' | 'success';

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
}

function Badge({ variant = 'neutral', label }: BadgeProps) {
    return (
        <span className={`badge badge-${variant}`}>{label}</span>
    );
}

export default Badge;
