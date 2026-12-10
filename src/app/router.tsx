import {
    createBrowserRouter,
    Navigate
} from "react-router"

import DashboardLayout from "../components/layout/DashboardLayout"
import OverviewPage from "../features/overview/pages/OverviewPage"
import UsersPage from "../features/users/pages/UsersPage"
import ProjectsPage from "../features/projects/pages/ProjectsPage"
import TasksPage from "../features/tasks/pages/TasksPage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to={'/dashboard'} replace />
    },
    {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
            {
                element: <OverviewPage />,
                index: true
            },
            {
                path: "users",
                element: <UsersPage />
            },
            {
                path: "projects",
                element: <ProjectsPage />
            },
            {
                path: "tasks",
                element: <TasksPage />
            }
        ]
    }
])

export default router
