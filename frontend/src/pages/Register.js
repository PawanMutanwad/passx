import React, { useState } from "react";
import api from "../api/axios";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", { email, password });
      setMsg("Registered! Now go to Login.");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div style={{minHeight: "100vh", display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#0f1724", color:"#fff"}}>
      <form onSubmit={submit} style={{width:360, padding:20, background:"#0b1220", borderRadius:8}}>
        <h2 style={{textAlign:"center", marginBottom:12}}>PassX — Register</h2>

        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:"100%", padding:8, marginBottom:8}} />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Account password" style={{width:"100%", padding:8, marginBottom:8}} />

        <button type="submit" style={{width:"100%", padding:10, background:"#16a34a", color:"#fff", border:0, borderRadius:4}}>Register</button>

        {msg && <div style={{marginTop:10, color:"#cbd5e1"}}>{msg}</div>}

        <button type="button" onClick={()=>window.location.href="/login"} style={{width:"100%", marginTop:8, padding:8, background:"transparent", color:"#cbd5e1", border:"1px solid #334155", borderRadius:4}}>
          Go to Login
        </button>
      </form>
    </div>
  );
}
