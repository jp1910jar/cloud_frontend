import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaServer,
  FaUsers,
  FaDatabase,
  FaGlobe,
  FaUserShield
} from "react-icons/fa";
import "./inventory.css";

const Inventory = () => {
  const [search, setSearch] = useState("");

  const stats = [
    { title: "Total Resources", value: 24, icon: <FaDatabase /> },
    { title: "Servers", value: 10, icon: <FaServer /> },
    { title: "IAM Users", value: 8, icon: <FaUserShield /> },
    { title: "Regions", value: 4, icon: <FaGlobe /> },
  ];

  const resources = [
    { name: "Web Server", type: "EC2", region: "ap-south-1", status: "running" },
    { name: "DB Instance", type: "RDS", region: "us-east-1", status: "stopped" },
    { name: "S3 Bucket", type: "Storage", region: "eu-west-1", status: "active" },
  ];

  const filtered = resources.filter((res) =>
    res.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inventory-page">

      {/* Header */}
      <div className="inventory-header">
        <div>
          <h1>Inventory Overview</h1>
          <p>Manage all your cloud resources in one place</p>
        </div>

        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Stats */}
      <div className="inventory-stats">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            className="inventory-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <div className="inventory-table">
        <h2>Resources</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Region</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((res, i) => (
              <tr key={i}>
                <td>{res.name}</td>
                <td>{res.type}</td>
                <td>{res.region}</td>
                <td>
                  <span className={`status ${res.status}`}>
                    {res.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;