import type { Task, TaskPriority, TaskStatus } from "../../../types";
import Badge, { type BadgeVariant } from "../../../components/ui/Badge";

const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Design login page',
        description: 'Create wireframes and high-fidelity mockups for the user authentication screen.',
        status: 'in-progress',
        priority: 'high',
        dueDate: '2026-12-12',
        projectId: 'proj-flowdesk',
        assigneeId: 'user-sarah',
    },
    {
        id: '2',
        title: 'Set up authentication API',
        description: 'Implement JWT-based login, registration, and token refresh endpoints.',
        status: 'todo',
        priority: 'urgent',
        dueDate: '2026-12-14',
        projectId: 'proj-flowdesk',
        assigneeId: 'user-alex',
    },
    {
        id: '3',
        title: 'Build dashboard stat cards',
        description: 'Develop reusable KPI summary components for active tasks and project progress.',
        status: 'completed',
        priority: 'medium',
        dueDate: '2026-12-08',
        projectId: 'proj-flowdesk',
        assigneeId: 'user-jordan',
    },
    {
        id: '4',
        title: 'Write onboarding documentation',
        description: 'Draft step-by-step setup guides and FAQs for new portal users.',
        status: 'in-review',
        priority: 'low',
        dueDate: '2026-12-18',
        projectId: 'proj-client-portal',
        assigneeId: 'user-maya',
    },
    {
        id: '5',
        title: 'Fix responsive sidebar overflow',
        description: 'Resolve horizontal scrolling issues on smaller mobile viewports.',
        status: 'todo',
        priority: 'medium',
        dueDate: '2026-12-15',
        projectId: 'proj-mobile-app',
        assigneeId: 'user-sarah',
    },
]

const priorityVariants: Record<TaskPriority, BadgeVariant> = {
    low: 'neutral',
    medium: 'warning',
    high: 'danger',
    urgent: 'danger',
};

const statusVariants: Record<TaskStatus, BadgeVariant> = {
    'todo': 'neutral',
    'in-progress': 'primary',
    'in-review': 'warning',
    'completed': 'success'
}

const statusLabels: Record<TaskStatus, string> = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'in-review': 'In Review',
    'completed': 'Completed',
};
function RecentTasks() {
    return (
        <section className="recent-tasks">
            <h3 className="recent-tasks-heading">Recent Tasks</h3>
            <p className="recent-tasks-description">Latest tasks across your projects</p>
            <div className="recent-tasks-wrapper">
                <table className="recent-tasks-table">
                    <thead>
                        <tr>
                            <th scope="col">Task</th>
                            <th scope="col">Project</th>
                            <th scope="col">Assignee</th>
                            <th scope="col">Priority</th>
                            <th scope="col">Status</th>
                            <th scope="col">Due Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockTasks.map(task =>
                            <tr key={task.id}>
                                <td>{task.title}</td>
                                <td>{task.projectId}</td>
                                <td>{task.assigneeId}</td>
                                <td>
                                    <Badge
                                        label={task.priority}
                                        variant={priorityVariants[task.priority]}
                                    />
                                </td>
                                <td>
                                    <Badge
                                        label={statusLabels[task.status]}
                                        variant={statusVariants[task.status]}
                                    />
                                </td>
                                <td>{task.dueDate}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default RecentTasks
