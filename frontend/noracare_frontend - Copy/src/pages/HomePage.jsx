import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>NoraCare Patient Management</h1>

      <div style={styles.grid}>
        {/* Show Patients */}

        <div
          style={styles.card}
          onClick={() => navigate("/patients")}
        >
          <div style={styles.icon}>👨‍⚕️</div>
          <h2>Show Patients</h2>
          <p>View all registered patients</p>
        </div>

        {/* Register Patient */}

        <div
          style={styles.card}
          onClick={() => navigate("/register")}
        >
          <div style={styles.icon}>➕</div>
          <h2>Register Patient</h2>
          <p>Add a new patient to the system</p>
        </div>

        {/* Consultation Module */}

        <div
          style={styles.card}
          onClick={() => navigate("/consultation")}
        >
          <div style={styles.icon}>🩺</div>
          <h2>Consultation</h2>
          <p>Start and manage patient visits</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "60px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
    minHeight: "100vh",
  },

  title: {
    marginBottom: "50px",
    fontSize: "32px",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    maxWidth: "900px",
    margin: "0 auto",
  },

  card: {
    padding: "40px",
    borderRadius: "14px",
    background: "white",
    cursor: "pointer",
    boxShadow: "0px 8px 25px rgba(0,0,0,0.12)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },

  icon: {
    fontSize: "42px",
    marginBottom: "10px",
  },
};

export default HomePage;