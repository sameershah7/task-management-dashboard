import { useOutletContext } from "react-router"
import Badge, { type BadgeVariant } from "../../../components/ui/Badge"

import type { DashboardContextType, UserRole, User } from "../../../types"
import { useState, type ChangeEvent } from "react"
import UserForm from "../components/UserForm"

import "./users.css"

const userVariant: Record<UserRole, BadgeVariant> = {
    "admin": "primary",
    "manager": "warning",
    "employee": "neutral"
}

const userLabel: Record<UserRole, string> = {
    "admin": "Admin",
    "manager": "Manager",
    "employee": "Employee"
}

type UserSort =
    | "default"
    | "name-asc"
    | "name-desc"

function UsersPage() {
    const {
        usersData,
        setUsersData,
        tasksData,
        projectsData,
        searchQuery
    } = useOutletContext<DashboardContextType>()
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [updateUserData, setUpdateUserData] = useState<User | null>(null)
    const [selectedUserRole, setSelectedUserRole] = useState<UserRole | "all">("all")
    const [sortBy, setSortBy] = useState<UserSort>("default")

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredUsers = usersData.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(normalizedQuery) ||
            user.email.toLowerCase().includes(normalizedQuery)

        const matchesRole = selectedUserRole === "all" || user.role === selectedUserRole;

        return matchesSearch && matchesRole
    })

    const changeSelectedUserRole = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedUserRole(e.target.value as UserRole | "all")
    }

    const changeSortBy = (e: ChangeEvent<HTMLSelectElement>) => {
        setSortBy(e.target.value as UserSort)
    }

    const getSortedUsers = () => {
        switch (sortBy) {
            case "name-asc":
                return filteredUsers.toSorted((a, b) => a.name.localeCompare(b.name))

            case "name-desc":
                return filteredUsers.toSorted((a, b) => b.name.localeCompare(a.name))
            default:
                return filteredUsers
        }
    }

    const sortedUsers = getSortedUsers();

    const onClose = () => {
        setIsFormOpen(false)
        setUpdateUserData(null)
    }

    const handleDelete = (id: string) => {
        const hasAssignedTasks = tasksData.some(task =>
            task.assigneeId === id
        )
        const hasAssignedProjects = projectsData.some(project =>
            project.assignedUserIds.includes(id)
        )

        if (hasAssignedTasks) {
            window.alert(
                "Cannot delete this user because they have assigned tasks. Reassign or remove their tasks first."
            );
            return
        }

        if (hasAssignedProjects) {
            window.alert(
                "Cannot delete this user because they belong to one or more projects. Remove them from those projects first."
            );
            return
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this user? This action cannot be undone."
        );

        if (confirmed) {
            setUsersData(prev =>
                prev.filter(user =>
                    user.id !== id
                )
            )
        }
    }

    return (
        <section className="user-page">
            {isFormOpen
                ? <UserForm
                    updateUserData={updateUserData}
                    onClose={onClose}
                />
                : (
                    <>
                        <div className="user-heading">
                            <h1>Users</h1>
                            <p>Manage team members and their roles.</p>
                        </div>
                        <div className="user-actions">
                            <div className="user-actions-group">
                                <label htmlFor="selected-role">Role</label>
                                <select
                                    id="selected-role"
                                    name="selecteduserRole"
                                    value={selectedUserRole}
                                    onChange={changeSelectedUserRole}
                                >
                                    <option value="all">All</option>
                                    <option value="admin">Admin</option>
                                    <option value="manager">Manager</option>
                                    <option value="employee">Employee</option>
                                </select>
                            </div>

                            <div className="user-actions-group">
                                <label htmlFor="user-sort">Sort</label>
                                <select
                                    id="user-sort"
                                    name="sortBy"
                                    value={sortBy}
                                    onChange={changeSortBy}
                                >
                                    <option value="default">deafult</option>
                                    <option value="name-asc">Name (A-Z)</option>
                                    <option value="name-desc">Name (Z-A)</option>
                                </select>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsFormOpen(true)}
                            >
                                Add User</button>
                        </div>
                        <div className="user-table">
                            {usersData.length === 0
                                ? (
                                    <div className="user-empty-state">
                                        <h2>No users found</h2>
                                        <p>Add your first user to get started.</p>
                                    </div>
                                ) : (
                                    <div className="table-wrapper">
                                        {sortedUsers.length === 0
                                            ? (
                                                <div className="tasks-empty-state">
                                                    <h2>No matching users found</h2>
                                                    <p>Try a different search term.</p>
                                                </div>
                                            ) : (


                                                <table>
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">Avatar</th>
                                                            <th scope="col">Name</th>
                                                            <th scope="col">Email</th>
                                                            <th scope="col">Role</th>
                                                            <th scope="col">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {sortedUsers.map(user =>
                                                            <tr key={user.id}>
                                                                <td>{user.avatarUrl
                                                                    ? <img src={user.avatarUrl} alt="" />
                                                                    : <span> {user.name.trim().charAt(0).toUpperCase()}</span>
                                                                }
                                                                </td>
                                                                <td>{user.name}</td>
                                                                <td>{user.email}</td>
                                                                <td>
                                                                    <Badge
                                                                        label={userLabel[user.role]}
                                                                        variant={userVariant[user.role]}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <div className="user-table-actions">
                                                                        <button
                                                                            type="button"
                                                                            className="edit"
                                                                            onClick={() => {
                                                                                setUpdateUserData(user)
                                                                                setIsFormOpen(true)
                                                                            }}
                                                                        >
                                                                            Edit
                                                                        </button>

                                                                        <button
                                                                            className="delete"
                                                                            type="button"
                                                                            onClick={() => handleDelete(user.id)}
                                                                        >
                                                                            Delete</button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            )}
                                    </div>
                                )}
                        </div>
                    </>
                )}
        </section>
    )
}

export default UsersPage
