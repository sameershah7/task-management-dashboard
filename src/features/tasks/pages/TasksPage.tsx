import { useOutletContext } from "react-router"
import { type DashboardContextType, type TaskStatus, type TaskPriority, type Task } from "../../../types"

import Badge, { type BadgeVariant } from "../../../components/ui/Badge"
import { useState, type ChangeEvent } from "react";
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

type TaskSort =
    | "default"
    | "title-asc"
    | "title-desc"
    | "date-asc"
    | "date-desc"



function TasksPage() {
    const {
        tasksData,
        projectsData,
        setTasksData,
        usersData,
        searchQuery
    } = useOutletContext<DashboardContextType>()
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [updateTask, setUpdateTask] = useState<Task | null>(null)
    const [selectedStatus, setSelectedStatus] = useState<TaskStatus | "all">("all")
    const [selectedPriority, setSelectedPriority] = useState<TaskPriority | "all">("all")
    const [sortBy, setSortBy] = useState<TaskSort>("default")

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredTasks = tasksData.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(normalizedQuery) ||
            task.description.toLowerCase().includes(normalizedQuery)

        const matchesStatus = selectedStatus === "all" || task.status === selectedStatus
        const matchesPriority = selectedPriority === "all" || task.priority === selectedPriority

        return matchesSearch && matchesStatus && matchesPriority
    })

    const changeSelectedStatus = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedStatus(e.target.value as TaskStatus | "all")
    }

    const changeSelectedPriority = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedPriority(e.target.value as TaskPriority | "all")
    }

    const changeSortBy = (e: ChangeEvent<HTMLSelectElement>) => {
        setSortBy(e.target.value as TaskSort)

    }

    const handleDelete = (id: string) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        setTasksData(prev =>
            prev.filter(task => task.id !== id)
        );
    };

    const getSortedTasks = () => {
        switch (sortBy) {
            case "title-asc":
                return filteredTasks.toSorted(
                    (a, b) => a.title.localeCompare(b.title)
                )
            case "title-desc":
                return filteredTasks.toSorted(
                    (a, b) => b.title.localeCompare(a.title)
                )

            case "date-asc":
                return filteredTasks.toSorted(
                    (a, b) => a.dueDate.localeCompare(b.dueDate)
                )

            case "date-desc":
                return filteredTasks.toSorted(
                    (a, b) => b.dueDate.localeCompare(a.dueDate)
                )
            default:
                return filteredTasks
        }
    }

    const sortedTasks = getSortedTasks();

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

                        <div className="tasks-page-actions-group">
                            <label htmlFor="selected-status">Status</label>
                            <select
                                name="selectedStatus"
                                id="selected-status"
                                value={selectedStatus}
                                onChange={changeSelectedStatus}
                            >
                                <option value="all">All</option>
                                <option value="todo">Todo</option>
                                <option value="in-progress">In Progress</option>
                                <option value="in-review">In Review</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div className="tasks-page-actions-group">
                            <label htmlFor="selected-priority">Priority</label>
                            <select
                                name="selectedPriority"
                                id="selected-priority"
                                value={selectedPriority}
                                onChange={changeSelectedPriority}
                            >
                                <option value="all">All</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                            </select>
                        </div>

                        <div className="tasks-page-actions-group">
                            <label htmlFor="task-sort">Sort</label>
                            <select
                                id="task-sort"
                                name="sortBy"
                                value={sortBy}
                                onChange={changeSortBy}
                            >
                                <option value="default">Defalt sort</option>
                                <option value="title-asc">Title (A-Z)</option>
                                <option value="title-desc">Title (Z-A)</option>
                                <option value="date-asc">Earliest due date</option>
                                <option value="date-desc">Latest due date</option>
                            </select>
                        </div>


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

                            <div>
                                {sortedTasks.length === 0
                                    ? (
                                        <div className="tasks-empty-state">
                                            <h2>No matching tasks found</h2>
                                            <p>Try a different search term.</p>
                                            <p>Try adjusting your search or filters.</p>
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
                                                {sortedTasks.map(task => {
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
                        )}
                    </div>
                </>
                )
            }
        </section >
    )
}

export default TasksPage
