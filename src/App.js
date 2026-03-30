import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Login from "./login";
import Signup from "./signup";

// Pages
import Dashboard from "./dashboard";
import Customers from "./customers";
import CloudAccounts from "./cloudAccounts";
import Inventory from "./inventory";
import Backup from "./backup";
import Scheduling from "./scheduling";
import Report from "./report";
import Settings from "./settings";
import AwsAccounts from "./awsaccount";
// ✅ ADD THESE
import Accounts from "./accounts";
import Instances from "./instances";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route element={<Layout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          {/* Customers */}
          <Route path="/customers" element={<Customers />} />

          {/* ✅ NEW: Accounts of customer */}
          <Route path="/customers/:customerId/accounts" element={<Accounts />} />

          {/* ✅ NEW: Instances of account */}
          <Route path="/accounts/:accountId/instances" element={<Instances />} />

          {/* Other pages */}
          <Route path="/cloud-accounts" element={<CloudAccounts />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/backup" element={<Backup />} />
          <Route path="/scheduling" element={<Scheduling />} />
          <Route path="/report" element={<Report />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/aws-accounts" element={<AwsAccounts />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;