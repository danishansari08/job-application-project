import { Search, Bell } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="search-box">
        <Search size={18} />
        <input type="text" placeholder="Search jobs, companies..." />
      </div>

      <div className="nav-right">
        <Bell size={20} className="notification" />
        <div className="nav-avatar">D</div>
      </div>
    </header>
  );
}

export default Navbar;