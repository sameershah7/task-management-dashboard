//@vitest-environment jsdom
import { expect, vi, test } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectForm from "./ProjectForm";

const project = {
    id: "proj-003",
    name: "Website Redesign",
    description: "Redesign the company website",
    status: "active" as const,
    dueDate: "2026-12-25",
    assignedUserIds: ["user-005"]
};

vi.mock("react-router", () => ({
    useOutletContext: () => ({
        usersData: [
            {
                id: "user-005",
                name: "Ali",
                email: "ali@example.com",
                role: "employee"
            }
        ],
        tasksData: [
            {
                id: 'task-004',
                title: 'Review website accessibility',
                description: 'Perform keyboard navigation and accessibility testing.',
                status: 'in-review',
                priority: 'medium',
                dueDate: '2026-12-12',
                projectId: 'proj-003',
                assigneeId: 'user-005',
            }
        ],
    })
}))


test("prevents removing a user with assigned tasks", () => {
    const onClose = vi.fn();
    const setProjectsData = vi.fn()

    render(
        <ProjectForm
            onClose={onClose}
            updateProjectData={project}
            setProjectsData={setProjectsData}
        />
    );

    const removeBtn = screen.getByRole("button", {
        name: "Remove Ali"
    });
    const updateBtn = screen.getByRole("button", {
        name: "Update Project"
    })

    fireEvent.click(removeBtn)
    fireEvent.click(updateBtn)

    const error = screen.getByRole("alert");
    expect(error.textContent).toBe(
        "Cannot remove a user who has assigned tasks in this project."
    )

    expect(setProjectsData).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
})
