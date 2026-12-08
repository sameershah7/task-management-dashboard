import ActivitChart from "../components/ActivityChart";
import RecentTasks from "../components/RecentTasks";
import StatsCard from "../components/StatsCard";
import "../overview.css"

export interface StatsItem {
    title: string;
    value: number;
    description: string;
}

const stats: StatsItem[] = [
    {
        title: 'Total Projects',
        value: 24,
        description: '3 projects completed',
    },
    {
        title: 'Total Tasks',
        value: 128,
        description: 'Across all projects',
    },
    {
        title: 'Completed Tasks',
        value: 86,
        description: '67% completion rate',
    },
    {
        title: 'Team Members',
        value: 12,
        description: 'Across all projects',
    },
];
function OverviewPage() {
    return (
        <section className="overview-page">
            <div className="overview-heading">
                <h2>Overview</h2>
                <p>Track your projects, tasks, and team performance.</p>
            </div>

            <div className="stats-grid">
                {stats.map(stat =>
                    <StatsCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        description={stat.description}
                    />
                )}
            </div>
            <ActivitChart />
            <RecentTasks />
        </section>
    )
}

export default OverviewPage
