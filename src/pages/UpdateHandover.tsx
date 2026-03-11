const UpdateHandover = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 24px",
        background: "linear-gradient(135deg,#111827,#1f2937)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          background: "rgba(15,23,42,0.95)",
          borderRadius: "16px",
          padding: "24px",
          width: "100%",
          maxWidth: "720px",
          boxShadow: "0 18px 35px rgba(15,23,42,0.45)",
          border: "1px solid rgba(55,65,81,0.8)",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "12px" }}>
          Update Handover
        </h1>
        <p style={{ marginBottom: "24px", color: "#9ca3af" }}>
          This is a placeholder page where you can implement update logic for
          existing handover records.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          <div>
            <label
              htmlFor="recordId"
              style={{
                display: "block",
                marginBottom: "4px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Record ID
            </label>
            <input
              id="recordId"
              type="text"
              placeholder="Enter handover ID"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #4b5563",
                background: "transparent",
                color: "white",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="status"
              style={{
                display: "block",
                marginBottom: "4px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Status
            </label>
            <select
              id="status"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #4b5563",
                background: "transparent",
                color: "white",
              }}
              defaultValue=""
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

        <button
          style={{
            marginTop: "24px",
            padding: "10px 18px",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(135deg, rgba(59,130,246,1), rgba(129,140,248,1))",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Update Record
        </button>
      </div>
    </div>
  );
};

export default UpdateHandover;

