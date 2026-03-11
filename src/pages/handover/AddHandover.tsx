import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type Uploads = {
  handoverReport?: File | null;
  customerSignoff?: File | null;
  logs?: File | null;
};

type FormState = {
  customerName: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  region: string;

  psEngineerName: string;
  salesPerson: string;
  psReviewer: string;
  supportTicket: string;
  supportReviewer: string;

  product: string;
  subProduct: string;
  platform: string;
  solution: string;

  remarks: string;
  uploads: Uploads;
};

const regions = ["EMEA", "APAC", "Americas"];
const products = ["AVX", "APV", "AG", "ASF"];
const platforms = ["Cloud", "On-Prem", "Hybrid"];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "10px",
  border: "1px solid rgba(148,163,184,0.28)",
  background: "rgba(2,6,23,0.35)",
  color: "white",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "6px",
  fontSize: "13px",
  color: "rgba(226,232,240,0.9)",
  fontWeight: 600,
};

const AddHandover = () => {
  const [submitted, setSubmitted] = useState(false);
  const [state, setState] = useState<FormState>({
    customerName: "",
    contactPerson: "",
    phoneNumber: "",
    email: "",
    region: "",

    psEngineerName: "",
    salesPerson: "",
    psReviewer: "",
    supportTicket: "",
    supportReviewer: "",

    product: "",
    subProduct: "",
    platform: "",
    solution: "",

    remarks: "",
    uploads: {
      handoverReport: null,
      customerSignoff: null,
      logs: null,
    },
  });

  const canSubmit = useMemo(() => {
    return (
      state.customerName.trim().length > 0 &&
      state.contactPerson.trim().length > 0 &&
      state.email.trim().length > 0 &&
      state.region.trim().length > 0 &&
      state.product.trim().length > 0
    );
  }, [state]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setSubmitted(false);
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const updateUpload = (key: keyof Uploads, file: File | null) => {
    setSubmitted(false);
    setState((prev) => ({ ...prev, uploads: { ...prev.uploads, [key]: file } }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 16px",
        background: "linear-gradient(135deg,#0b1220,#1e1b4b,#4f46e5,#9333ea)",
        color: "white",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        <div style={{ marginBottom: "18px" }}>
          <h1 style={{ fontSize: "30px", fontWeight: 800, margin: 0 }}>
            Add Handover
          </h1>
          <p style={{ marginTop: "8px", color: "rgba(226,232,240,0.85)" }}>
            Create a new project handover record with customer, engineering, and
            supporting documents.
          </p>
        </div>

        <div
          style={{
            background: "rgba(15,23,42,0.75)",
            border: "1px solid rgba(148,163,184,0.28)",
            boxShadow: "0 20px 60px rgba(2,6,23,0.55)",
            borderRadius: "18px",
            padding: "18px",
          }}
        >
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                marginBottom: "14px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(16,185,129,0.16)",
                border: "1px solid rgba(16,185,129,0.35)",
                color: "rgba(236,253,245,0.95)",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Success! Your handover record has been submitted (demo).
            </motion.div>
          )}

          <form onSubmit={onSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "14px",
              }}
            >
              <div>
                <label style={labelStyle} htmlFor="customerName">
                  Customer Name *
                </label>
                <input
                  id="customerName"
                  value={state.customerName}
                  onChange={(e) => update("customerName", e.target.value)}
                  placeholder="e.g. ABC Corporation"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="contactPerson">
                  Contact Person *
                </label>
                <input
                  id="contactPerson"
                  value={state.contactPerson}
                  onChange={(e) => update("contactPerson", e.target.value)}
                  placeholder="e.g. John Doe"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="phoneNumber">
                  Phone Number
                </label>
                <input
                  id="phoneNumber"
                  value={state.phoneNumber}
                  onChange={(e) => update("phoneNumber", e.target.value)}
                  placeholder="e.g. +1 555 123 4567"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="email">
                  Email *
                </label>
                <input
                  id="email"
                  value={state.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="e.g. john@company.com"
                  type="email"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="region">
                  Region *
                </label>
                <select
                  id="region"
                  value={state.region}
                  onChange={(e) => update("region", e.target.value)}
                  style={inputStyle}
                >
                  <option value="" disabled>
                    Select region
                  </option>
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle} htmlFor="psEngineerName">
                  PS Engineer Name
                </label>
                <input
                  id="psEngineerName"
                  value={state.psEngineerName}
                  onChange={(e) => update("psEngineerName", e.target.value)}
                  placeholder="e.g. Priya Kumar"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="salesPerson">
                  Sales Person
                </label>
                <input
                  id="salesPerson"
                  value={state.salesPerson}
                  onChange={(e) => update("salesPerson", e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="psReviewer">
                  PS Reviewer
                </label>
                <input
                  id="psReviewer"
                  value={state.psReviewer}
                  onChange={(e) => update("psReviewer", e.target.value)}
                  placeholder="e.g. Reviewer name"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="supportTicket">
                  Support Ticket
                </label>
                <input
                  id="supportTicket"
                  value={state.supportTicket}
                  onChange={(e) => update("supportTicket", e.target.value)}
                  placeholder="e.g. INC-12345"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="supportReviewer">
                  Support Reviewer
                </label>
                <input
                  id="supportReviewer"
                  value={state.supportReviewer}
                  onChange={(e) => update("supportReviewer", e.target.value)}
                  placeholder="e.g. Reviewer name"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="product">
                  Product *
                </label>
                <select
                  id="product"
                  value={state.product}
                  onChange={(e) => update("product", e.target.value)}
                  style={inputStyle}
                >
                  <option value="" disabled>
                    Select product
                  </option>
                  {products.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle} htmlFor="subProduct">
                  Sub Product
                </label>
                <input
                  id="subProduct"
                  value={state.subProduct}
                  onChange={(e) => update("subProduct", e.target.value)}
                  placeholder="e.g. AVX Lite"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="platform">
                  Platform
                </label>
                <select
                  id="platform"
                  value={state.platform}
                  onChange={(e) => update("platform", e.target.value)}
                  style={inputStyle}
                >
                  <option value="" disabled>
                    Select platform
                  </option>
                  {platforms.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle} htmlFor="solution">
                  Solution
                </label>
                <input
                  id="solution"
                  value={state.solution}
                  onChange={(e) => update("solution", e.target.value)}
                  placeholder="e.g. Monitoring Suite"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <label style={labelStyle} htmlFor="remarks">
                Remarks
              </label>
              <textarea
                id="remarks"
                value={state.remarks}
                onChange={(e) => update("remarks", e.target.value)}
                placeholder="Add any handover notes, risks, or dependencies…"
                rows={4}
                style={{ ...inputStyle, borderRadius: "14px", resize: "vertical" }}
              />
            </div>

            <div
              style={{
                marginTop: "16px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "14px",
              }}
            >
              <div
                style={{
                  padding: "14px",
                  borderRadius: "16px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.22)",
                }}
              >
                <div style={{ fontWeight: 800, marginBottom: "10px" }}>
                  Upload Documents
                </div>

                <div style={{ display: "grid", gap: "10px" }}>
                  <div>
                    <label style={labelStyle} htmlFor="handoverReport">
                      Handover Report
                    </label>
                    <input
                      id="handoverReport"
                      type="file"
                      onChange={(e) =>
                        updateUpload("handoverReport", e.target.files?.[0] ?? null)
                      }
                      style={{ ...inputStyle, padding: "8px 10px" }}
                    />
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="customerSignoff">
                      Customer Signoff
                    </label>
                    <input
                      id="customerSignoff"
                      type="file"
                      onChange={(e) =>
                        updateUpload("customerSignoff", e.target.files?.[0] ?? null)
                      }
                      style={{ ...inputStyle, padding: "8px 10px" }}
                    />
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="logs">
                      Logs
                    </label>
                    <input
                      id="logs"
                      type="file"
                      onChange={(e) => updateUpload("logs", e.target.files?.[0] ?? null)}
                      style={{ ...inputStyle, padding: "8px 10px" }}
                    />
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "14px",
                  borderRadius: "16px",
                  border: "1px solid rgba(148,163,184,0.22)",
                  background: "rgba(2,6,23,0.22)",
                }}
              >
                <div style={{ fontWeight: 800, marginBottom: "10px" }}>
                  Review checklist (demo)
                </div>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "rgba(226,232,240,0.85)" }}>
                  <li>Required fields completed</li>
                  <li>Customer contact details verified</li>
                  <li>Support ticket linked (if applicable)</li>
                  <li>Documents attached</li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
              <motion.button
                type="submit"
                disabled={!canSubmit}
                whileHover={canSubmit ? { scale: 1.03 } : undefined}
                whileTap={canSubmit ? { scale: 0.97 } : undefined}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: canSubmit ? "pointer" : "not-allowed",
                  fontWeight: 700,
                  color: "white",
                  background: canSubmit
                    ? "linear-gradient(135deg, rgba(59,130,246,1), rgba(99,102,241,1))"
                    : "rgba(148,163,184,0.25)",
                  boxShadow: canSubmit
                    ? "0 16px 40px rgba(59,130,246,0.25)"
                    : "none",
                }}
              >
                Submit
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSubmitted(false);
                  setState((prev) => ({ ...prev, remarks: "" }));
                }}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(148,163,184,0.35)",
                  cursor: "pointer",
                  fontWeight: 700,
                  color: "rgba(226,232,240,0.92)",
                  background: "rgba(2,6,23,0.18)",
                }}
              >
                Clear Remarks
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AddHandover;

