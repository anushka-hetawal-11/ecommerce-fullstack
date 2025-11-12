import React from 'react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const user = {
    name: "Anushka Hetawal",
    email: "anushka@example.com",
    joined: "March 2024"
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        backgroundColor: "#f9f9fb",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px 50px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          width: "420px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "100px",
            height: "100px",
            margin: "0 auto",
            borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid #ff6f61",
            marginBottom: "20px",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="Profile"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        <h2 style={{ marginBottom: "4px", color: "#333" }}>{user.name}</h2>
        <p style={{ color: "#777", marginBottom: "16px" }}>{user.email}</p>
        <p style={{ fontSize: "0.9rem", color: "#999" }}>
          Joined: {user.joined}
        </p>

        <hr style={{ margin: "24px 0", border: "none", borderTop: "1px solid #eee" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link
            to="/orders"
            style={{
              backgroundColor: "#ff6f61",
              color: "white",
              padding: "10px 0",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "500",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#e45b50")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#ff6f61")}
          >
            My Orders
          </Link>

          <button
            onClick={() => alert("Logout placeholder")}
            style={{
              backgroundColor: "#fff",
              border: "1.5px solid #ff6f61",
              color: "#ff6f61",
              padding: "10px 0",
              borderRadius: "8px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#ff6f61";
              e.target.style.color = "#fff";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#fff";
              e.target.style.color = "#ff6f61";
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
