import type { LucideIcon } from 'lucide-react';
import "./stats-card.css";

export interface StatsCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: LucideIcon;
    trend?: {
        value: string;
        isPositive: boolean;
    };
}

function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
    return (
        <article className="stats-card">
            <div className="stats-header">
                <h3 className="stats-title">{title}</h3>
                <span className="stats-icon-wrapper">
                    <Icon className="stats-icon" size={20} />
                </span>
            </div>

            <strong className="stats-value">{value}</strong>

            <div className="stats-footer">
                {trend && (
                    <span className={`stats-trend ${trend.isPositive ? "positive" : "negative"}`}>
                        {trend.value}
                    </span>
                )}
                <p className="stats-description">{description}</p>
            </div>
        </article>
    );
}

export default StatsCard;

