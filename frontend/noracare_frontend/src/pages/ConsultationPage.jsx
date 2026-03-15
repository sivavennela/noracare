import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ConsultationPage() {
  const [waitingPatients, setWaitingPatients] = useState([]);
  const [ongoingVisits, setOngoingVisits] = useState([]);
  const [completedVisits, setCompletedVisits] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchWaitingPatients();
    fetchOngoingVisits();
    fetchCompletedVisits();
  }, []);

  const fetchWaitingPatients = () => {
    fetch("http://localhost:8000/api/consultation/waiting-patients/")
      .then((res) => res.json())
      .then((data) => setWaitingPatients(data));
  };

  const fetchOngoingVisits = () => {
    fetch("http://localhost:8000/api/consultation/ongoing-visits/")
      .then((res) => res.json())
      .then((data) => setOngoingVisits(data));
  };

  const fetchCompletedVisits = () => {
    fetch("http://localhost:8000/api/consultation/completed-visits/")
      .then((res) => res.json())
      .then((data) => setCompletedVisits(data));
  };

  const goHome = () => {
    navigate("/");
  };

 const startVisit = async (patient) => {
    try {
        const response = await fetch("http://localhost:8000/api/consultation/start-visit/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            patient_id: patient.id
        })
        });

        const data = await response.json();
        console.log("Visit created:", data);

        // reload dashboard data
        fetchWaitingPatients();
        fetchOngoingVisits();
        fetchCompletedVisits();

    } catch (error) {
        console.error("Error starting visit:", error);
    }
    };

  const openVisit = (visit) => {
    navigate("/consultation-room", { state: visit });
  };

  return (
    <div style={styles.page}>

        <button style={styles.backBtn} onClick={goHome}>
            ← Back to Home
        </button>
      <h1 style={styles.title}>Doctor Consultation Dashboard</h1>

      {/* Waiting Patients */}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Patients Waiting for Visit</h2>

        {waitingPatients.length === 0 && (
          <p style={styles.empty}>No patients waiting</p>
        )}

        {waitingPatients.map((p) => (
          <div key={p.patient_id} style={styles.card}>
            <div>
              <b>{p.patient_code}</b> — {p.first_name} {p.last_name}
            </div>

            <button
              style={styles.startBtn}
              onClick={() => startVisit(p)}
            >
              Start Visit
            </button>
          </div>
        ))}
      </div>

      {/* Ongoing Visits */}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Ongoing Consultations</h2>

        {ongoingVisits.length === 0 && (
          <p style={styles.empty}>No ongoing consultations</p>
        )}

        {ongoingVisits.map((v) => (
            <div key={v.visit_id} style={styles.card}>
                <div>
                <b>{v.patient}</b> — {v.patient_name}
                </div>

            <button
              style={styles.openBtn}
              onClick={() => openVisit(v)}
            >
              Open Visit
            </button>
          </div>
        ))}
      </div>

      {/* Completed Visits */}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Completed Consultations</h2>

        {completedVisits.length === 0 && (
          <p style={styles.empty}>No completed consultations</p>
        )}

        {completedVisits.map((v) => (
          <div key={v.visit_id} style={styles.completedCard}>
            <div>
              <b>{v.patient_code}</b> — {v.first_name} {v.last_name}
            </div>

            <span style={styles.completedTag}>Completed</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "900px",
    margin: "0 auto",
  },

  title: {
    marginBottom: "40px",
    textAlign: "center",
  },

  section: {
    marginBottom: "40px",
  },

  sectionTitle: {
    marginBottom: "15px",
  },

  card: {
    padding: "15px 18px",
    marginTop: "10px",
    background: "#f4f6f8",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0px 3px 8px rgba(0,0,0,0.08)",
  },

  completedCard: {
    padding: "15px 18px",
    marginTop: "10px",
    background: "#eef3f7",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    opacity: 0.85,
  },

  startBtn: {
    background: "#2e7d32",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  openBtn: {
    background: "#1565c0",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  completedTag: {
    background: "#9e9e9e",
    color: "white",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
  },

  empty: {
    color: "#777",
    fontStyle: "italic",
  },

  backBtn: {
    marginBottom: "20px",
    background: "#616161",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ConsultationPage;