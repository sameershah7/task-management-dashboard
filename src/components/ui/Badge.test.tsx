// @vitest-environment jsdom
import { test, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Badge from "./Badge"


test("Checking Badge", () => {
    render(<Badge label="completed" />)

    const badge = screen.getByText("completed")

    expect(badge.textContent).toBe("completed")
    // expect(badge.classList.contains("badge-success")).toBe(true)
    expect(badge.classList.contains("badge-neutral")).toBe(true)
})
