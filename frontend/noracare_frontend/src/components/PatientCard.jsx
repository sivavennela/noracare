import { useNavigate } from "react-router-dom";

function PatientCard({ patient }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/patients/${patient.id}`, { state: patient })}
      style={styles.card}
    >
      <h3>{patient.patient_code}</h3>

      <p>
        {patient.first_name} {patient.last_name}
      </p>

      <p>
        {patient.gender} | {patient.blood_group}
      </p>

      <p>📞 {patient.mobile_number}</p>
    </div>
  );
}

const styles = {
  card: {
    borderRadius: "10px",
    padding: "20px",
    background: "#f4f4f4",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "0.2s",
  },
};

export default PatientCard;