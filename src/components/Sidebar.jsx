import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  ChartNoAxesColumn,
  Settings,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Applications", icon: BriefcaseBusiness },
    { name: "Add Application", icon: PlusCircle },
    { name: "Analytics", icon: ChartNoAxesColumn },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <BriefcaseBusiness size={25} />
        <span>JobTracker</span>
      </div>

      <div className="menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-profile">
        <div className="avatar">D</div>

        <div>
          <h4>Danish Ansari</h4>
          <p>Developer</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;