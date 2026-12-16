import { Outlet } from "react-router"
import { useEffect, useRef, useState } from 'react';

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
    const [searchQuery, setSearchQuery] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia("(max-width: 767px)").matches
    );
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const wasSideBarOpen = useRef(false)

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
