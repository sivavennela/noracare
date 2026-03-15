import { useLocation, useNavigate } from "react-router-dom";

function PatientDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const patient = location.state;

  if (!patient) {
    return (
      <div style={styles.container}>
        <h2>No patient data available</h2>
        <button style={styles.backButton} onClick={() => navigate("/patients")}>
          Back to Patients
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.name}>
              {patient.first_name} {patient.last_name}
            </h1>
            <p style={styles.patientCode}>{patient.patient_code}</p>
          </div>

          <button style={styles.backButton} onClick={() => navigate("/patients")}>
            ← Back to Patients
          </button>
        </div>

        {/* Patient Card */}
        <div style={styles.card}>

          {/* Basic Info */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Basic Information</h3>

            <div style={styles.grid}>
              <Info label="First Name" value={patient.first_name} />
              <Info label="Middle Name" value={patient.middle_name || "-"} />
              <Info label="Last Name" value={patient.last_name} />
              <Info label="Date of Birth" value={patient.dob} />
              <Info label="Gender" value={patient.gender} />
              <Info label="Blood Group" value={patient.blood_group} />
            </div>
          </div>

          {/* Contact Info */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Contact Information</h3>

            <div style={styles.grid}>
              <Info label="Mobile Number" value={patient.mobile_number} />
              <Info label="Address" value={patient.address} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div style={styles.infoBox}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  );
}

const styles = {
  page: {
    background: "#f5f7fb",
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "Arial",
  },

  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  name: {
    margin: 0,
  },

  patientCode: {
    color: "#777",
    marginTop: "4px",
  },

  card: {
    background: "white",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0px 6px 20px rgba(0,0,0,0.08)",
  },

  section: {
    marginBottom: "30px",
  },

  sectionTitle: {
    marginBottom: "15px",
    color: "#333",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
  },

  infoBox: {
    background: "#f8f9fc",
    padding: "12px 15px",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
  },

  label: {
    fontSize: "12px",
    color: "#666",
  },

  value: {
    fontSize: "15px",
    fontWeight: "bold",
    marginTop: "3px",
  },

  backButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
};

export default PatientDetailsPage;