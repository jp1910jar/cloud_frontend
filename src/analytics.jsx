import React from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./dashboard.css";

const Analytics = () => {
  const data = [
    { time: "Jan", usage: 30 },
    { time: "Feb", usage: 50 },
    { time: "Mar", usage: 45 },
    { time: "Apr", usage: 70 },
    { time: "May", usage: 60 },
  ];

  return (
    <motion.div
      className="dashboard-main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Analytics</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line type="monotone" dataKey="usage" stroke="#0ea5e9" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default Analytics;