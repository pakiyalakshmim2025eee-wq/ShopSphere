
import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>MENU</h3>

      <ul>
        <li>🏠 Dashboard</li>
        <li>🛍️ Products</li>
        <li>📦 Orders</li>
        <li>👥 Customers</li>
        <li>📊 Reports</li>
        <li>⚙️ Settings</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
