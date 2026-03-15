import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterPatientPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patient_code: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    dob: "",
    gender: "",
    blood_group: "",
    mobile_number: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      uuid: crypto.randomUUID(),
    };

    fetch("http://localhost:8000/api/patients/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to register patient");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Patient created:", data);
        alert("Patient registered successfully");
        navigate("/patients");
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Registration failed");
      });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Register New Patient</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.row}>
            <input
              name="patient_code"
              placeholder="Patient Code"
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <input
              name="first_name"
              placeholder="First Name"
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              name="middle_name"
              placeholder="Middle Name"
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="last_name"
              placeholder="Last Name"
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <input
              type="date"
              name="dob"
              onChange={handleChange}
              required
              style={styles.input}
            />

            <select
              name="gender"
              onChange={handleChange}
              required
              style={styles.input}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input
              name="blood_group"
              placeholder="Blood Group"
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <input
              name="mobile_number"
              placeholder="Mobile Number"
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <textarea
            name="address"
            placeholder="Address"
            onChange={handleChange}
            style={styles.textarea}
          />

          <div style={styles.buttonRow}>
            <button type="submit" style={styles.submitButton}>
              Register Patient
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              style={styles.backButton}
            >
              Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#e0f7fa,#f1f8e9)",
    fontFamily: "Arial, sans-serif",
    padding: "30px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "14px",
    width: "100%",
    maxWidth: "800px",
    boxShadow: "0px 8px 30px rgba(0,0,0,0.15)",
  },

  title: {
    marginBottom: "25px",
    textAlign: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  row: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "80px",
    fontSize: "14px",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  submitButton: {
    flex: 1,
    padding: "12px",
    background: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },

  backButton: {
    flex: 1,
    padding: "12px",
    background: "#616161",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default RegisterPatientPage;