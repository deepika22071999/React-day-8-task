import { createContext, useState } from "react";
import FormComponent from "./components/FormComponent";

// Create Context
export const FormContext = createContext();

function App() {

  // Form Data State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    skills: "",
  });

  // Theme State
  const [darkTheme, setDarkTheme] = useState(false);

  // Handle Input Change
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  // Toggle Theme
  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  return (

    <FormContext.Provider
      value={{
        formData,
        handleChange,
        darkTheme,
      }}
    >

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: darkTheme
            ? "linear-gradient(135deg, #232526, #414345)"
            : "linear-gradient(135deg, #74ebd5, #9face6)",
          padding: "20px",
          transition: "0.3s",
        }}
      >

        <div style={{ width: "400px" }}>

          <button
            onClick={toggleTheme}
            style={{
              marginBottom: "20px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor: darkTheme ? "#ffd700" : "#333",
              color: darkTheme ? "black" : "white",
              width: "100%",
              fontSize: "16px",
            }}
          >
            Toggle Theme
          </button>

          <FormComponent />

        </div>

      </div>

    </FormContext.Provider>
  );
}

export default App;