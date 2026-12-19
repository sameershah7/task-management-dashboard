import ActivitChart from "../components/ActivityChart";
import RecentTasks from "../components/RecentTasks";
import StatsCard from "../components/StatsCard";
import "./overview.css"

import { type DashboardContextType } from "../../../types";

import {
    FolderKanban,
    ListTodo,
    CheckCircle2,
    Users,
    type LucideIcon,
} from 'lucide-react';
import { useOutletContext } from "react-router";

export interface StatsItem {
    title: string;
    value: number;
    description: string;
    icon: LucideIcon;
    trend?: {
        value: string;
        isPositive: boolean;
    };
}

function OverviewPage() {
    const { projectsData, tasksData, usersData } = useOutletContext<DashboardContextType>()


    const completedTasks = tasksData.filter(task => task.status === "completed")
    const stats: StatsItem[] = [
        {
            title: 'Total Projects',
            value: projectsData.length,
            description: '3 completed this month',
            icon: FolderKanban,
            trend: {
                value: '+12%',
                isPositive: true,
            },
        },
        {
            title: 'Total Tasks',
            value: tasksData.length,
            description: '42 currently active',
            icon: ListTodo,
            trend: {
                value: '+8%',
                isPositive: true,
            },
        },
        {
            title: 'Completed Tasks',
            value: completedTasks.length,
            description: '67% completion rate',
            icon: CheckCircle2,
            trend: {
                value: '+5%',
                isPositive: true,
            },
        },
        {
            title: 'Team Members',
            value: usersData.length,
            description: '4 active right now',
            icon: Users,
        },
    ];

    const { searchQuery } = useOutletContext<DashboardContextType>();
    const isSearching = searchQuery.trim().length > 0;
    return (
        <section className="overview-page">
            <div className="overview-heading">
                <h2>Overview</h2>
                <p>Track your projects, tasks, and team performance.</p>
            </div>

            <div className={`overview-summary ${isSearching ? "collapsed" : ""}`}>
                <div className="overview-summary-inner">
                    <div className="stats-grid">
                        {stats.map(stat =>
                            <StatsCard
                                key={stat.title}
                                title={stat.title}
                                icon={stat.icon}
                                value={stat.value}
                                description={stat.description}
                            />
                        )}
                    </div>
                    <ActivitChart />
                </div>
            </div>

            <RecentTasks />
        </section >
    )
}

export default OverviewPage
