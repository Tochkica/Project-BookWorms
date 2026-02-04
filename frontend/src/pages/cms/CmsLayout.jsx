import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import "../../styles/Cms.css";

const navItems = [
    { to: "users", label: "Users" },
    { to: "books", label: "Books" },
    { to: "authors", label: "Authors" },
    { to: "reviews", label: "Reviews" },
    { to: "book-lists", label: "Book Lists" },
];

function CmsLayout() {
    const location = useLocation();

    const currentSection = navItems.find((item) =>
        location.pathname.includes(`/cms/${item.to}`)
    );

    const showAddButton =
        currentSection &&
        ["users", "books", "authors"].includes(currentSection.to) &&
        !location.pathname.endsWith("/new");

    return (
        <div className="cms-wrapper">
            <nav className="cms-sidebar">
                <h1 className="cms-sidebar-title">BookWorms CMS</h1>
                <Link to="/" className="cms-home-link">&larr; Back to Home</Link>
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={`/cms/${item.to}`}
                        className={({ isActive }) =>
                            `cms-nav-link${isActive ? " active" : ""}`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <main className="cms-content">
                <div className="cms-header">
                    <h2 className="cms-title">
                        {currentSection ? currentSection.label : "Dashboard"}
                    </h2>
                    {showAddButton && (
                        <NavLink
                            to={`/cms/${currentSection.to}/new`}
                            className="cms-add-btn"
                        >
                            +
                        </NavLink>
                    )}
                </div>
                <Outlet />
            </main>
        </div>
    );
}

export default CmsLayout;
