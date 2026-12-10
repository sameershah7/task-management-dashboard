import { Outlet, } from "react-router"
import { useState } from 'react';
import { projects } from '../../data/projects';
import type { Project } from '../../types';

import Sidebar from "./Sidebar"
import Header from "./Header"

import "./dashboard-layout.css"

function DashboardLayout() {
    const [projectsData, setProjectsData] = useState<Project[]>(projects);
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Header />

                <div className="dashboard-content">
                    <Outlet context={{ projectsData, setProjectsData }} />
                </div>
            </main>
        </div>
    )
}
export default DashboardLayout
