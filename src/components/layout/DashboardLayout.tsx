import { Outlet } from "react-router"
import "./dashboard-layout.css"

import Sidebar from "./Sidebar"
import Header from "./Header"

function DashboardLayout() {
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Header />

                <div className="dashboard-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
export default DashboardLayout
