import React, { useState } from "react";
import api from "../api/axios";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [masterPassword, setMasterPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      onLogin(res.data.token);
      // store master password only for this session (demo)
      sessionStorage.setItem("masterPassword", masterPassword);
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div style={{minHeight: "100vh", display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#0f1724", color:"#fff"}}>
      <form onSubmit={submit} style={{width:360, padding:20, background:"#0b1220", borderRadius:8}}>
        <h2 style={{textAlign:"center", marginBottom:12}}>PassX — Login</h2>

        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:"100%", padding:8, marginBottom:8}} />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Account password" style={{width:"100%", padding:8, marginBottom:8}} />
        <input type="password" value={masterPassword} onChange={e=>setMasterPassword(e.target.value)} placeholder="Master password (for encryption)" style={{width:"100%", padding:8, marginBottom:8}} />

        {error && <div style={{color:"#ff7b7b", marginBottom:8}}>{error}</div>}

        <button type="submit" style={{width:"100%", padding:10, background:"#2563eb", color:"#fff", border:0, borderRadius:4}}>Login</button>

        <button type="button" onClick={()=>window.location.href="/register"} style={{width:"100%", marginTop:8, padding:8, background:"transparent", color:"#cbd5e1", border:"1px solid #334155", borderRadius:4}}>
          Go to Register
        </button>
      </form>
    </div>
  );
}
