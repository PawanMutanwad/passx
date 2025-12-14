// src/components/EntryCard.js
import React, { useState } from "react";
import api from "../api/axios";
import { decryptText } from "../utils/crypto";

export default function EntryCard({ entry, masterPassword, token, onDelete }) {
  const [show, setShow] = useState(false);
  const [decrypted, setDecrypted] = useState("");

  const handleToggle = () => {
    if (!show) {
      const plain = decryptText(entry.passwordEncrypted, masterPassword);
      setDecrypted(plain);
    } else {
      setDecrypted("");
    }
    setShow(!show);
  };

  const handleCopy = async () => {
    if (!decrypted) return alert("Decrypt first");
    await navigator.clipboard.writeText(decrypted);
    alert("Copied to clipboard");
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this entry?")) return;
    try {
      await api.delete("/passwords/" + entry._id, { headers: { Authorization: "Bearer " + token } });
      onDelete(entry._id);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div style={{ background: "#071029", padding: 12, borderRadius: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700 }}>{entry.title}</div>
          <div style={{ color: "#94a3b8", fontSize: 13 }}>Username: {entry.username || "—"}</div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={handleToggle} style={{ padding: "6px 8px", borderRadius: 6 }}>
            {show ? "Hide" : "Reveal"}
          </button>
          <button onClick={handleCopy} style={{ padding: "6px 8px", borderRadius: 6 }}>
            Copy
          </button>
          <button onClick={handleDelete} style={{ padding: "6px 8px", borderRadius: 6, color: "#fff", background: "#ef4444", border: "none" }}>
            Delete
          </button>
        </div>
      </div>

      {show && (
        <div style={{ marginTop: 10, fontFamily: "monospace", background: "#0b1220", padding: 8, borderRadius: 6 }}>
          {decrypted || <span style={{ color: "#94a3b8" }}>Unable to decrypt (wrong master password)</span>}
        </div>
      )}
    </div>
  );
}
