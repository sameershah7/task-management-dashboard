import { NavLink } from "react-router";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>FlowDesk</h2>
            </div>

            <nav aria-label="Main navigation">
                <ul>
                    <li>
                        <NavLink
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            Overview
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/projects">
                            Projects
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/tasks">
                            Tasks
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/users">
                            Users
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}

export default Sidebar;

