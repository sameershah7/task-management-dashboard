// @vitest-environment jsdom
import { test, expect, vi, describe, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import Sidebar from "./Sidebar.tsx"

describe("Sidebar", () => {

    test("calls onClose when close button is clicked", () => {
        const onClose = vi.fn()
        render(
            <MemoryRouter>
                <Sidebar isOpen={true} onClose={onClose} />
            </MemoryRouter>
        )

        const button = screen.getByRole("button", {
            name: "Close navigation"
        })

        fireEvent.click(button)
        expect(onClose).toHaveBeenCalledTimes(1);

    })

    test("calls onClose when Projects link is clicked", () => {
        const onClose = vi.fn();

        render(
            <MemoryRouter>
                <Sidebar isOpen={true} onClose={onClose} />
            </MemoryRouter>
        )

        const projectLink = screen.getByRole("link", {
            name: "Projects"
        })

        fireEvent.click(projectLink)
        expect(onClose).toHaveBeenCalledTimes(1)
    })

    afterEach(() => {
        cleanup();
    });
})
