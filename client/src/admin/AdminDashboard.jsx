
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL + "/leads", {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(setLeads);
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>
      <ul>
        {leads.map(l => (
          <li key={l._id}>{l.name} - {l.email}</li>
        ))}
      </ul>
    </div>
  );
}
