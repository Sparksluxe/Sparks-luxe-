import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Customer from "./pages/Customer";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#ff9900", color: "white" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/admin" style={{ marginRight: "10px" }}>Admin</Link>
        <Link to="/customer">Customer</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/customer" element={<Customer />} />
      </Routes>
    </Router>
  );
}

export default App;
