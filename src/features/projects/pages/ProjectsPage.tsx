import { useState } from 'react';
import { useOutletContext } from 'react-router';

import type { Project, ProjectStatus, DashboardContextType } from '../../../types';

import Badge, { type BadgeVariant } from '../../../components/ui/Badge';
import ProjectForm from '../components/ProjectForm';

import './project.css'

const statusVariants: Record<ProjectStatus, BadgeVariant> = {
    planning: 'neutral',
    active: 'primary',
    completed: 'success',
    'on-hold': 'warning',
    cancelled: 'danger'
};

const statusLabels: Record<ProjectStatus, string> = {
    planning: 'Planning',
    active: 'Active',
    completed: 'Completed',
    'on-hold': 'On Hold',
    cancelled: 'Cancelled'
};

function ProjectsPage() {
    const { projectsData, setProjectsData, tasksData } = useOutletContext<DashboardContextType>();

    const [updateProjectData, setUpdateProjectData] = useState<Project | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const onClose = () => {
        setIsFormOpen(false);
        setUpdateProjectData(null);
    };

    const handleUpdateData = (project: Project) => {
        setUpdateProjectData(project);
        setIsFormOpen(true);
    };

    const handleDeleteProject = (projectId: string) => {
        const hasTasks = tasksData.some(task =>
            task.projectId === projectId
        )

        if (hasTasks) {
            window.alert(
                "Cannot delete this project because it contains tasks. Delete or reassign its tasks first."
            );
            return
        }

        const confirmed = window.confirm(
            'Are you sure you want to delete this project?'
        );

        if (!confirmed) return;

        setProjectsData(prev =>
            prev.filter(project => project.id !== projectId)
        );
    };

    return (
        <section className="projects-page">
            {isFormOpen ? (
                <ProjectForm
                    setProjectsData={setProjectsData}
                    updateProjectData={updateProjectData}
                    onClose={onClose}
                />
            ) : (
                <>
                    <div className="projects-heading">
                        <h1>Projects</h1>
                        <p>Manage and track all your ongoing projects in one place.</p>
                    </div>

                    <div className="projects-actions">
                        <button
                            className='add-project-btn'
                            type="button"
                            onClick={() => {
                                setUpdateProjectData(null);
                                setIsFormOpen(true)
                            }}>
                            Add project
                        </button>
                    </div>


                    {projectsData.length === 0 ?
                        (
                            <div className="projects-empty-state">
                                <h2>No projects found</h2>
                                <p>Add a project to get started.</p>
                            </div>
                        ) : (
                            <div className="projects-list">
                                <table className="projects-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Project</th>
                                            <th scope="col">Description</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Due Date</th>
                                            <th scope="col">Team Members</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {projectsData.map(project => (
                                            <tr key={project.id}>
                                                <td>{project.name}</td>
                                                <td>{project.description}</td>
                                                <td>
                                                    <Badge
                                                        label={statusLabels[project.status]}
                                                        variant={statusVariants[project.status]}
                                                    />
                                                </td>
                                                <td>{project.dueDate}</td>
                                                <td>{project.assignedUserIds.length}</td>
                                                <td >
                                                    <div className='project-actions'>
                                                        <button className="edit-action" type="button" onClick={() => handleUpdateData(project)}>Edit</button>
                                                        <button className="delete-action" type="button" onClick={() => handleDeleteProject(project.id)}>Delete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                </>
            )
            }
        </section >
    );
}

export default ProjectsPage;
