import { useState, type ChangeEvent } from 'react';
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

type ProjectSort =
    | "default"
    | "name-asc"
    | "name-desc"
    | "date-asc"
    | "date-desc"


function ProjectsPage() {
    const {
        projectsData,
        setProjectsData,
        tasksData,
        searchQuery
    } = useOutletContext<DashboardContextType>();
    const [updateProjectData, setUpdateProjectData] = useState<Project | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "all">("all")
    const [sortBy, setSortBy] = useState<ProjectSort>("default")

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredProjects = projectsData.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(normalizedQuery) ||
            project.description.toLowerCase().includes(normalizedQuery);

        const matchesStatus = selectedStatus === "all" || project.status === selectedStatus

        return matchesSearch && matchesStatus;
    });

    const getSortedProjects = () => {
        switch (sortBy) {
            case "name-asc":
                return filteredProjects.toSorted(
                    (a, b) => a.name.localeCompare(b.name)
                )
            case "name-desc":
                return filteredProjects.toSorted(
                    (a, b) => b.name.localeCompare(a.name)
                )
            case "date-asc":
                return filteredProjects.toSorted(
                    (a, b) => a.dueDate.localeCompare(b.dueDate)
                )
            case "date-desc":
                return filteredProjects.toSorted(
                    (a, b) => b.dueDate.localeCompare(a.dueDate)
                )
            default:
                return filteredProjects
        }
    }

    const sortedProjects = getSortedProjects();

    const changeSelectStatus = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedStatus(e.target.value as ProjectStatus | "all")
    }

    const changeSortBy = (e: ChangeEvent<HTMLSelectElement>) => {
        setSortBy(e.target.value as ProjectSort)
    }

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

                        <div className="projects-actions-group">
                            <label htmlFor='selected-status'>Status</label>
                            <select
                                id="selected-status"
                                name="selectedStatus"
                                value={selectedStatus}
                                onChange={changeSelectStatus}
                            >
                                <option value="all">All</option>
                                <option value="planning">Planning</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                                <option value="on-hold">On Hold</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        <div className="projects-actions-group">
                            <label htmlFor='sort-by'>Sort</label>
                            <select
                                id="sort-by"
                                name="sortBy"
                                value={sortBy}
                                onChange={changeSortBy}
                            >
                                <option value="default">Default order</option>
                                <option value="name-asc">Name (A-Z)</option>
                                <option value="name-desc">Name (Z-A)</option>
                                <option value="date-asc">Earliest due date</option>
                                <option value="date-desc">Latest due date</option>
                            </select>
                        </div>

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
                                {sortedProjects.length === 0 ?
                                    <div className="projects-empty-state">
                                        <h2>No matching projects found</h2>
                                        <p>Try a different search term.</p>
                                    </div>
                                    : (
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
                                                {sortedProjects.map(project => (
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
                                    )}
                            </div>
                        )}
                </>
            )
            }
        </section >
    );
}

export default ProjectsPage;
