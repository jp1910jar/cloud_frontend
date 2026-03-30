import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaAws } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./accounts.css";

const AwsAccounts = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const accounts = [
    { id: "aws-1", name: "Production Account", region: "ap-south-1" },
    { id: "aws-2", name: "Staging Account", region: "us-east-1" },
    { id: "aws-3", name: "Development Account", region: "eu-west-1" },
  ];

  const filtered = accounts.filter((acc) =>
    acc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="accounts-container">

      {/* Header */}
      <div className="accounts-header">
        <div>
          <h1><FaAws /> AWS Accounts</h1>
          <p>Manage your AWS cloud accounts</p>
        </div>

        <input
          type="text"
          placeholder="Search AWS accounts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="accounts-grid">
        {filtered.map((acc, index) => (
          <motion.div
            key={acc.id}
            className="account-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/accounts/${acc.id}/instances`)}
          >
            <h2>{acc.name}</h2>
            <p>Region: {acc.region}</p>

            <button className="view-btn">
              View Servers →
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AwsAccounts;