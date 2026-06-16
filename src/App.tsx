import { useState } from "react";
import "./App.css";
import { Field } from "./Field";

function App() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    alert("First Name: " + firstName + "\nEmail: " + email);
    setSubmitted(true);
  };

  return (
    <main className="container">
      <h1>Event #1</h1>

      <Field
        id="firstName"
        label="First Name"
        value={firstName}
        onChange={setFirstName}
      />

      <Field id="email" label="Email" value={email} onChange={setEmail} />

      <button onClick={handleSubmit} disabled={isSubmitted}>
        Sign Up
      </button>

      {isSubmitted && <p>Thank you for signing up!</p>}
    </main>
  );
}

export default App;
