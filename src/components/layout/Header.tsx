import { useEffect, useRef, useState, type RefObject } from "react";
import { ArrowLeft, Bell, LogOut, Menu, Search, Settings, User } from "lucide-react";
import { useLocation } from "react-router";

import "./header.css";

interface HeaderProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onMenuToggle: () => void;
    isSidebarOpen: boolean;
    menuButtonRef: RefObject<HTMLButtonElement | null>;
    onProfile?: () => void;
    onSettings?: () => void;
    onLogout?: () => void;
}

const routeTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/projects": "Projects",
    "/dashboard/tasks": "Tasks",
    "/dashboard/users": "Users",
};

type Panel = "search" | "notifications" | "profile";

function Header(props: HeaderProps) {
    const { pathname } = useLocation();
    return <HeaderBar key={pathname} title={routeTitles[pathname] ?? "Dashboard"} {...props} />;
}

function HeaderBar({
    title, searchQuery, onSearchChange, onMenuToggle, isSidebarOpen, menuButtonRef,
    onProfile, onSettings, onLogout,
}: HeaderProps & { title: string }) {
    const [panel, setPanel] = useState<Panel | null>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const searchOpen = panel === "search";

    function toggle(next: Panel) {
        setPanel(current => current === next ? null : next);
    }

    function closeAndRestoreFocus() {
        actionsRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
        setPanel(null);
    }

    useEffect(() => {
        if (!panel) return;
        if (panel === "search") inputRef.current?.focus();

        function dismissOutside(event: Event) {
            if (event.target instanceof Node && !actionsRef.current?.contains(event.target)) {
                setPanel(null);
            }
        }

        document.addEventListener("pointerdown", dismissOutside);
        document.addEventListener("focusin", dismissOutside);
        return () => {
            document.removeEventListener("pointerdown", dismissOutside);
            document.removeEventListener("focusin", dismissOutside);
        };
    }, [panel]);

    useEffect(() => {
        const mobile = window.matchMedia("(max-width: 767px)");
        function handleResize() {
            if (mobile.matches && document.activeElement === inputRef.current) {
                setPanel("search");
            } else {
                setPanel(current => current === "search" ? null : current);
            }
        }
        mobile.addEventListener("change", handleResize);
        return () => mobile.removeEventListener("change", handleResize);
    }, []);

    const profileActions = [
        { label: "Profile", Icon: User, action: onProfile },
        { label: "Settings", Icon: Settings, action: onSettings },
        { label: "Log out", Icon: LogOut, action: onLogout },
    ];

    return (
        <header className="dashboard-header" data-panel={panel}>
            <div className="header-heading-div">
                <button
                    type="button"
                    className="header-button sidebar-toggle"
                    aria-label="Toggle navigation"
                    aria-controls="dashboard-sidebar"
                    aria-expanded={isSidebarOpen}
                    ref={menuButtonRef}
                    onClick={onMenuToggle}
                >
                    <Menu size={21} aria-hidden="true" />
                </button>
                <h1>{title}</h1>
            </div>

            <div
                className="header-actions"
                ref={actionsRef}
                onKeyDown={event => {
                    if (event.key === "Escape" && panel) {
                        event.preventDefault();
                        closeAndRestoreFocus();
                    }
                }}
            >
                <div className="header-search">
                    <button
                        type="button"
                        className="header-button search-toggle"
                        aria-label={searchOpen ? "Close search" : searchQuery ? "Open search, filter active" : "Open search"}
                        aria-controls="dashboard-search"
                        aria-expanded={searchOpen}
                        data-filtered={Boolean(searchQuery)}
                        onClick={() => toggle("search")}
                    >
                        {searchOpen ? <ArrowLeft size={21} aria-hidden="true" /> : <Search size={20} aria-hidden="true" />}
                    </button>
                    <div className="search-field">
                        <Search size={18} aria-hidden="true" />
                        <input
                            ref={inputRef}
                            id="dashboard-search"
                            type="search"
                            name="searchQuery"
                            className="search-query"
                            aria-label="Search dashboard"
                            placeholder="Search dashboard…"
                            value={searchQuery}
                            onFocus={() => { if (!searchOpen) setPanel(null); }}
                            onChange={event => onSearchChange(event.target.value)}
                        />
                    </div>
                </div>

                <div className="notifications">
                    <span className="notification-dot"></span>
                    <button
                        type="button"
                        className="header-button"
                        aria-label="Notifications"
                        aria-expanded={panel === "notifications"}
                        aria-controls="notifications-menu"
                        onClick={() => toggle("notifications")}
                    >
                        <Bell size={20} aria-hidden="true" />
                    </button>
                    <div id="notifications-menu" className="header-dropdown notifications-menu"
                        hidden={panel !== "notifications"}>
                        <strong>Notifications</strong>
                        <p>No new notifications</p>
                    </div>
                </div>

                <div className="header-profile">
                    <button
                        type="button"
                        className="header-button profile-toggle"
                        aria-label="Admin account"
                        aria-expanded={panel === "profile"}
                        aria-controls="profile-menu"
                        onClick={() => toggle("profile")}
                    >
                        <span className="header-avatar" aria-hidden="true">A</span>
                        <span className="profile-name">Admin</span>
                    </button>
                    <div id="profile-menu" className="header-dropdown profile-menu" hidden={panel !== "profile"}>
                        {profileActions.map(({ label, Icon, action }) => (
                            <button
                                type="button"
                                key={label}
                                disabled={!action}
                                onClick={() => {
                                    closeAndRestoreFocus();
                                    action?.();
                                }}
                            >
                                <Icon size={17} aria-hidden="true" />
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
