export default function HomePage() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1 style={{ fontSize: "40px", color: "#4682B4" }}>🚢 Titanic Disaster</h1>
      <p style={{ fontSize: "18px", marginTop: "15px" }}>
        Learn about the tragic sinking of the Titanic in 1912, one of the deadliest maritime disasters in history.
      </p>

      {/* Gallery */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "25px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4" alt="Titanic 1" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4" alt="Titanic 2" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4" alt="Titanic 3" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
