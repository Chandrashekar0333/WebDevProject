
import React, { useEffect } from "react";
import Register from "../src/components/Register";
import Login from "../src/components/Login";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import Location from "./components/Location";
import Reports from "./components/Reports";
import Activitylog from "./components/Activitylog";
import { ActivityLogProvider } from "./components/Activitylogcontext";
import Sidebarr from "./components/Sidebarr";
import Protectedroute from "./components/Protectedroute";
import { LocationProvider } from "./components/Locationcontext";

const Layout = () => {
  const location = useLocation();
  const hideSidebarRoutes = ["/", "/login"];
  const shouldHideSidebar = hideSidebarRoutes.includes(location.pathname);

  return (
    <div style={{ display: "flex" }}>
      {!shouldHideSidebar && <Sidebarr />}
      <div style={{ flex: 1 }}>
        <Routes>  
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Protectedroute><Dashboard /></Protectedroute>} />
          <Route path="/activity" element={<Protectedroute><Activitylog /></Protectedroute>} />
          <Route path="/location" element={<Protectedroute><Location /></Protectedroute>} />
          <Route path="/reports" element={<Protectedroute><Reports /></Protectedroute>} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  const clientId = "88846516320-oed3t0o4vgif5chq96i84utufk0qfc05.apps.googleusercontent.com";

  

  return (
    <ActivityLogProvider>
      <LocationProvider>
        <Router>
        <Layout />
      </Router>
      </LocationProvider>
      
    </ActivityLogProvider>
  );
};

export default App;
