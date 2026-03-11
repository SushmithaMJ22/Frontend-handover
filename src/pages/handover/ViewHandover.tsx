import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type HandoverRow = {
  id: string;
  customerName: string;
  contactPerson: string;
  email: string;
  region: "EMEA" | "APAC" | "Americas";
  product: "AVX" | "APV" | "AG" | "ASF";
  platform: "Cloud" | "On-Prem" | "Hybrid";
  solution: string;
  remarks: string;
};

const DUMMY_ROWS: HandoverRow[] = [
  {
    id: "HND-1001",
    customerName: "ABC Corporation",
    contactPerson: "John Doe",
    email: "john.doe@abc.com",
    region: "EMEA",
    product: "AVX",
    platform: "Cloud",
    solution: "Monitoring Suite",
    remarks: "Go-live planned next quarter",
  },
  {
    id: "HND-1002",
    customerName: "Global Tech",
    contactPerson: "Jane Smith",
    email: "jane.smith@globaltech.io",
    region: "APAC",
    product: "APV",
    platform: "On-Prem",
    solution: "Security Gateway",
    remarks: "Pending final security review",
  },
  {
    id: "HND-1003",
    customerName: "Northwind Traders",
    contactPerson: "Arjun Mehta",
    email: "arjun.mehta@northwind.com",
    region: "Americas",
    product: "AG",
    platform: "Hybrid",
    solution: "Analytics Platform",
    remarks: "High priority customer",
  },
  {
    id: "HND-1004",
    customerName: "Contoso Ltd.",
    contactPerson: "Fatima Noor",
    email: "fatima.noor@contoso.com",
    region: "EMEA",
    product: "ASF",
    platform: "Cloud",
    solution: "Support Hub",
    remarks: "Awaiting customer signoff",
  },
  {
    id: "HND-1005",
    customerName: "Fabrikam",
    contactPerson: "Miguel Santos",
    email: "miguel.santos@fabrikam.com",
    region: "Americas",
    product: "AVX",
    platform: "On-Prem",
    solution: "Monitoring Suite",
    remarks: "Training scheduled for next week",
  },
  {
    id: "HND-1006",
    customerName: "BlueYonder",
    contactPerson: "Soo-jin Park",
    email: "soojin.park@blueyonder.com",
    region: "APAC",
    product: "APV",
    platform: "Hybrid",
    solution: "Security Gateway",
    remarks: "Needs updated runbook",
  },
];

const regions = ["All Regions", "EMEA", "APAC", "Americas"] as const;
const products = ["All Products", "AVX", "APV", "AG", "ASF"] as const;

const ViewHandover = () => {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<(typeof regions)[number]>("All Regions");
  const [product, setProduct] =
    useState<(typeof products)[number]>("All Products");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return DUMMY_ROWS.filter((r) => {
      const matchesSearch =
        s.length === 0 ||
        [
          r.customerName,
          r.contactPerson,
          r.email,
          r.region,
          r.product,
          r.platform,
          r.solution,
          r.remarks,
          r.id,
        ]
          .join(" ")
          .toLowerCase()
          .includes(s);
      const matchesRegion = region === "All Regions" || r.region === region;
      const matchesProduct = product === "All Products" || r.product === product;
      return matchesSearch && matchesRegion && matchesProduct;
    });
  }, [search, region, product]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const exportCsv = () => {
    const header = [
      "Customer Name",
      "Contact Person",
      "Email",
      "Region",
      "Product",
      "Platform",
      "Solution",
      "Remarks",
    ];
    const rows = filtered.map((r) => [
      r.customerName,
      r.contactPerson,
      r.email,
      r.region,
      r.product,
      r.platform,
      r.solution,
      r.remarks,
    ]);
    const csv = [header, ...rows]
      .map((cols) =>
        cols
          .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "handover-records.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 16px",
        background: "linear-gradient(135deg,#0b1220,#1e293b,#4f46e5)",
        color: "white",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "30px", fontWeight: 800 }}>
              View Handovers
            </h1>
            <p style={{ marginTop: "8px", color: "rgba(226,232,240,0.85)" }}>
              Search, filter, and export handover records.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportCsv}
            style={{
              height: "42px",
              alignSelf: "flex-start",
              padding: "10px 16px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: 800,
              color: "white",
              background:
                "linear-gradient(135deg, rgba(59,130,246,1), rgba(56,189,248,1))",
              boxShadow: "0 16px 40px rgba(59,130,246,0.25)",
              whiteSpace: "nowrap",
            }}
          >
            Export CSV
          </motion.button>
        </div>

        <div
          style={{
            marginTop: "18px",
            background: "rgba(15,23,42,0.75)",
            borderRadius: "18px",
            padding: "16px",
            border: "1px solid rgba(148,163,184,0.28)",
            boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <input
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search customer, product, email, remarks…"
              style={{
                flex: "1 1 260px",
                minWidth: "220px",
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.22)",
                background: "rgba(2,6,23,0.35)",
                color: "white",
                outline: "none",
              }}
            />

            <select
              value={region}
              onChange={(e) => {
                setPage(1);
                setRegion(e.target.value as (typeof regions)[number]);
              }}
              style={{
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.22)",
                background: "rgba(2,6,23,0.35)",
                color: "white",
                outline: "none",
              }}
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={product}
              onChange={(e) => {
                setPage(1);
                setProduct(e.target.value as (typeof products)[number]);
              }}
              style={{
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.22)",
                background: "rgba(2,6,23,0.35)",
                color: "white",
                outline: "none",
              }}
            >
              {products.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <div style={{ color: "rgba(226,232,240,0.75)", fontSize: "13px", fontWeight: 600 }}>
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </div>
          </div>

          <div
            style={{
              overflowX: "auto",
              borderRadius: "14px",
              border: "1px solid rgba(148,163,184,0.18)",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead
                style={{
                  background:
                    "linear-gradient(135deg, rgba(30,41,59,1), rgba(55,65,81,1))",
                }}
              >
                <tr>
                  {[
                    "Customer Name",
                    "Contact Person",
                    "Email",
                    "Region",
                    "Product",
                    "Platform",
                    "Solution",
                    "Remarks",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        fontWeight: 800,
                        color: "rgba(226,232,240,0.95)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      style={{
                        padding: "14px 12px",
                        textAlign: "center",
                        color: "rgba(148,163,184,0.95)",
                      }}
                    >
                      No records match your criteria.
                    </td>
                  </tr>
                ) : (
                  paged.map((r, idx) => (
                    <tr
                      key={r.id}
                      style={{
                        background:
                          idx % 2 === 0
                            ? "rgba(2,6,23,0.24)"
                            : "rgba(2,6,23,0.36)",
                        borderTop: "1px solid rgba(148,163,184,0.10)",
                      }}
                    >
                      <td style={{ padding: "10px 12px", fontWeight: 700 }}>
                        {r.customerName}
                      </td>
                      <td style={{ padding: "10px 12px" }}>{r.contactPerson}</td>
                      <td style={{ padding: "10px 12px" }}>{r.email}</td>
                      <td style={{ padding: "10px 12px" }}>{r.region}</td>
                      <td style={{ padding: "10px 12px" }}>{r.product}</td>
                      <td style={{ padding: "10px 12px" }}>{r.platform}</td>
                      <td style={{ padding: "10px 12px" }}>{r.solution}</td>
                      <td style={{ padding: "10px 12px" }}>{r.remarks}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              color: "rgba(226,232,240,0.8)",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            <div>
              Page {safePage} of {totalPages}
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                style={{
                  padding: "9px 12px",
                  borderRadius: "999px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.20)",
                  color: "white",
                  cursor: safePage <= 1 ? "not-allowed" : "pointer",
                  opacity: safePage <= 1 ? 0.55 : 1,
                  fontWeight: 800,
                }}
              >
                Prev
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                style={{
                  padding: "9px 12px",
                  borderRadius: "999px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.20)",
                  color: "white",
                  cursor: safePage >= totalPages ? "not-allowed" : "pointer",
                  opacity: safePage >= totalPages ? 0.55 : 1,
                  fontWeight: 800,
                }}
              >
                Next
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ViewHandover;

