export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        textAlign: "center",
        fontFamily: "-apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F0EBE6",
        background: "radial-gradient(900px 600px at 50% -10%, #2A1830 0%, #0A0A0F 60%)",
        padding: 24,
      }}
    >
      <div style={{ fontSize: 44 }}>☕</div>
      <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Your live preview is running</h1>
      <p style={{ margin: 0, maxWidth: 460, color: "#A89888", lineHeight: 1.6 }}>
        This Vite + React starter is running inside a Caffinate sandbox and embedded right
        in the Terminal. Edit <code style={{ color: "#E91E8C" }}>src/App.jsx</code> — or
        start a preview from your own repo to see <em>your</em> app here.
      </p>
      <a
        href="https://caffinate.ai/terminal"
        style={{
          marginTop: 6,
          padding: "10px 18px",
          borderRadius: 10,
          fontWeight: 700,
          textDecoration: "none",
          color: "#fff",
          background: "linear-gradient(90deg, #E91E8C, #8B5CF6)",
        }}
      >
        Build in the Terminal →
      </a>
    </div>
  );
}
