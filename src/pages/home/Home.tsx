import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#4f46e5,#9333ea)",
        color: "white",
        padding: "40px"
      }}
    >

      {/* HERO SECTION */}

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center", marginBottom: "60px" }}
      >
        <h1 style={{ fontSize: "40px", fontWeight: "bold" }}>
          Project Handover Management System
        </h1>

        <p style={{ marginTop: "15px", fontSize: "18px" }}>
          A centralized platform to manage project handovers efficiently.
        </p>

        <button
          onClick={() => navigate("/login")}
          style={{
            marginTop: "30px",
            padding: "12px 30px",
            borderRadius: "8px",
            border: "none",
            background: "white",
            color: "#4f46e5",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </motion.div>

      {/* ROLE CARDS */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >

        {/* SUPER ADMIN */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          onClick={() => navigate("/super-admin")}
          style={{ ...cardStyle, cursor: "pointer" }}
        >
          <h2>👑 Super Admin</h2>

          <p>Manages the entire system.</p>

          <ul>
            <li>Create Admin users</li>
            <li>Create system Users</li>
            <li>Assign roles</li>
            <li>Manage system access</li>
          </ul>
        </motion.div>



        {/* ADMIN */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          onClick={() => navigate("/admin-panel")}
          style={{ ...cardStyle, cursor: "pointer" }}
        >
          <h2>🛠 Admin</h2>

          <p>Responsible for managing project handovers.</p>

          <ul>
            <li>Create handover records</li>
            <li>View handovers</li>
            <li>Update details</li>
            <li>Delete records</li>
          </ul>
        </motion.div>


        {/* USER */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          onClick={() => navigate("/user-panel")}
          style={{ ...cardStyle, cursor: "pointer" }}
        >
          <h2>👤 User</h2>

          <p>Can access project handover data.</p>

          <ul>
            <li>View handover records</li>
            <li>Search projects</li>
            <li>Filter data</li>
            <li>Export reports</li>
          </ul>
        </motion.div>

      </div>

    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "black",
  padding: "25px",
  borderRadius: "12px",
  width: "300px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
};
