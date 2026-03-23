import React, { useState } from "react";

export default function App(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [token,setToken]=useState("");

  const login = async ()=>{
    const res = await fetch("http://localhost:3001/auth/login",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({email,password})
    });
    const data = await res.json();
    setToken(data.token);
  };

  return (
    <div style={{padding:20}}>
      <h1>Math Visual Pro</h1>
      <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
      <input placeholder="senha" type="password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <p>Token: {token}</p>
    </div>
  );
}
