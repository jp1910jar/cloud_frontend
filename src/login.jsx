import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./auth.css";
import loginImg from "./login2.png";

const Login = () => {
  return (
    <div className="split-container">
      
      {/* Left Image */}
      <div
        className="left-panel"
        style={{ backgroundImage: `url(${loginImg})` }}
      >
        <div className="overlay">
          <h2>Welcome Back</h2>
          <p>Please login to continue</p>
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
          <h2>Login</h2>
          <form className="form">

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
              Log In
            </motion.button>
          </form>

          <p className="signup-text">
            Don't have an account? <Link to="/signup">Signup</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;