import { motion } from "framer-motion";

const UpdateHandover = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 16px",
        background: "linear-gradient(135deg,#0b1220,#1f2937,#4f46e5)",
        color: "white",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ maxWidth: "980px", margin: "0 auto" }}
      >
        <h1 style={{ margin: 0, fontSize: "30px", fontWeight: 800 }}>
          Update Handover
        </h1>
        <p style={{ marginTop: "8px", color: "rgba(226,232,240,0.85)" }}>
          Placeholder page. Connect this to your API to fetch and update records.
        </p>

        <div
          style={{
            marginTop: "16px",
            background: "rgba(15,23,42,0.75)",
            border: "1px solid rgba(148,163,184,0.28)",
            borderRadius: "18px",
            padding: "16px",
            boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "14px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "rgba(226,232,240,0.9)",
                  marginBottom: "6px",
                }}
              >
                Record ID
              </div>
              <input
                placeholder="e.g. HND-1001"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.35)",
                  color: "white",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "rgba(226,232,240,0.9)",
                  marginBottom: "6px",
                }}
              >
                Status
              </div>
              <select
                defaultValue=""
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.35)",
                  color: "white",
                  outline: "none",
                }}
              >
                <option value="" disabled>
                  Select status
                </option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginTop: "16px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: 800,
              color: "white",
              background:
                "linear-gradient(135deg, rgba(59,130,246,1), rgba(99,102,241,1))",
              boxShadow: "0 16px 40px rgba(59,130,246,0.25)",
            }}
          >
            Update Record (demo)
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default UpdateHandover;

