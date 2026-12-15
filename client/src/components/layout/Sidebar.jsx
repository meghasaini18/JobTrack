
const navigationItems = [
  "Dashboard",
  "Applications",
  "Calendar",
  "Analytics",
  "Settings",
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">JobTrack</h2>

      <nav className="sidebar-menu">
        {navigationItems.map((item) => (
          <a
            href="#"
            key={item}
            className={item === "Dashboard" ? "active" : ""}
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
