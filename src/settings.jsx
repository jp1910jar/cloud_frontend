import React, { useState } from "react";
import { motion } from "framer-motion";
import "./dashboard.css";

const Settings = () => {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Settings updated!");
  };

  return (
    <motion.div
      className="dashboard-main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Settings</h2>

      <form className="settings-form" onSubmit={handleUpdate}>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Update
        </motion.button>
      </form>
    </motion.div>
  );
};

export default Settings;