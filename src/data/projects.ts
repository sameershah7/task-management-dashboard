import type { Project, } from "../types/index"

export const projects: Project[] = [
    {
        id: 'proj-001',
        name: 'Website Redesign',
        description: 'Redesign the company website with improved accessibility, performance, and responsive layouts.',
        status: 'active',
        dueDate: '2026-12-28',
        assignedUserIds: ['user-002', 'user-003', 'user-004'],
    },
    {
        id: 'proj-002',
        name: 'API Authentication Migration',
        description: 'Implement secure authentication and migrate existing API endpoints.',
        status: 'planning',
        dueDate: '2027-01-15',
        assignedUserIds: ['user-001', 'user-005', 'user-007'],
    },
    {
        id: 'proj-003',
        name: 'Analytics Dashboard',
        description: 'Build an interactive dashboard for monitoring business performance.',
        status: 'active',
        dueDate: '2027-01-10',
        assignedUserIds: ['user-005', 'user-006', 'user-008'],
    },
    {
        id: 'proj-004',
        name: 'Customer Support Portal',
        description: 'Develop a centralized platform for managing customer support requests.',
        status: 'on-hold',
        dueDate: '2027-01-25',
        assignedUserIds: ['user-002', 'user-006'],
    },
    {
        id: 'proj-005',
        name: 'Component Design System',
        description: 'Create reusable UI components and consistent design tokens.',
        status: 'completed',
        dueDate: '2026-12-05',
        assignedUserIds: ['user-003', 'user-004', 'user-008'],
    },
    {
        id: 'proj-006',
        name: 'Legacy Admin Panel',
        description: 'Modernize the existing internal administration interface.',
        status: 'cancelled',
        dueDate: '2026-12-08',
        assignedUserIds: ['user-001', 'user-007'],
    },
];
