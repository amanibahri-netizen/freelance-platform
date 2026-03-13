import React from "react";

const Sidebar = () => {
  return (
    <aside style={{ width: "200px", background: "#eee", padding: "1rem" }}>
      <ul>
        <li>Dashboard</li>
        <li>Projects</li>
        <li>Messages</li>
      </ul>
    </aside>
  );
};

export default Sidebar;