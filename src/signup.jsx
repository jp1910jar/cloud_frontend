import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./auth.css";

const Signup = () => {
  return (
    <div className="split-container">

      {/* Left Image */}
      <div className="left-panel signup-bg">
        <div className="overlay">
          <h2>Create Account</h2>
          <p>Join us and start managing EC2</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="right-panel">
        {/* Modal wrapper */}
        <motion.div
          className="form-modal"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Sign Up</h2>

          <form className="form">

            <div className="input-group">
              <input type="text" required />
              <label>Full Name</label>
            </div>

            <div className="input-group">
              <input type="email" required />
              <label>Email</label>
            </div>

            <div className="input-group">
              <input type="password" required />
              <label>Password</label>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
            >
              Sign Up
            </motion.button>
          </form>

          <p className="signup-text">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;