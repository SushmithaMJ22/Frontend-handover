import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type HandoverRecord = {
  customerName: string;
  contactPerson: string;
  email: string;
  region: string;
  product: string;
  platform: string;
  solution: string;
  remarks: string;
};

const DUMMY_HANDOVERS: HandoverRecord[] = [
  {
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
    customerName: "Northwind Traders",
    contactPerson: "Arjun Mehta",
    email: "arjun.mehta@northwind.com",
    region: "Americas",
    product: "AG",
    platform: "Hybrid",
    solution: "Analytics Platform",
    remarks: "High priority customer",
  },
];

const regions = ["All Regions", "EMEA", "APAC", "Americas"];
const products = ["All Products", "AVX", "APV", "AG", "ASF"];

const UserPanel = () => {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("All Regions");
  const [productFilter, setProductFilter] = useState("All Products");

  const filteredData = useMemo(() => {
    return DUMMY_HANDOVERS.filter((row) => {
      const matchesSearch =
        search.trim().length === 0 ||
        Object.values(row)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesRegion =
        regionFilter === "All Regions" || row.region === regionFilter;

      const matchesProduct =
        productFilter === "All Products" || row.product === productFilter;

      return matchesSearch && matchesRegion && matchesProduct;
    });
  }, [search, regionFilter, productFilter]);

  const handleExportCsv = () => {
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

    const rows = filteredData.map((row) => [
      row.customerName,
      row.contactPerson,
      row.email,
      row.region,
      row.product,
      row.platform,
      row.solution,
      row.remarks,
    ]);

    const csvContent = [header, ...rows]
      .map((cols) =>
        cols
          .map((value) => {
            const safe = String(value ?? "").replace(/"/g, '""');
            return `"${safe}"`;
          })
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "handover-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        padding: "32px 16px",
        color: "white",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <header
          style={{
            marginBottom: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            User Dashboard
          </h1>
          <p style={{ color: "rgba(209,213,219,0.9)", maxWidth: "640px" }}>
            View-only access to handover records with search, filter and export
            capabilities.
          </p>
        </header>

        <section
          style={{
            background: "rgba(15,23,42,0.9)",
            borderRadius: "16px",
            padding: "20px 20px 24px",
            boxShadow: "0 18px 40px rgba(15,23,42,0.7)",
            border: "1px solid rgba(148,163,184,0.4)",
          }}
        >
          {/* Controls */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "16px",
              alignItems: "center",
            }}
          >
            <input
              type="text"
              placeholder="Search handovers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: "1 1 220px",
                minWidth: "0",
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(55,65,81,0.9)",
                background: "rgba(15,23,42,0.9)",
                color: "white",
              }}
            />

            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              style={{
                flex: "0 0 150px",
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(55,65,81,0.9)",
                background: "rgba(15,23,42,0.9)",
                color: "white",
              }}
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={productFilter}
              onChange={(e) => setProductFilter(e.target.value)}
              style={{
                flex: "0 0 150px",
                padding: "10px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(55,65,81,0.9)",
                background: "rgba(15,23,42,0.9)",
                color: "white",
              }}
            >
              {products.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleExportCsv}
              style={{
                flex: "0 0 auto",
                padding: "10px 18px",
                borderRadius: "999px",
                border: "none",
                background:
                  "linear-gradient(135deg, rgba(59,130,246,1), rgba(56,189,248,1))",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Export CSV
            </button>
          </div>

          {/* Table */}
          <div
            style={{
              overflowX: "auto",
              borderRadius: "12px",
              border: "1px solid rgba(31,41,55,1)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}
            >
              <thead
                style={{
                  background:
                    "linear-gradient(135deg, rgba(31,41,55,1), rgba(55,65,81,1))",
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
                  ].map((col) => (
                    <th
                      key={col}
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        fontWeight: 600,
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      style={{
                        padding: "14px 12px",
                        textAlign: "center",
                        color: "#9ca3af",
                      }}
                    >
                      No handover records match your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((row, idx) => (
                    <tr
                      key={row.customerName + row.email + idx}
                      style={{
                        backgroundColor:
                          idx % 2 === 0
                            ? "rgba(17,24,39,0.9)"
                            : "rgba(15,23,42,0.9)",
                      }}
                    >
                      <td style={{ padding: "10px 12px" }}>
                        {row.customerName}
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        {row.contactPerson}
                      </td>
                      <td style={{ padding: "10px 12px" }}>{row.email}</td>
                      <td style={{ padding: "10px 12px" }}>{row.region}</td>
                      <td style={{ padding: "10px 12px" }}>{row.product}</td>
                      <td style={{ padding: "10px 12px" }}>{row.platform}</td>
                      <td style={{ padding: "10px 12px" }}>{row.solution}</td>
                      <td style={{ padding: "10px 12px" }}>{row.remarks}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default UserPanel;

