import React from "react";
import { motion } from "framer-motion";
import {
  FaServer,
  FaPlay,
  FaStop,
  FaChartLine,
  FaClock
} from "react-icons/fa";
import "./dashboard.css";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Instances",
      value: 5,
      icon: <FaServer />,
    },
    {
      title: "Running",
      value: 3,
      icon: <FaPlay />,
    },
    {
      title: "Stopped",
      value: 2,
      icon: <FaStop />,
    },
  ];

  const instances = [
    { name: "Web Server", status: "running", region: "ap-south-1" },
    { name: "DB Server", status: "stopped", region: "us-east-1" },
    { name: "Backend API", status: "running", region: "eu-west-1" },
  ];

  return (
    <div className="dashboard-page">

      {/* 🔥 Header */}
      <motion.div
        className="dashboard-header"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div>
          <h1>Welcome back 👋</h1>
          <p>Here’s what’s happening with your cloud today</p>
        </div>

        <div className="admin-box">👤 Admin</div>
      </motion.div>

      {/* 🔥 Stats Cards */}
      <div className="stats-grid">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            className="stat-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="stat-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔥 Main Grid */}
      <div className="dashboard-grid">

        {/* Instances Table */}
        <motion.div
          className="table-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="card-header">
            <h2>EC2 Instances</h2>
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Region</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {instances.map((inst, i) => (
                <tr key={i}>
                  <td>{inst.name}</td>

                  <td>
                    <span className={`status ${inst.status}`}>
                      {inst.status}
                    </span>
                  </td>

                  <td>{inst.region}</td>

                  <td>
                    {inst.status === "running" ? (
                      <button className="stop">Stop</button>
                    ) : (
                      <button className="start">Start</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* 🔥 Activity Panel */}
        <motion.div
          className="activity-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="card-header">
            <h2>Recent Activity</h2>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <FaPlay /> Instance started
              <span>2 min ago</span>
            </div>
            <div className="activity-item">
              <FaStop /> Instance stopped
              <span>10 min ago</span>
            </div>
            <div className="activity-item">
              <FaClock /> Backup completed
              <span>1 hour ago</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Dashboard;