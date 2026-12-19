import type { TaskPriority, TaskStatus } from "../../../types";
import Badge, { type BadgeVariant } from "../../../components/ui/Badge";
import { type DashboardContextType } from "../../../types";
import { useOutletContext } from "react-router";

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
    const { projectsData, tasksData, usersData, searchQuery } = useOutletContext<DashboardContextType>()

    const filteredData = tasksData.filter(task =>
        task.title.includes(searchQuery)
    )
    return (
        <section className="recent-tasks">
            <h3 className="recent-tasks-heading">Recent Tasks</h3>
            <p className="recent-tasks-description">Latest tasks across your projects</p>
            <div className="recent-tasks-wrapper">
                {filteredData.length === 0 ?
                    (
                        <div className="tasks-empty-state">
                            <h2>No matching tasks found</h2>
                            <p>Try a different search term.</p>
                            <p>Try adjusting your search or filters.</p>
                        </div>
                    )
                    :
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
                            {filteredData.map(task => {
                                const selectedUser = usersData.find(user => user.id === task.assigneeId)
                                const selectedProject = projectsData.find(project => project.id === task.projectId)
                                return (
                                    <tr key={task.id}>
                                        <td>{task.title}</td>
                                        <td>{selectedProject?.name ?? "unknown"}</td>
                                        <td>{selectedUser?.name ?? "unknown"}</td>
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
                                )
                            }
                            )}
                        </tbody>
                    </table>
                }
            </div>
        </section>
    )
}

export default RecentTasks
