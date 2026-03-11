import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CreateAdmin = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#4f46e5,#9333ea)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "32px",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 20px 40px rgba(15,23,42,0.25)",
        }}
      >
        <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>
          Create Admin
        </h1>
        <p style={{ marginBottom: "24px", color: "#6b7280" }}>
          Add a new administrator with elevated permissions.
        </p>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <label
              htmlFor="name"
              style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter full name"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="admin@example.com"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              htmlFor="role"
              style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
            >
              Role
            </label>
            <select
              id="role"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
              defaultValue=""
            >
              <option value="" disabled>
                Select role
              </option>
              <option value="super-admin">Super Admin</option>
              <option value="project-admin">Project Admin</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              marginTop: "8px",
              padding: "10px 16px",
              borderRadius: "999px",
              border: "none",
              background:
                "linear-gradient(135deg, rgba(79,70,229,1), rgba(147,51,234,1))",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Save Admin
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{
              marginTop: "4px",
              padding: "10px 16px",
              borderRadius: "999px",
              border: "1px solid #e5e7eb",
              background: "white",
              color: "#4b5563",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Back
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateAdmin;

