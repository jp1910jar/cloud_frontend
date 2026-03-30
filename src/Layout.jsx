import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTachometerAlt,
  FaUsers,
  FaServer,
  FaDatabase,
  FaClock,
  FaChartBar,
  FaCog,
  FaCloud
} from "react-icons/fa";
import "./layout.css";

const Layout = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const isActive = (path) => location.pathname.startsWith(path);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <motion.div
        className="sidebar"
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="logo">⚡ EC2 Panel</h2>

        <ul className="menu">

          {/* Dashboard */}
          <li className={isActive("/dashboard") ? "active" : ""}>
            <Link to="/dashboard" className="sidebar-link">
              <FaTachometerAlt /> <span>Dashboard</span>
            </Link>
          </li>

          {/* Users / Customers with submenu */}
          <li className={isActive("/customers") ? "active" : ""}>
            <div
              className="sidebar-link"
              onClick={() => toggleMenu("customers")}
              style={{ cursor: "pointer" }}
            >
              <FaUsers /> <span>Users / Customers</span>
            </div>

            {openMenu === "customers" && (
              <ul className="submenu">
                <li className={isActive("/customers") ? "active" : ""}>
                  <Link to="/customers">All Customers</Link>
                </li>
                <li className={isActive("/cloud-accounts") ? "active" : ""}>
                  <Link to="/cloud-accounts">
                    <FaCloud /> Cloud Accounts
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Inventory */}
          <li className={isActive("/inventory") ? "active" : ""}>
            <Link to="/inventory" className="sidebar-link">
              <FaServer /> <span>Inventory</span>
            </Link>
          </li>

          {/* Backup */}
          <li className={isActive("/backup") ? "active" : ""}>
            <Link to="/backup" className="sidebar-link">
              <FaDatabase /> <span>Backup</span>
            </Link>
          </li>

          {/* Scheduling */}
          <li className={isActive("/scheduling") ? "active" : ""}>
            <Link to="/scheduling" className="sidebar-link">
              <FaClock /> <span>Scheduling</span>
            </Link>
          </li>

          {/* Report */}
          <li className={isActive("/report") ? "active" : ""}>
            <Link to="/report" className="sidebar-link">
              <FaChartBar /> <span>Report</span>
            </Link>
          </li>

          {/* Settings */}
          <li className={isActive("/settings") ? "active" : ""}>
            <Link to="/settings" className="sidebar-link">
              <FaCog /> <span>Settings</span>
            </Link>
          </li>

        </ul>
      </motion.div>

      {/* Main Content */}
      <div className="main">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;