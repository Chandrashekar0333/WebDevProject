import React from "react";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import { LayoutDashboard } from 'lucide-react'
import { MapPinned } from 'lucide-react';
import { Activity } from 'lucide-react';
import { ClipboardPlus } from 'lucide-react';
const Sidebarr = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div style={{ display: "flex"}}>
      <Sidebar
        backgroundColor="#000000"
        style={{ color: "violet",fontWeight: 'bold' }}
        collapsed={collapsed} transitionDuration={1000}
      >
        <Menu>
          <MenuItem component={<Link to="/dashboard" />} className="step2">
             
             <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <LayoutDashboard />
              {!collapsed && "Dashboard"}
            </span>
          </MenuItem>

          <MenuItem component={<Link to="/location" />} className="step3">
            <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <MapPinned />
              {!collapsed && "Locations"}
            </span>
          </MenuItem>

          <MenuItem component={<Link to="/reports" />} className="step4">
            <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Activity />
              {!collapsed && "Activity logs"}
            </span>
          </MenuItem>

          <MenuItem component={<Link to="/activity" />}>
           <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ClipboardPlus />
              {!collapsed && "Reports"}
            </span>
          </MenuItem>
        </Menu>
      </Sidebar>

     <main className="w-[50px]  bg-black" style={{ padding: 5 }}>
        <div className="w-[45px] h-screen bg-black">
          <button className="sb-button border bg-violet-500  p-2 rounded-2xl font-bold w-[40px] h-auto " onClick={() => setCollapsed(!collapsed)}>
           <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Sidebarr;
