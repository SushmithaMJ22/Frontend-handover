import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SuperAdmin() {

  const navigate = useNavigate();

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
        padding: "40px",
        color: "white",
        textAlign: "center"
      }}
    >

      {/* Page Title */}

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ fontSize: "36px", marginBottom: "10px" }}
      >
        👑 Super Admin Panel
      </motion.h1>

      <p style={{ marginBottom: "40px", fontSize: "18px" }}>
        Manage system users and access roles
      </p>

      {/* Buttons Container */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap"
        }}
      >

        {/* CREATE ADMIN CARD */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/create-admin")}
          style={cardStyle}
        >
          <h2>🛠 Create Admin</h2>

          <p>
            Add administrators who can manage project handovers.
          </p>

          <button style={buttonStyle}>
            Create Admin
          </button>
        </motion.div>


        {/* CREATE USER CARD */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/create-user")}
          style={cardStyle}
        >
          <h2>👤 Create User</h2>

          <p>
            Add users with view-only access to project handovers.
          </p>

          <button style={buttonStyle}>
            Create User
          </button>
        </motion.div>

      </div>

    </div>
  );
}


/* CARD STYLE */

const cardStyle = {
  background: "white",
  color: "#333",
  padding: "30px",
  width: "260px",
  borderRadius: "12px",
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};


/* BUTTON STYLE */

const buttonStyle = {
  marginTop: "15px",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#6366f1",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};
