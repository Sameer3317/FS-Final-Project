// src/pages/AdminDashboard.jsx
import React from "react";

function AdminDashboard() {
    console.log("✅ AdminDashboard component is rendering...");
    return (
    <div style={{ textAlign: "center", padding: "50px", backgroundColor: "#000000ff" }}>
    <h2>Welcome, Admin! You have full access.</h2>
    <p>You can manage users, roles, and content here.</p>
    </div>
    );
}

export default AdminDashboard;
