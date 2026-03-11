import { motion } from "framer-motion";

const DeleteHandover = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 16px",
        background: "linear-gradient(135deg,#7f1d1d,#0b1220,#111827)",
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
          Delete Handover
        </h1>
        <p style={{ marginTop: "8px", color: "rgba(254,202,202,0.92)" }}>
          Placeholder page. Add permission checks and confirmation before deleting.
        </p>

        <div
          style={{
            marginTop: "16px",
            background: "rgba(15,23,42,0.78)",
            border: "1px solid rgba(239,68,68,0.38)",
            borderRadius: "18px",
            padding: "16px",
            boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 800,
              color: "rgba(226,232,240,0.92)",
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
              border: "1px solid rgba(239,68,68,0.35)",
              background: "rgba(2,6,23,0.35)",
              color: "white",
              outline: "none",
            }}
          />

          <div
            style={{
              marginTop: "12px",
              padding: "12px 14px",
              borderRadius: "14px",
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "rgba(254,202,202,0.92)",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            Deleting a record may be irreversible. Confirm with backend validation.
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginTop: "14px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: 900,
              color: "white",
              background:
                "linear-gradient(135deg, rgba(248,113,113,1), rgba(220,38,38,1))",
              boxShadow: "0 16px 40px rgba(220,38,38,0.25)",
            }}
          >
            Delete Record (demo)
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default DeleteHandover;

