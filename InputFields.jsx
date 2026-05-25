import { useContext } from "react";
import { FormContext } from "../App";

function InputFields() {

  const {
    formData,
    handleChange,
    darkTheme,
  } = useContext(FormContext);

  return (
    <div
      style={{
        backgroundColor: darkTheme ? "#1e1e1e" : "white",
        color: darkTheme ? "white" : "black",
        padding: "25px",
        borderRadius: "12px",
        width: "100%",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
      }}
    >

      <h2 style={{ textAlign: "center" }}>
        User Registration Form
      </h2>

      <div style={styles.inputGroup}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="skills"
          placeholder="Enter Skills"
          value={formData.skills}
          onChange={handleChange}
          style={styles.input}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Preview Data</h3>

        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>City:</strong> {formData.city}</p>
        <p><strong>Skills:</strong> {formData.skills}</p>
      </div>

    </div>
  );
}

const styles = {

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "20px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },

};

export default InputFields;