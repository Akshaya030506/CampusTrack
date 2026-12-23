
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2 className="logo">CampusTrack</h2>

      <nav>
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/tasks">
          Tasks
        </NavLink>

        <NavLink to="/dsa">
          DSA Tracker
        </NavLink>

        <NavLink to="/study">
          Study Tracker
        </NavLink>

        <NavLink to="/placements">
          Placement Tracker
        </NavLink>
      </nav>

    </aside>
  );
}

export default Sidebar;
