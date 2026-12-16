import { type ChangeEvent, type RefObject } from "react";
import { Bell, Menu, Search } from "lucide-react";
import { useLocation } from "react-router";

import "./header.css"

interface HeaderProps {
    searchQuery: string,
    onSearchChange: (value: string) => void
    onMenuToggle: () => void
    isSidebarOpen: boolean
    menuButtonRef: RefObject<HTMLButtonElement | null>
}

const routeTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/projects": "Projects",
    "/dashboard/tasks": "Tasks",
    "/dashboard/users": "Users",
}

function Header({ searchQuery, onSearchChange, onMenuToggle, isSidebarOpen, menuButtonRef }: HeaderProps) {
    const { pathname } = useLocation();

    return (
        <header className="dashboard-header">
            <div className="header-heading-div" >
                <button
                    type="button"
                    onClick={onMenuToggle}
                    className="sidebar-toggle"
                    aria-label="Toggle navigation"
                    aria-controls="dashboard-sidebar"
                    aria-expanded={isSidebarOpen}
                    ref={menuButtonRef}
                >
                    <Menu size={20} aria-hidden="true" />
                </button>
                <div className="header-heading">
                    <h1>{routeTitles[pathname] ?? "Dashboard"}</h1>
                </div>
            </div>

            <div className="header-actions">
                <div className="header-search">
                    <label htmlFor="dashboard-search">
                        <Search size={18} aria-hidden="true" />
                    </label>
                    <input
                        id="dashboard-search"
                        type="search"
                        aria-label="Search dashboard"
                        name="searchQuery"
                        value={searchQuery}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
                        placeholder="Search..."
                    />
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                >
                    <Bell size={20} aria-hidden="true" />
                </button>

                <div className="header-profile">
                    <span aria-hidden="true">A</span>
                    <span>Admin</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
