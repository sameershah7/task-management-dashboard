import type { Project, } from "../types/index"

export const projects: Project[] = [
    {
        id: 'proj-001',
        name: 'Website Redesign',
        description: 'Overhaul the corporate landing page and improve mobile responsiveness.',
        status: "planning",
        dueDate: '2026-12-20',
        assignedUserIds: ['user-101', 'user-102'],
    },
    {
        id: 'proj-002',
        name: 'API Authentication Migration',
        description: 'Upgrade legacy session tokens to OAuth 2.0 and JWT.',
        status: "active",
        dueDate: '2027-01-15',
        assignedUserIds: ['user-103'],
    },
    {
        id: 'proj-003',
        name: 'Q4 Analytics Dashboard',
        description: 'Build interactive reporting widgets for executive stakeholders.',
        status: "cancelled",
        dueDate: '2026-11-30',
        assignedUserIds: ['user-101', 'user-104', 'user-105'],
    },
];
