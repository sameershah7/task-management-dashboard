import type { Project, Task, User } from "../types/index"

export interface DashboardStorage {
    projects: Project[],
    tasks: Task[],
    users: User[],
    version: number
}

type LoadResult =
    | { status: "success"; data: DashboardStorage }
    | { status: "missing" }
    | { status: "invalid" }
    | { status: "unsupported-version" }
    | { status: "error" }


const STORAGE_KEY = "flowdesk:dashboard";
const STORAGE_VERSION = 1;

export function loadDashboardData(): LoadResult {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY)
        if (storedData === null)
            return { status: "missing" }

        const parsedData = JSON.parse(storedData)

        if (typeof parsedData !== "object" || parsedData === null)
            return { status: "invalid" }

        if (typeof parsedData.version !== "number")
            return { status: "invalid" }

        if (parsedData.version !== STORAGE_VERSION)
            return { status: "unsupported-version" }

        if (!Array.isArray(parsedData.projects)
            || !Array.isArray(parsedData.tasks)
            || !Array.isArray(parsedData.users)
        ) return { status: "invalid" }

        return { status: "success", data: parsedData }

    } catch (error) {
        if (error instanceof SyntaxError)
            return { status: "invalid" }
        return { status: "error" }
    }
}

export function saveDashboardData(
    data: Omit<DashboardStorage, "version">
): boolean {
    try {
        const newData = { ...data, version: STORAGE_VERSION }
        const serializedData = JSON.stringify(newData);
        localStorage.setItem(STORAGE_KEY, serializedData)

        return true
    }
    catch (error) {
        console.error(error)
        return false
    }
}
