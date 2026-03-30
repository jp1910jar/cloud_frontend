import React from "react";
import { motion } from "framer-motion";
import { FaAws, FaMicrosoft, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./cloudaccounts.css";

const CloudAccounts = () => {
  const navigate = useNavigate();

  const clouds = [
    {
      name: "AWS",
      icon: <FaAws />,
      desc: "Manage EC2, S3, IAM and other AWS services",
      color: "#ff9900",
    },
    {
      name: "Azure",
      icon: <FaMicrosoft />,
      desc: "Manage Virtual Machines and Azure resources",
      color: "#0078D4",
    },
    {
      name: "GCP",
      icon: <FaGoogle />,
      desc: "Manage Compute Engine and GCP services",
      color: "#DB4437",
    },
  ];

  const handleClick = (cloud) => {
    if (cloud === "AWS") navigate("/aws-accounts");
    if (cloud === "Azure") alert("Azure page coming soon");
    if (cloud === "GCP") alert("GCP page coming soon");
  };

  return (
    <div className="cloud-container">
      <h1 className="page-title">Cloud Accounts</h1>

      <div className="card-grid">
        {clouds.map((cloud, index) => (
          <motion.div
            key={index}
            className="cloud-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="icon" style={{ color: cloud.color }}>
              {cloud.icon}
            </div>

            <h2>{cloud.name}</h2>
            <p>{cloud.desc}</p>

            <button
              className="connect-btn"
              onClick={() => handleClick(cloud.name)}
            >
              Connect Account
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CloudAccounts;