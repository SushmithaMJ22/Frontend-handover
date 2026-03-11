import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

type AdminCard = {
  icon: string;
  title: string;
  description: string;
  to: string;
};

const AdminPanel = () => {
  const navigate = useNavigate();

  const cards: AdminCard[] = [
    {
      icon: "➕",
      title: "Create Handover",
      description: "Add a new project handover record.",
      to: "/add-handover",
    },
    {
      icon: "📋",
      title: "View Handover",
      description: "View and search existing handover records.",
      to: "/view-handover",
    },
    {
      icon: "✏",
      title: "Update Handover",
      description: "Edit details of an existing handover record.",
      to: "/update-handover",
    },
    {
      icon: "🗑",
      title: "Delete Handover",
      description: "Remove an existing handover record safely.",
      to: "/delete-handover",
    },
    {
      icon: "📊",
      title: "Reports",
      description: "View summaries and export reports.",
      to: "/reports",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0b1220,#1e1b4b,#4f46e5,#9333ea)",
        padding: "40px 24px",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "980px",
          margin: "0 auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ textAlign: "center", marginBottom: "34px" }}
        >
          <h1
            style={{
              fontSize: "36px",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            Admin Dashboard
          </h1>
          <p style={{ fontSize: "16px", color: "rgba(249,250,251,0.8)" }}>
            Choose an action to manage handovers.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "22px",
            justifyContent: "center",
            alignItems: "stretch",
            maxWidth: "980px",
            margin: "0 auto",
          }}
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 0 1px rgba(165,180,252,0.45), 0 22px 60px rgba(99,102,241,0.35)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(card.to)}
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,23,42,0.86), rgba(30,27,75,0.72))",
                borderRadius: "18px",
                padding: "22px",
                cursor: "pointer",
                border: "1px solid rgba(148,163,184,0.28)",
                boxShadow: "0 18px 45px rgba(2,6,23,0.55)",
                transition: "box-shadow 200ms ease, transform 200ms ease",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                userSelect: "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "14px",
                    display: "grid",
                    placeItems: "center",
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.30), rgba(56,189,248,0.18))",
                    border: "1px solid rgba(165,180,252,0.30)",
                    boxShadow: "0 12px 30px rgba(99,102,241,0.18)",
                    fontSize: "20px",
                  }}
                >
                  {card.icon}
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                  <h2
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      margin: 0,
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </h2>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(209,213,219,0.9)",
                      margin: "6px 0 0",
                    }}
                  >
                    {card.description}
                  </p>
                </div>
              </div>

              <div
                style={{
                  marginTop: "2px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
              <span style={{ fontSize: "12px", color: "rgba(165,180,252,0.85)" }}>
                Go to {card.title}
              </span>
                <motion.span
                  whileHover={{ x: 4, opacity: 1 }}
                  style={{
                    fontSize: "14px",
                    color: "#a5b4fc",
                    opacity: 0.9,
                    fontWeight: 600,
                  }}
                >
                  Open →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ height: "10px" }} />
      </div>
    </div>
  );
};

export default AdminPanel;

