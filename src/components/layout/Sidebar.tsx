import { NavLink } from "react-router";
import {
    LayoutDashboard,
    FolderKanban,
    ListChecks,
    Users,
    X,
} from "lucide-react"
import { useEffect, useRef } from "react";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const asideRef = useRef<HTMLElement>(null)

    useEffect(() => {
        if (!isOpen) return
        closeButtonRef.current?.focus();

        const handleKey = (e: KeyboardEvent) => {
            if (e.key !== "Tab") return;
            const focusableElements = asideRef.current?.querySelectorAll<HTMLElement>(
                "button, a[href]"
            );
            if (!focusableElements?.length) return;

            const firstItem = focusableElements[0];
            const lastItem = focusableElements[focusableElements.length - 1];
            const currentFocus = document.activeElement


            if (e.shiftKey && currentFocus === firstItem) {
                e.preventDefault()
                lastItem.focus()
            }
            else if (!e.shiftKey && currentFocus === lastItem) {
                e.preventDefault()
                firstItem?.focus()
            }
        }
        window.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("keydown", handleKey)
        }
    }, [isOpen]);

    return (
        <aside
            ref={asideRef}
            className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
            id="dashboard-sidebar"
        >
            <div className="sidebar-brand">
                <h2>FlowDesk</h2>
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    className="sidebar-close"
                    aria-label="Close navigation"
                >
                    <X size={24} aria-hidden="true" />
                </button>
            </div>

            <nav aria-label="Main navigation">
                <ul>
                    <li>
                        <NavLink
                            onClick={onClose}
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            <LayoutDashboard size={20} aria-hidden="true" />
                            Overview
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            onClick={onClose}
                            to="/dashboard/projects"
                        >
                            <FolderKanban size={20} aria-hidden="true" />
                            Projects
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            onClick={onClose}
                            to="/dashboard/tasks"
                        >
                            <ListChecks size={20} aria-hidden="true" />
                            Tasks
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            onClick={onClose}
                            to="/dashboard/users"
                        >
                            <Users size={20} aria-hidden="true" />
                            Users
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}

export default Sidebar;
