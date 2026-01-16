import { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Registration Successful 🎉</h2>
        <p>Thank you, {formData.name}.</p>
        <p>You have registered interest for: <strong>{formData.course}</strong></p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, maxWidth: 400 }}>
      <h2>Register Interest</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            required
            onChange={handleChange}
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            required
            onChange={handleChange}
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>Course:</label><br />
          <input
            type="text"
            name="course"
            required
            placeholder="e.g. C346 Mobile App Development"
            onChange={handleChange}
          />
        </div>

        <button style={{ marginTop: 15 }} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
