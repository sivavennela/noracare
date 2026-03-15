import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PatientCard from "../components/PatientCard";

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/api/patients/")
        .then((response) => response.json())
        .then((data) => {
        setPatients(data);
        setLoading(false);
        })
        .catch((error) => {
        console.error("Error fetching patients:", error);
        setLoading(false);
        });
    }, []);

  const filteredPatients = patients.filter((patient) =>
    `${patient.first_name} ${patient.last_name} ${patient.mobile_number} ${patient.patient_code}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Patients</h1>

        <input
            type="text"
            placeholder="Search by name, mobile, or patient code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
                marginTop: "20px",
                padding: "10px",
                width: "100%",
                maxWidth: "400px",
                borderRadius: "6px",
                border: "1px solid #ccc",
            }}
            />

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            background: "#4CAF50",
            color: "white",
            cursor: "pointer",
          }}
        >
          Back to Home
        </button>
      </div>

      {loading ? (
        <p>Loading patients...</p>
        ) : filteredPatients.length === 0 ? (
        <p>No patients found.</p>
        ) : (
        <div style={styles.grid}>
          {filteredPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  grid: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },
};

export default PatientsPage;