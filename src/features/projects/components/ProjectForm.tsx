import {
    useState,
    type ChangeEvent,
    type SubmitEvent,
    type Dispatch,
    type SetStateAction,
} from 'react';

import type { Project, ProjectStatus, DashboardContextType, } from '../../../types';
import { useOutletContext } from 'react-router';
import { X } from 'lucide-react';

interface ProjectFormProps {
    updateProjectData: Project | null;
    setProjectsData: Dispatch<SetStateAction<Project[]>>;
    onClose: () => void;
}

interface ProjectFormData {
    name: string;
    description: string;
    status: ProjectStatus;
    dueDate: string;
    assignedUserIds: string[];
}

const initialState: ProjectFormData = {
    name: '',
    description: '',
    status: 'planning',
    dueDate: '',
    assignedUserIds: []
};

const validStatuses: ProjectStatus[] = [
    'planning',
    'active',
    'completed',
    'on-hold',
    'cancelled'
];



function ProjectForm({ setProjectsData, onClose, updateProjectData }: ProjectFormProps) {
    const [formData, setFormData] = useState<ProjectFormData>(() => {
        if (!updateProjectData) return initialState;
        return {
            name: updateProjectData.name,
            description: updateProjectData.description,
            status: updateProjectData.status,
            dueDate: updateProjectData.dueDate,
            assignedUserIds: updateProjectData.assignedUserIds
        };
    });

    const { tasksData, usersData } = useOutletContext<DashboardContextType>();
    const [error, setError] = useState('');
    const [searchUser, setSearchUser] = useState("");


    const filteredUsers = usersData.filter(user =>
        user.name.toLowerCase().includes(searchUser.trim().toLowerCase())
    );

    const selectedUsers = usersData.filter(user =>
        formData.assignedUserIds.includes(user.id)
    );
    const toggleUser = (userId: string) => {
        setFormData(prev => ({
            ...prev,
            assignedUserIds: prev.assignedUserIds.includes(userId)
                ? prev.assignedUserIds.filter(id => id !== userId)
                : [...prev.assignedUserIds, userId]
        }));
    };

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setError('');
    };

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const projectPayload = {
            name: formData.name.trim(),
            description: formData.description.trim(),
            status: formData.status,
            dueDate: formData.dueDate,
            assignedUserIds: [
                ...new Set(
                    formData.assignedUserIds
                        .map(id => id.trim())
                        .filter(Boolean)
                )
            ]
        };

        if (!projectPayload.name) {
            setError('Project name is required.');
            return;
        }

        if (!projectPayload.description) {
            setError('Project description is required.');
            return;
        }

        // Date verification
        const hasInvalidDueDate = Number.isNaN(
            Date.parse(projectPayload.dueDate)
        )

        if (hasInvalidDueDate) {
            setError('Please enter a valid project deadline.');
            return
        }

        // Validate assigned users.
        const hasInvalidUser = projectPayload.assignedUserIds.some(id =>
            !usersData.some(user => user.id === id)
        );

        if (hasInvalidUser) {
            setError('One or more assigned users do not exist.');
            return;
        }

        // Status
        const hasInvalidStatus = !validStatuses.includes(
            projectPayload.status
        );

        if (hasInvalidStatus) {
            setError('Please select a valid project status.');
            return
        }

        // Update project Data 
        if (updateProjectData) {
            const projectTasks = tasksData.filter(task =>
                task.projectId === updateProjectData.id
            );

            const hasInvalidAssignee = projectTasks.some(task =>
                !projectPayload.assignedUserIds.includes(task.assigneeId)
            );

            if (hasInvalidAssignee) {
                setError("Cannot remove a user who has assigned tasks in this project.");
                return;
            }

            const hasTaskDeadlineConflict = projectTasks.some(task =>
                task.dueDate > projectPayload.dueDate
            )

            if (hasTaskDeadlineConflict) {
                setError("Project deadline cannot be earlier than an existing task deadline.");
                return;
            }

            const updatedProject: Project = {
                id: updateProjectData.id,
                ...projectPayload
            };

            setProjectsData(prev =>
                prev.map(project =>
                    project.id === updatedProject.id
                        ? updatedProject
                        : project
                )
            );
        } else {
            const newProject: Project = {
                id: crypto.randomUUID(),
                ...projectPayload
            };

            setProjectsData(prev => [...prev, newProject]);
        }

        onClose();
    };

    return (
        <div className="project-form">
            <h2>
                {updateProjectData ? 'Edit Project' : 'Add Project'}
            </h2>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="status">Status</label>
                <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                    <option value="cancelled">Cancelled</option>
                </select>

                <label htmlFor="dueDate">Due Date</label>
                <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={handleChange}
                    required
                />
                <div className="project-group">
                    <label htmlFor="user-search">Assigned Users</label>

                    <div className="selected-users">
                        {selectedUsers.length === 0 && (
                            <span>No users selected</span>
                        )}

                        {selectedUsers.map(user => (
                            <div className="user-chip" key={user.id}>
                                {user.name}

                                <button
                                    type="button"
                                    onClick={() => toggleUser(user.id)}
                                    aria-label={`Remove ${user.name}`}
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <input
                        id="user-search"
                        type="search"
                        placeholder="Search users..."
                        value={searchUser}
                        onChange={e => setSearchUser(e.target.value)}
                    />

                    <div className="user-options">
                        {filteredUsers.map(user => (
                            <label className="user-option" key={user.id}>
                                <input
                                    type="checkbox"
                                    checked={formData.assignedUserIds.includes(user.id)}
                                    onChange={() => toggleUser(user.id)}
                                />
                                {user.name}
                            </label>
                        ))}

                        {filteredUsers.length === 0 && (
                            <p>No users found.</p>
                        )}
                    </div>
                </div>
                <button type="submit">
                    {updateProjectData ? 'Update Project' : 'Add Project'}
                </button>

                <button type="button" onClick={onClose}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default ProjectForm;
