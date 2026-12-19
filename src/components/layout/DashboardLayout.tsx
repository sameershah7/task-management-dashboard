import { Outlet, useLocation } from "react-router"
import { useEffect, useRef, useState } from 'react';

import type { Project, Task, User } from '../../types';
import {
    loadDashboardData,
    saveDashboardData,
} from "../../utils/dashboardStorage";

import Sidebar from "./Sidebar"
import Header from "./Header"

import "./dashboard-layout.css"

import { projects } from '../../data/projects';
import { tasks } from "../../data/tasks";
import { users } from "../../data/users"


function DashboardLayout() {
    const [loadResult] = useState(() => loadDashboardData())

    const canSaveData =
        loadResult.status === "success" ||
        loadResult.status === "missing";

    const initialData = loadResult.status === "success"
        ? loadResult.data : null
    const [projectsData, setProjectsData] = useState<Project[]>(
        initialData?.projects ?? projects
    );
    const [tasksData, setTasksData] = useState<Task[]>(
        initialData?.tasks ?? tasks
    );
    const [usersData, setUsersData] = useState<User[]>(
        initialData?.users ?? users
    );
    const [searchQuery, setSearchQuery] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia("(max-width: 767px)").matches
    );
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const wasSideBarOpen = useRef(false)

    //SearchQuery empty at navigation
    const { pathname } = useLocation();
    const [previousPath, setPreviousPath] = useState(pathname)

    if (previousPath !== pathname) {
        setPreviousPath(pathname)
        setSearchQuery("")
    }

    // For Saving Data
    useEffect(() => {
        if (!canSaveData) return
        const saveData = {
            projects: projectsData,
            tasks: tasksData,
            users: usersData
        }
        const isSaved = saveDashboardData(saveData)
        if (!isSaved) {
            console.warn("Dashboard changes could not be saved.");
        }
    }, [projectsData, tasksData, usersData, canSaveData])

    useEffect(() => {
        if (!isSidebarOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsSidebarOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [isSidebarOpen])


    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 767px)");
        const handleChange = () => {
            setIsMobile(mediaQuery.matches)
        }

        mediaQuery.addEventListener("change", handleChange)
        return () => {
            mediaQuery.removeEventListener("change", handleChange)
        }
    }, [])


    useEffect(() => {
        if (wasSideBarOpen.current === true && !isSidebarOpen && isMobile) {
            menuButtonRef.current?.focus()
        }

        wasSideBarOpen.current = isSidebarOpen

    }, [isSidebarOpen, isMobile])


    return (
        <div className="dashboard-layout">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {isSidebarOpen && (
                <div
                    className="sidebar-backdrop"
                    onClick={() => setIsSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            <main
                className="dashboard-main"
                inert={isSidebarOpen && isMobile}
            >
                <Header
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    isSidebarOpen={isSidebarOpen}
                    onMenuToggle={() => setIsSidebarOpen(prev => !prev)}
                    menuButtonRef={menuButtonRef}
                />

                <div className="dashboard-content">
                    <Outlet context={{
                        projectsData,
                        setProjectsData,

                        tasksData,
                        setTasksData,

                        usersData,
                        setUsersData,

                        searchQuery,
                    }} />
                </div>
            </main>
        </div >
    )
}

export default DashboardLayout
