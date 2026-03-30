import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaPlay, FaStop, FaServer } from "react-icons/fa";
import "./instances.css";

const Instances = () => {
  const { accountId } = useParams();

  const [instances, setInstances] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // 🔥 Account Name Mapping (replace later with API)
  const accountNameMap = {
    "aws-1": "AWS Production",
    "aws-2": "AWS Staging",
    "azure-1": "Azure Infra",
    "gcp-1": "GCP Analytics",
  };

  useEffect(() => {
    setInstances([
      { id: "i-123", name: "Web Server", status: "running" },
      { id: "i-456", name: "Database Server", status: "stopped" },
      { id: "i-789", name: "Backend API", status: "running" },
    ]);
  }, [accountId]);

  // 🔍 Filtering
  const filtered = instances.filter((inst) => {
    const matchSearch = inst.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "All" || inst.status === statusFilter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="instances-container">

      {/* 🔥 Header */}
      <div className="instances-header">
        <div>
          <h1>
            {accountNameMap[accountId] || accountId}
          </h1>
          <p className="subtext">
            Manage all servers for this cloud account
          </p>
        </div>

        <div className="filters">
          {/* Search */}
          <input
            type="text"
            placeholder="Search instances..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="running">Running</option>
            <option value="stopped">Stopped</option>
          </select>
        </div>
      </div>

      {/* Table Header */}
      <div className="table-header">
        <span>Name</span>
        <span>Status</span>
        <span style={{ textAlign: "right" }}>Actions</span>
      </div>

      {/* Instances List */}
      {filtered.map((inst, index) => (
        <motion.div
          key={inst.id}
          className="instance-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {/* Name */}
          <div className="name">
            <FaServer /> {inst.name}
          </div>

          {/* Status */}
          <div className="status-container">
            <span className={`status ${inst.status}`}>
              {inst.status}
            </span>
          </div>

          {/* Actions */}
          <div className="actions">
            <button
              className="start"
              disabled={inst.status === "running"}
            >
              <FaPlay />
            </button>

            <button
              className="stop"
              disabled={inst.status === "stopped"}
            >
              <FaStop />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Instances;