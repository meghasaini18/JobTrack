
import { NavLink } from "react-router-dom";

const navigationItems = [
  { name: "Dashboard", path: "/" },
  { name: "Applications", path: "/applications" },
  { name: "Calendar", path: "/calendar" },
  { name: "Analytics", path: "/analytics" },
  { name: "Settings", path: "/settings" },
  {name: "Profile", path: "/profile"}
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">JobTrack</h2>

      <nav className="sidebar-menu">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
