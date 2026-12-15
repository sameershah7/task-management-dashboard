import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useOutletContext } from "react-router";
import type {
    TaskStatus,
    TaskPriority,
    DashboardContextType,
    Task
} from "../../../types/index"
import "./task-form.css"

interface TaskFormProps {
    onClose: () => void,
    updateTaskData: Task | null
}

interface TaskFormData {
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
    projectId: string;
    assigneeId: string;
}
const initialState: TaskFormData = {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: '',
    projectId: '',
    assigneeId: '',
}


const validStatuses: TaskStatus[] = [
    "todo",
    "in-progress",
    "in-review",
    "completed"
]
const validPriorities: TaskPriority[] = [
    "low",
    "medium",
    "high",
    "urgent"
]

function TaskForm({ onClose, updateTaskData }: TaskFormProps) {
    const [form, setForm] = useState<TaskFormData>(() => {
        if (!updateTaskData) return initialState
        return {
            title: updateTaskData.title,
            description: updateTaskData.description,
            status: updateTaskData.status,
            priority: updateTaskData.priority,
            dueDate: updateTaskData.dueDate,
            projectId: updateTaskData.projectId,
            assigneeId: updateTaskData.assigneeId,
        };
    })
    const { projectsData, setTasksData, usersData } = useOutletContext<DashboardContextType>()
    const [error, setError] = useState("")

    const handleChange = (e:
        ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev, [name]: value,
            ...(name === 'projectId' ? { assigneeId: '' } : {})
        }))

        setError("");
    }

    const selectedProject = projectsData.find(project =>
        project.id === form.projectId
    );

    const availableUsers = usersData.filter(user =>
        selectedProject?.assignedUserIds.includes(user.id)
    );

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            status: form.status,
            priority: form.priority,
            dueDate: form.dueDate,
            projectId: form.projectId,
            assigneeId: form.assigneeId
        }

        if (!payload.title) {
            return setError("Task title is required.");
        }

        if (!payload.description) {
            return setError("Task description is required.");
        }

        if (!payload.dueDate) {
            return setError("Please select a due date.");
        }

        const hasInvalidDueDate = Number.isNaN(
            Date.parse(payload.dueDate)
        )

        if (hasInvalidDueDate) {
            return setError("Please enter a valid task deadline")
        }

        if (!selectedProject) {
            return setError("Please select a valid project.");
        }

        if (availableUsers.length === 0) {
            return setError("This project has no assigned users.")
        }

        if (!payload.assigneeId) {
            return setError("Please select an assignee.");
        }

        if (payload.dueDate > selectedProject.dueDate) {
            return setError("Task deadline cannot exceed the project deadline.");
        }

        if (!availableUsers.some(user => user.id === payload.assigneeId)) {
            return setError("Please select a valid project assignee.");
        }

        // valid task status
        const hasInvalidStatus = !validStatuses.includes(
            payload.status
        )
        if (hasInvalidStatus) {
            setError("Please select a valid task status")
            return;
        }

        // Valid task priority
        const hasInvalidPriority = !validPriorities.includes(
            payload.priority
        )
        if (hasInvalidPriority) {
            setError("Please select a valid task priority.")
            return
        }

        if (updateTaskData) {
            setTasksData(prev => prev.map(task =>
                task.id === updateTaskData.id
                    ? { id: updateTaskData.id, ...payload }
                    : task
            ))
        }
        else {
            setTasksData(prev => [...prev, { id: crypto.randomUUID(), ...payload }
            ])
        }
        onClose();
    }

    return (
        <div className="task-form-container">
            <h2 className="task-form-heading">{updateTaskData ? 'Update Task' : 'Add Task'}</h2>

            <form
                className="task-form"
                onSubmit={handleSubmit}
            >

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Enter task title"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter task description"
                        rows={4}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select id="status"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >

                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="in-review">In Review</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="priority">Priority</label>
                        <select
                            id="priority"
                            name="priority"
                            value={form.priority}
                            onChange={handleChange}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="dueDate">Due Date</label>
                    <input
                        type="date"
                        id="dueDate"
                        name="dueDate"
                        value={form.dueDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="projectId">Project</label>
                        <select
                            id="projectId"
                            name="projectId"
                            value={form.projectId}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>
                                Select a project
                            </option>
                            {projectsData.map(project => (
                                <option key={project.id} value={project.id}>{project.name}</option>
                            ))}

                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="assigneeId">Assignee</label>
                        <select
                            id="assigneeId"
                            name="assigneeId"
                            value={form.assigneeId}
                            onChange={handleChange}
                            disabled={!selectedProject || availableUsers.length === 0}
                            required
                        >
                            <option value="" disabled>
                                Select an assignee
                            </option>
                            {availableUsers.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
                        </select>
                    </div>
                </div>
                <div className="form-actions">

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        {updateTaskData ? 'Update Task' : 'Add Task'}
                    </button>

                </div>
            </form >
        </div >
    )
}

export default TaskForm
