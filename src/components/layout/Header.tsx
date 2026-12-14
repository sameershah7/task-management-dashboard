import { type ChangeEvent } from "react";
import "./header.css"
import { Bell } from "lucide-react";

interface HeaderProps {
    searchQuery: string,
    onSearchChange: (value: string) => void
}

function Header({ searchQuery, onSearchChange }: HeaderProps) {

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
