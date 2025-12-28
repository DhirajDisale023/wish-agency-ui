
import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch(import.meta.env.VITE_API_URL + "/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      window.location.href = "/admin/dashboard";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 border rounded">
        <input className="border p-2 mb-2" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" className="border p-2 mb-4" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button className="bg-sky-400 px-4 py-2 rounded" onClick={login}>Login</button>
      </div>
    </div>
  );
}
