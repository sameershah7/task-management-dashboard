// @vitest-environment jsdom
import { test, expect, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react";
import TaskForm from "./TaskForm";

vi.mock("react-router", () => ({
    useOutletContext: () => ({
        projectsData: [
            {
                id: "proj-003",
                name: "Website Redesign",
                description: "Redesign the company website",
                status: "active",
                dueDate: "2026-12-25",
                assignedUserIds: ["user-005"]
            }
        ],
        usersData: [
            {
                id: "user-005",
                name: "Ali",
                email: "ali@example.com",
                role: "employee"
            }
        ],
        setTasksData: vi.fn()
    })
}))


test("rejects a task deadline later than the project deadline", () => {
    const onClose = vi.fn();

    render(
        <TaskForm
            onClose={onClose}
            updateTaskData={null}
        />
    )
    const titleInput = screen.getByLabelText("Title");
    const descriptionInput = screen.getByLabelText("Description");
    const deadlineInput = screen.getByLabelText("Due Date");
    const projectInput = screen.getByLabelText("Project");
    const assigneeInput = screen.getByLabelText("Assignee");

    const addTaskBtn = screen.getByRole("button", {
        name: "Add Task"
    })

    fireEvent.change(deadlineInput, {
        target: { value: "2026-12-26" }
    })

    fireEvent.change(titleInput, {
        target: { value: "Design Navbar" }
    })

    fireEvent.change(descriptionInput, {
        target: { value: "Create a responsive navbar" }
    })

    fireEvent.change(projectInput, {
        target: { value: "proj-003" }
    })

    fireEvent.change(assigneeInput, {
        target: { value: "user-005" }
    })

    fireEvent.click(addTaskBtn)

    const error = screen.getByRole("alert")
    expect(error.textContent).toBe("Task deadline cannot exceed the project deadline.");

    expect(onClose).not.toHaveBeenCalled()
})
