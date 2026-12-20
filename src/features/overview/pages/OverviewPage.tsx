import ActivitChart from "../components/ActivityChart";
import RecentTasks from "../components/RecentTasks";
import StatsCard from "../components/StatsCard";
import "./overview.css"

import { type DashboardContextType, type Project, type Task, type User } from "../../../types";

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


    const percentage = (total: number, completed: number): number => {
        if (total <= 0) return 0;
        return Math.round((completed / total) * 100);
    };

    const tasks = (tasks: Task[]) => {
        const total = tasks.length;
        let completed = 0;
        let currentActive = 0

        tasks.map(task => {
            if (task.status === "completed") {
                completed++;
            }
            else if (task.status === "in-progress") {
                currentActive++;
            }
        });

        return {
            total,
            completed,
            currentActive
        }
    }


    const Projects = (projects: Project[]) => {
        const total = projects.length;
        let completedThisMonth = 0;

        projects.map(project => {
            if (project.status === "completed"
                && new Date(project.dueDate).getMonth() === new Date().getMonth()) {
                completedThisMonth++;
            }
        })
        return {
            total,
            completedThisMonth
        }

    }

    const users = (users: User[], projects?: Project[]) => {
        const total = users.length

        if (!projects) return { total }

        const activeIds = new Set(
            projects
                .filter((p) => p.status !== "completed")
                .flatMap((p) => p.assignedUserIds)
        );
        const activeUsers = users.filter((u) => activeIds.has(u.id)).length;

        return {
            total,
            activeUsers
        }
    }

    const stats: StatsItem[] = [
        {
            title: 'Total Projects',
            value: Projects(projectsData).total,
            description: `${Projects(projectsData).completedThisMonth} completed this month`,
            icon: FolderKanban,
            trend: {
                value: '+12%',
                isPositive: true,
            },
        },
        {
            title: 'Total Tasks',
            value: tasks(tasksData).total,
            description: `${tasks(tasksData).currentActive} currently active`,
            icon: ListTodo,
            trend: {
                value: '+8%',
                isPositive: true,
            },
        },
        {
            title: 'Completed Tasks',
            value: tasks(tasksData).completed,
            description: `${percentage(
                tasks(tasksData).total,
                tasks(tasksData).completed)
                }% completion rate`,
            icon: CheckCircle2,
            trend: {
                value: '+5%',
                isPositive: true,
            },
        },
        {
            title: 'Team Members',
            value: users(usersData).total,
            description: `${users(usersData, projectsData).activeUsers ?? "0"} active right now`,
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
