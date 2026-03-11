const DeleteHandover = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 24px",
        background: "linear-gradient(135deg,#7f1d1d,#111827)",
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
          border: "1px solid rgba(127,29,29,0.8)",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "12px" }}>
          Delete Handover
        </h1>
        <p style={{ marginBottom: "24px", color: "#fecaca" }}>
          This is a placeholder page where you can implement safe deletion of
          handover records.
        </p>

        <div style={{ marginBottom: "16px" }}>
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
            placeholder="Enter handover ID to delete"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #b91c1c",
              background: "transparent",
              color: "white",
            }}
          />
        </div>

        <div
          style={{
            padding: "12px 14px",
            borderRadius: "10px",
            background: "rgba(127,29,29,0.25)",
            border: "1px solid rgba(239,68,68,0.7)",
            fontSize: "14px",
            marginBottom: "16px",
          }}
        >
          Please double-check the record ID before deleting, as this action
          might be irreversible.
        </div>

        <button
          style={{
            marginTop: "8px",
            padding: "10px 18px",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(135deg, rgba(248,113,113,1), rgba(220,38,38,1))",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Delete Record
        </button>
      </div>
    </div>
  );
};

export default DeleteHandover;

