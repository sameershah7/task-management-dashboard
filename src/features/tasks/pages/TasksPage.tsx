import { useOutletContext } from "react-router"
import { type DashboardContextType, type TaskStatus, type TaskPriority, type Task } from "../../../types"

import Badge, { type BadgeVariant } from "../../../components/ui/Badge"
import { useState } from "react";
import TaskForm from "../components/TaskForm";

import "./task.css"

const statusVariant: Record<TaskStatus, BadgeVariant> = {
    "todo": "neutral",
    "in-progress": "primary",
    "in-review": "warning",
    "completed": "success"
}

const priorityVariant: Record<TaskPriority, BadgeVariant> = {
    low: 'neutral',
    medium: 'primary',
    high: 'warning',
    urgent: 'danger'
};

const statusLabel: Record<TaskStatus, string> = {
    "todo": "Todo",
    "in-progress": "In Progress",
    "in-review": "In Review",
    "completed": "Completed"
}

const priorityLabel: Record<TaskPriority, string> = {
    "low": "Low",
    "medium": "Medium",
    "high": "High",
    "urgent": "Urgent"
}


function TasksPage() {
    const { tasksData, projectsData, setTasksData, usersData } = useOutletContext<DashboardContextType>()
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [updateTask, setUpdateTask] = useState<Task | null>(null)

    const handleDelete = (id: string) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        setTasksData(prev =>
            prev.filter(task => task.id !== id)
        );
    };

    return (
        <section className="tasks-page">
            {isFormOpen ?
                <TaskForm
                    updateTaskData={updateTask}
                    onClose={() => {
                        setIsFormOpen(false);
                        setUpdateTask(null);
                    }
                    }
                />
                : (<>
                    <div className="tasks-page-heading">
                        <h1 className="heading">Tasks</h1>
                        <p className="heading-description">
                            Manage and track project tasks.
                        </p>
                    </div>
                    <div className="tasks-page-actions">
                        <button
                            className="tasks-page-actions-btn"
                            type="button"
                            onClick={() => setIsFormOpen(true)}
                        >
                            Add Task
                        </button>
                    </div>
                    <div className="tasks-page-table">
                        {tasksData.length === 0 ? (
                            <div className="tasks-empty-state">
                                <h2>No tasks found</h2>
                                <p>Create your first task to get started.</p>
                            </div>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th scope="col">Task</th>
                                        <th scope="col">Project</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Assignee</th>
                                        <th scope="col">Priority</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">Due Date</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tasksData.map(task => {
                                        const project = projectsData.find(project =>
                                            project.id === task.projectId
                                        );
                                        const user = usersData.find(user =>
                                            user.id === task.assigneeId
                                        );
                                        return (
                                            <tr key={task.id}>
                                                <td>{task.title}</td>
                                                <td>{project?.name ?? 'Unknown project'}</td>
                                                <td>{task.description}</td>
                                                <td>{user?.name ?? "Unknown user"}</td>
                                                <td>
                                                    <Badge label={priorityLabel[task.priority]}
                                                        variant={priorityVariant[task.priority]}
                                                    />
                                                </td>
                                                <td>
                                                    <Badge
                                                        label={statusLabel[task.status]}
                                                        variant={statusVariant[task.status]}
                                                    />
                                                </td>
                                                <td>{task.dueDate}</td>
                                                <td >
                                                    <div className="task-actions">
                                                        <button
                                                            className="edit-action"
                                                            aria-label={`Edit ${task.title}`}
                                                            onClick={
                                                                () => {
                                                                    setUpdateTask(task)
                                                                    setIsFormOpen(true)
                                                                }
                                                            }
                                                            type="button"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            aria-label={`Delete ${task.title}`}
                                                            className="delete-action"
                                                            onClick={() => handleDelete(task.id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
                )
            }
        </section >
    )
}

export default TasksPage
