// src/components/PasswordForm.js
import React, { useState } from "react";
import api from "../api/axios";
import { encryptText } from "../utils/crypto";
import { generatePassword } from "./Generator";

export default function PasswordForm({ token, masterPassword, onAdd }) {
  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !password) return alert("Please provide title and password");
    if (!masterPassword) return alert("Enter master password in login");

    setLoading(true);
    try {
      const cipher = encryptText(password, masterPassword);
      const res = await api.post(
        "/passwords",
        { title, username, passwordEncrypted: cipher },
        { headers: { Authorization: "Bearer " + token } }
      );
      onAdd(res.data);
      setTitle("");
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ background: "#0b1220", padding: 12, borderRadius: 8 }}>
      <div style={{ marginBottom: 8 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (e.g. Gmail)"
          style={{ width: "100%", padding: 8, borderRadius: 6 }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username / Email"
          style={{ width: "100%", padding: 8, borderRadius: 6 }}
        />
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ flex: 1, padding: 8, borderRadius: 6 }}
        />
        <button
          type="button"
          onClick={() => setPassword(generatePassword(16))}
          style={{ padding: "8px 10px", borderRadius: 6 }}
        >
          Generate
        </button>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" style={{ flex: 1, padding: 10, background: "#2563eb", color: "#fff", borderRadius: 6 }}>
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
