import { motion } from "framer-motion";

type Kpi = { label: string; value: string; change: string };

const KPIS: Kpi[] = [
  { label: "Total Handovers", value: "128", change: "+12%" },
  { label: "Completed", value: "92", change: "+8%" },
  { label: "In Progress", value: "26", change: "+3%" },
  { label: "Pending Review", value: "10", change: "-2%" },
];

const SERIES = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 9 },
  { label: "Thu", value: 22 },
  { label: "Fri", value: 15 },
  { label: "Sat", value: 7 },
  { label: "Sun", value: 11 },
];

const ranges = [
  "Last 7 days",
  "Last 30 days",
  "Quarter-to-date",
  "Year-to-date",
] as const;

const Reports = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 16px",
        background: "linear-gradient(135deg,#0b1220,#1e1b4b,#4f46e5)",
        color: "white",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "30px", fontWeight: 800 }}>
              Reports
            </h1>
            <p style={{ marginTop: "8px", color: "rgba(226,232,240,0.85)" }}>
              KPI summaries and trend charts (dummy data).
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {ranges.map((r) => (
              <motion.button
                key={r}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "10px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(148,163,184,0.28)",
                  background: "rgba(2,6,23,0.20)",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: 800,
                }}
              >
                {r}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          style={{
            marginTop: "18px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "14px",
          }}
        >
          {KPIS.map((k) => (
            <motion.div
              key={k.label}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              whileHover={{
                scale: 1.03,
                boxShadow:
                  "0 0 0 1px rgba(165,180,252,0.35), 0 22px 60px rgba(99,102,241,0.22)",
              }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,23,42,0.82), rgba(30,27,75,0.65))",
                border: "1px solid rgba(148,163,184,0.28)",
                borderRadius: "18px",
                padding: "16px",
                boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
                transition: "box-shadow 200ms ease, transform 200ms ease",
              }}
            >
              <div style={{ fontSize: "13px", color: "rgba(226,232,240,0.78)", fontWeight: 800 }}>
                {k.label}
              </div>
              <div style={{ marginTop: "6px", fontSize: "28px", fontWeight: 900 }}>
                {k.value}
              </div>
              <div style={{ marginTop: "6px", fontSize: "13px", fontWeight: 800, color: "rgba(165,180,252,0.9)" }}>
                {k.change} vs previous period
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div
          style={{
            marginTop: "14px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "14px",
          }}
        >
          <div
            style={{
              background: "rgba(15,23,42,0.75)",
              border: "1px solid rgba(148,163,184,0.28)",
              borderRadius: "18px",
              padding: "16px",
              boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
            }}
          >
            <div style={{ fontWeight: 900, marginBottom: "10px" }}>
              Handover Trend (7 days)
            </div>

            <div
              style={{
                height: "220px",
                display: "flex",
                alignItems: "flex-end",
                gap: "10px",
                padding: "8px",
                borderRadius: "14px",
                background: "rgba(2,6,23,0.25)",
                border: "1px solid rgba(148,163,184,0.18)",
              }}
            >
              {SERIES.map((p) => (
                <div
                  key={p.label}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${(p.value / 24) * 160 + 10}px`,
                      borderRadius: "12px",
                      background:
                        "linear-gradient(180deg, rgba(56,189,248,1), rgba(99,102,241,1))",
                      boxShadow: "0 16px 40px rgba(99,102,241,0.22)",
                    }}
                    title={`${p.value}`}
                  />
                  <div style={{ fontSize: "12px", color: "rgba(226,232,240,0.78)", fontWeight: 800 }}>
                    {p.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "rgba(15,23,42,0.75)",
              border: "1px solid rgba(148,163,184,0.28)",
              borderRadius: "18px",
              padding: "16px",
              boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
            }}
          >
            <div style={{ fontWeight: 900, marginBottom: "10px" }}>
              Exports (demo)
            </div>
            <p style={{ marginTop: 0, color: "rgba(226,232,240,0.82)" }}>
              Connect these buttons to your backend report generation later.
            </p>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {["Export CSV", "Export Excel", "Export PDF"].map((label) => (
                <motion.button
                  key={label}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "10px 14px",
                    borderRadius: "999px",
                    border: "1px solid rgba(148,163,184,0.28)",
                    background: "rgba(2,6,23,0.20)",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: 900,
                  }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Reports;

