import "./header.css"
import { Bell } from "lucide-react";

function Header() {
    return (
        <header className="dashboard-header">
            <div className="header-heading">
                <h1>Overview</h1>
            </div>

            <div className="header-actions">
                <div className="header-search">
                    <label htmlFor="dashboard-search">
                        Search
                    </label>
                    <input
                        id="dashboard-search"
                        type="search"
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
