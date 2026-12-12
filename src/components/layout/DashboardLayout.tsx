import { Outlet, } from "react-router"
import { useState } from 'react';

import type { Project, Task, User } from '../../types';

import Sidebar from "./Sidebar"
import Header from "./Header"

import "./dashboard-layout.css"

import { projects } from '../../data/projects';
import { tasks } from "../../data/tasks";
import { users } from "../../data/users"

function DashboardLayout() {
    const [projectsData, setProjectsData] = useState<Project[]>(projects);
    const [tasksData, setTasksData] = useState<Task[]>(tasks);
    const [usersData, setUsersData] = useState<User[]>(users);

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Header />

                <div className="dashboard-content">
                    <Outlet context={{
                        projectsData,
                        setProjectsData,

                        tasksData,
                        setTasksData,

                        usersData,
                        setUsersData
                    }} />
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout
