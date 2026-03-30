import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaServer, FaCloud } from "react-icons/fa";
import "./customers.css";

const Customers = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const customers = [
    { id: "1", name: "Client A", instances: 5, accounts: 2 },
    { id: "2", name: "Client B", instances: 8, accounts: 3 },
    { id: "3", name: "Startup X", instances: 2, accounts: 1 },
    { id: "4", name: "Enterprise Y", instances: 15, accounts: 5 },
  ];

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customers-container">
      {/* Header */}
      <div className="header">
        <h1>Customers</h1>
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="customer-grid">
        {filtered.map((c, index) => (
          <motion.div
            key={c.id}
            className="customer-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/customers/${c.id}/accounts`)}
          >
            <h2>{c.name}</h2>

            <div className="stats">
              <div>
                <FaServer /> {c.instances} Instances
              </div>
              <div>
                <FaCloud /> {c.accounts} Accounts
              </div>
            </div>

            <button className="view-btn">
              View Accounts →
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Customers;