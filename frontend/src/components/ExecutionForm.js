import React, { useState } from "react";
import { executeWorkflow } from "../services/api";
import ExecutionLogs from "./ExecutionLogs";

function ExecutionForm() {
  const [form, setForm] = useState({
    patient_name: "",
    department: "",
    priority: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await executeWorkflow(form);
      setResult(res.data);
    } catch (err) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h2>🏥 Hospital Appointment Workflow</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          name="patient_name"
          placeholder="Patient Name"
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department (e.g. Cardiology)"
          onChange={handleChange}
          required
        />

        <select name="priority" onChange={handleChange} required>
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button type="submit">
          {loading ? "Processing..." : "Execute Workflow"}
        </button>
      </form>

      {result && <ExecutionLogs result={result} />}
    </div>
  );
}

export default ExecutionForm;