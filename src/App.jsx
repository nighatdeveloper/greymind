import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Signup from "./Components/Signup";
import Login from "./Components/Login";

import DashboardLayout from "./Components/DashboardLayout/DashboardLayout";
import DashboardHome from "./Components/DashboardLayout/DashboardHome";
import EmployeeTable from "./Components/DashboardLayout/EmployeeTable";
import DashboardSettings from "./Components/DashboardLayout/DashboardSettings";
import Billing from "./Components/DashboardLayout/Billing";

import ReebootYou from "./Components/ReebootYou";
import Discover from "./Components/Discover";
import Privacy from "./Components/Privacy";
import Principles from "./Components/Principles";
import BackendResearch from "./Components/BackendResearch";
import RealPeople from "./Components/RealPeople";
import WorkAtHome from "./Components/WorkAtHome";
import ResearchSection from "./Components/ResearchSection";
import Testimonials from "./Components/Testimonials";
import Footer from "./Components/Footer";

import { AuthProvider } from "./Contexts/AuthContext";

function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname.startsWith("/dashboard") || location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className={!hideNavbar ? "pt-20" : ""}>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Home />} />

          {/* Other Pages */}
          <Route path="/reeboot-you" element={<ReebootYou />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/principles" element={<Principles />} />
          <Route path="/backend-research" element={<BackendResearch />} />
          <Route path="/real-people" element={<RealPeople />} />
          <Route path="/work-at-home" element={<WorkAtHome />} />
          <Route path="/research-section" element={<ResearchSection />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/footer" element={<Footer />} />

          {/* Signup & Login */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="home" element={<DashboardHome />} />
            <Route path="employee" element={<EmployeeTable />} />
            <Route path="billing" element={<Billing />} />
            <Route path="help" element={<h2>Help Page</h2>} />
            <Route path="settings" element={<DashboardSettings />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout />
      </Router>
    </AuthProvider>
  );
}
