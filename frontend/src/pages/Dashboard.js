// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import api from "../api/axios";
import PasswordForm from "../components/PasswordForm";
import EntryCard from "../components/EntryCard";

export default function Dashboard({ token, onLogout }) {
  const [entries, setEntries] = useState([]);
  const masterPassword = sessionStorage.getItem("masterPassword") || "";

  useEffect(() => {
    if (!token) return;
    api
      .get("/passwords", { headers: { Authorization: "Bearer " + token } })
      .then((res) => setEntries(res.data))
      .catch((err) => console.error(err));
  }, [token]);

  const handleAdd = (entry) => setEntries((prev) => [entry, ...prev]);
  const handleDelete = (id) => setEntries((prev) => prev.filter((e) => e._id !== id));

  return (
    <div style={{ minHeight: "100vh", padding: 20, background: "#021025", color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1>Your Vault</h1>
        <div>
          <button onClick={() => { onLogout(); window.location.href = "/login"; }} style={{ padding: "8px 12px", borderRadius: 6 }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 800, marginBottom: 20 }}>
        <PasswordForm token={token} masterPassword={masterPassword} onAdd={handleAdd} />
      </div>

      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        {entries.map((e) => (
          <EntryCard key={e._id} entry={e} masterPassword={masterPassword} token={token} onDelete={handleDelete} />
        ))}
        {entries.length === 0 && <div style={{ color: "#94a3b8" }}>No passwords saved yet.</div>}
      </div>
    </div>
  );
}
