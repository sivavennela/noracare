import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ConsultationRoom() {
  const location = useLocation();
  const visit = location.state;
  const navigate = useNavigate();


    // inside ConsultationRoom
    useEffect(() => {
        const fetchConsultationData = async () => {
            try {
                const response = await fetch(
                    `http://127.0.0.1:8000/api/consultation/get-data/${visit.visit_id}/`
                );
                const data = await response.json();

                if (response.ok) {
                    if (data.vitals) setVitals(data.vitals);
                    if (data.consultation) {
                        setConsultation({
                            diagnosis: data.consultation.diagnosis || "",
                            notes: data.consultation.notes || "",
                            follow_up_date: data.consultation.follow_up_date || ""
                        });
                    }
                } else {
                    console.log("Error fetching consultation data", data);
                }
            } catch (error) {
                console.error("Error:", error);
            }
        };

        fetchConsultationData();
    }, [visit.visit_id]);

  const [vitals, setVitals] = useState({
        temperature: "",
        blood_pressure: "",
        pulse: "",
        oxygen_level: "",
        weight: "",
        observation_note: ""
        });
  const [consultation, setConsultation] = useState({
        diagnosis: "",
        notes: "",
        follow_up_date: ""
        });

  if (!visit) {
    return <h2>No visit selected</h2>;
  }

  const saveVitals = async () => {
    try {
        const response = await fetch(
        `http://127.0.0.1:8000/api/consultation/save-vitals/${visit.visit_id}/`,
        {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(vitals),
        }
        );

        const data = await response.json();

        if (response.ok) {
        alert("Vitals saved successfully");
        } else {
        alert("Error saving vitals");
        console.log(data);
        }
    } catch (error) {
        console.error("Error:", error);
    }
    };

    const saveConsultation = async () => {
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/consultation/save-consultation/${visit.visit_id}/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(consultation),
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Consultation saved successfully");
            } else {
                alert("Error saving consultation");
                console.log(data);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const closeVisit = async () => {
        if (!window.confirm("Are you sure you want to close this visit?")) return;

        try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/consultation/close-visit/${visit.visit_id}/`,
            { method: "POST" }
        );

        const data = await response.json();

        if (response.ok) {
            alert("Visit closed successfully");
            navigate("/consultation"); // redirect to consultation list page
        } else {
            alert("Error closing visit");
            console.log(data);
        }
        } catch (error) {
        console.error("Error:", error);
        }
    };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Consultation Room</h1>

      {/* Patient Info */}
      <div style={styles.patientBox}>
        <h2>Patient Details</h2>

        <p><b>Patient Code:</b> {visit.patient_code}</p>
        <p><b>Name:</b> {visit.patient_name} {visit.patient_last_name}</p>
        <p><b>Visit ID:</b> {visit.visit_id}</p>
      </div>

      {/* Vitals Section */}
            <div style={styles.box}>
            <h2>Vitals</h2>

            <div style={styles.grid}>

                <div>
                <label>Temperature (°C)</label>
                <input
                type="number"
                step="0.1"
                value={vitals.temperature}
                onChange={(e) =>
                    setVitals({ ...vitals, temperature: e.target.value })
                }
                style={styles.input}
                />                </div>

                <div>
                <label>Blood Pressure</label>
                <input
                type="text"
                placeholder="120/80"
                value={vitals.blood_pressure}
                onChange={(e) =>
                    setVitals({ ...vitals, blood_pressure: e.target.value })
                }
                style={styles.input}
                />
                </div>

                <div>
                <label>Pulse</label>
                <input
                    type="number"
                    value={vitals.pulse}
                    onChange={(e) =>
                        setVitals({ ...vitals, pulse: e.target.value })
                    }
                    style={styles.input}
                    />
                </div>

                <div>
                <label>Oxygen Level (%)</label>
                <input
                    type="number"
                    value={vitals.oxygen_level}
                    onChange={(e) =>
                        setVitals({ ...vitals, oxygen_level: e.target.value })
                    }
                    style={styles.input}
                    />
                </div>

                <div>
                <label>Weight (kg)</label>
                <input
                    type="number"
                    step="0.1"
                    value={vitals.weight}
                    onChange={(e) =>
                        setVitals({ ...vitals, weight: e.target.value })
                    }
                    style={styles.input}
                    />
                </div>

            </div>

            <div style={{marginTop:"15px"}}>
                <label>Observation Note</label>
                <textarea
                rows="3"
                value={vitals.observation_note}
                onChange={(e) =>
                    setVitals({ ...vitals, observation_note: e.target.value })
                }
                style={styles.textarea}
                />
            </div>

            <button style={styles.saveBtn} onClick={saveVitals}>
            Save Vitals
            </button>

            </div>

      {/* Diagnosis Section (empty for now) */}
      <div style={styles.box}>
            <h2>Consultation</h2>

            <div style={{ marginBottom: "15px" }}>
                <label>Diagnosis</label>
                <textarea
                rows="3"
                value={consultation.diagnosis}
                onChange={(e) =>
                    setConsultation({ ...consultation, diagnosis: e.target.value })
                }
                style={styles.textarea}
                />
            </div>

            <div style={{ marginBottom: "15px" }}>
                <label>Notes</label>
                <textarea
                rows="3"
                value={consultation.notes}
                onChange={(e) =>
                    setConsultation({ ...consultation, notes: e.target.value })
                }
                style={styles.textarea}
                />
            </div>

            <div style={{ marginBottom: "15px" }}>
                <label>Follow Up Date</label>
                <input
                type="date"
                value={consultation.follow_up_date}
                onChange={(e) =>
                    setConsultation({ ...consultation, follow_up_date: e.target.value })
                }
                style={styles.input}
                />
            </div>

            <button style={styles.saveBtn} onClick={saveConsultation}>
                Save Consultation
            </button>
            </div>

            <button
                style={{ 
                ...styles.saveBtn, 
                background: "#d32f2f", 
                marginTop: "30px" 
                }}
                onClick={closeVisit}
            >
                Close Visit
            </button>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Arial"
  },

  title: {
    marginBottom: "30px"
  },

  patientBox: {
    background: "#f5f7fa",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "25px"
  },

  box: {
    background: "#f9fafc",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "25px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px"
    },

    input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    borderRadius: "6px",
    border: "1px solid #ccc"
    },

    textarea: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    borderRadius: "6px",
    border: "1px solid #ccc"
    },

    saveBtn: {
    marginTop: "20px",
    background: "#2e7d32",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer"
    },
};

export default ConsultationRoom;