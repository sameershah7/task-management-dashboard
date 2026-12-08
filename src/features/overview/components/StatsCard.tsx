import "./stats-card.css"

export interface StatsCardProps {
    title: string;
    value: string | number;
    description: string
}

function StatsCard({ title, value, description }: StatsCardProps) {
    return (
        <article className="stats-card">
            <h3 className="stats-title">{title}</h3>
            <strong className="stats-value">{value}</strong>
            <p className="stats-description">{description}</p>
        </article>
    )
}

export default StatsCard
