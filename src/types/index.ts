import type { Dispatch, SetStateAction } from "react";

export type UserRole = 'admin' | 'manager' | 'employee';

export type ProjectStatus =
    | 'planning'
    | 'active'
    | 'completed'
    | 'on-hold'
    | 'cancelled';

export type TaskStatus =
    | 'todo'
    | 'in-progress'
    | 'in-review'
    | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatarUrl?: string;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    dueDate: string;
    assignedUserIds: string[];
}

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
    projectId: string;
    assigneeId: string;
}

export interface DashboardContextType {
    projectsData: Project[];
    setProjectsData: Dispatch<SetStateAction<Project[]>>;

    tasksData: Task[];
    setTasksData: Dispatch<SetStateAction<Task[]>>;

    usersData: User[];
    setUsersData: Dispatch<SetStateAction<User[]>>;

    searchQuery: string;
}
