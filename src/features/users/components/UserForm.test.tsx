// @vitest-environment jsdom
import { test, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import UserForm from "./UserForm";

vi.mock("react-router", () => ({
    useOutletContext: () => ({
        usersData: [
            {
                id: "user-101",
                name: "Shah",
                email: "shah@example.com",
                role: "admin"
            },
        ],
        setUsersData: vi.fn()
    })
}));

test("rejects duplicate email addresses", () => {
    const onClose = vi.fn();

    render(
        <UserForm
            onClose={onClose}
            updateUserData={null}
        />
    )

    const nameInput = screen.getByLabelText("Name")
    const emailInput = screen.getByLabelText("Email")
    const addUserBtn = screen.getByRole("button", { name: "Add User" })

    fireEvent.change(nameInput, {
        target: { value: "Ali" }
    })

    fireEvent.change(emailInput, {
        target: { value: "shah@example.com" }
    })

    fireEvent.click(addUserBtn)

    const error = screen.getByRole("alert")

    expect(error.textContent).toBe("Email is already taken")
    expect(onClose).not.toHaveBeenCalled()
})
