import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaAws, FaMicrosoft, FaGoogle, FaServer } from "react-icons/fa";
import "./accounts.css";

const Accounts = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // 🔥 Simulated customer name (later from API)
  const customerNameMap = {
    "1": "Client A",
    "2": "Client B",
  };

  const accounts = [
    {
      id: "aws-1",
      name: "AWS Production",
      provider: "AWS",
      region: "ap-south-1",
      instances: 6,
    },
    {
      id: "aws-2",
      name: "AWS Staging",
      provider: "AWS",
      region: "us-east-1",
      instances: 3,
    },
    {
      id: "azure-1",
      name: "Azure Infra",
      provider: "Azure",
      region: "central-india",
      instances: 4,
    },
    {
      id: "gcp-1",
      name: "GCP Analytics",
      provider: "GCP",
      region: "asia-south1",
      instances: 2,
    },
  ];

  const getIcon = (provider) => {
    if (provider === "AWS") return <FaAws />;
    if (provider === "Azure") return <FaMicrosoft />;
    if (provider === "GCP") return <FaGoogle />;
  };

  // 🔍 Filtering logic
  const filteredAccounts = accounts.filter((acc) => {
    const matchSearch = acc.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || acc.provider === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="accounts-container">

      {/* Header */}
      <div className="accounts-header">
        <h1>
          Accounts of {customerNameMap[customerId] || `Customer ${customerId}`}
        </h1>

        <div className="filters">
          {/* Search */}
          <input
            type="text"
            placeholder="Search accounts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Dropdown */}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="AWS">AWS</option>
            <option value="Azure">Azure</option>
            <option value="GCP">GCP</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      <div className="accounts-grid">
        {filteredAccounts.map((acc, index) => (
          <motion.div
            key={acc.id}
            className="account-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/accounts/${acc.id}/instances`)}
          >
            <div className="account-header">
              <div className="icon">{getIcon(acc.provider)}</div>
              <span className="provider">{acc.provider}</span>
            </div>

            <h2>{acc.name}</h2>

            <p className="region">Region: {acc.region}</p>

            <div className="stats">
              <FaServer /> {acc.instances} Instances
            </div>

            <button className="view-btn">View Servers →</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Accounts;