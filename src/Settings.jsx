export default function Settings() {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
      <h2>Settings</h2>

      <p>Change Admin Dashboard Settings Here.</p>

      <button
        style={{
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Save Changes
      </button>
    </div>
  );
}
