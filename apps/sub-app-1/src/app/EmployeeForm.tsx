"use client";
import React, { useState } from "react";

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 20, border: "1px solid #eee", borderRadius: 8 }}>
      <h2>Employee Form</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label>
          Name:
          <input name="name" value={form.name} onChange={handleChange} required style={{ width: "100%", padding: 8 }} />
        </label>
        <label>
          Age:
          <input name="age" type="number" value={form.age} onChange={handleChange} required style={{ width: "100%", padding: 8 }} />
        </label>
        <label>
          Email:
          <input name="email" type="email" value={form.email} onChange={handleChange} required style={{ width: "100%", padding: 8 }} />
        </label>
        <button type="submit" style={{ padding: "8px 16px" }}>Submit</button>
      </form>
      {submitted && (
        <div style={{ marginTop: 16, color: "green" }}>
          <strong>Submitted!</strong>
          <div>Name: {form.name}</div>
          <div>Age: {form.age}</div>
          <div>Email: {form.email}</div>
        </div>
      )}
    </div>
  );
}
