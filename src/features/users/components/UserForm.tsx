import { useState, type ChangeEvent, type SubmitEvent } from "react"
import type { UserRole, User, DashboardContextType } from "../../../types/index"
import { useOutletContext } from "react-router";
import "./user-form.css"

interface UserFormProps {
    onClose: () => void;
    updateUserData: User | null;
}

interface UserFormData {
    name: string,
    email: string,
    role: UserRole
    avatarUrl: string;
}

const initialState: UserFormData = {
    name: "",
    email: "",
    role: "employee",
    avatarUrl: ""
}

function UserForm({ onClose, updateUserData }: UserFormProps) {

    const [formData, setFormData] = useState<UserFormData>(() => {
        if (!updateUserData) return initialState
        return {
            name: updateUserData.name,
            email: updateUserData.email,
            role: updateUserData.role,
            avatarUrl: updateUserData.avatarUrl ?? ""
        }
    })
    const { usersData, setUsersData } = useOutletContext<DashboardContextType>()
    const [error, setError] = useState<string>('')

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev, [name]: value
        }));
        setError("")
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload: UserFormData = {
            name: formData.name.trim(),
            email: formData.email.trim().toUpperCase(),
            role: formData.role,
            avatarUrl: formData.avatarUrl
        }

        if (!payload.name) {
            setError("Name is required.");
            return;
        }

        if (!payload.email) {
            setError("Email are required")
            return
        }

        const isEmailExist = usersData.some(user =>
            user.id !== updateUserData?.id
            && user.email.toLowerCase() === payload.email.toLowerCase()
        )

        if (isEmailExist) {
            setError("Email is already taken")
            return
        }

        // Update user
        if (updateUserData) {
            setUsersData(prev => prev.map(user =>
                user.id === updateUserData.id
                    ? { id: updateUserData.id, ...payload }
                    : user
            ))
        }
        // Add new user
        else {
            setUsersData(prev =>
                [...prev, { id: crypto.randomUUID(), ...payload }]
            )
        }

        onClose()
    }

    return (
        <form className="user-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <h1 className="user-form-heading">{updateUserData ? "Update User" : "Add User"}</h1>
            </div>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <div className="form-group">
                <label htmlFor="avatarUrl">Avatar URL</label>
                <input
                    type="url"
                    name="avatarUrl"
                    id="avatarUrl"
                    value={formData.avatarUrl}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="name" >Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    autoComplete="name"
                    placeholder="Enter Your Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    placeholder="Enter Your Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                    name="role"
                    id="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="admin" >Admin</option>
                    <option value="employee" >Employee</option>
                    <option value="manager" >Manager</option>
                </select>
            </div>
            <div className="form-actions">
                <button type="submit">
                    {updateUserData ? "Update User" : "Add User"}
                </button>
                <button
                    type="button"
                    onClick={onClose}
                > Cancel</button>
            </div>
        </form>

    )
}

export default UserForm
