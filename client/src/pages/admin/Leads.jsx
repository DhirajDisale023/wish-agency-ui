import { useEffect, useState } from "react";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/leads")
      .then((res) => res.json())
      .then((data) => {
        setLeads(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Leads Dashboard</h1>
        <span className="text-sm text-gray-500">
          Total Leads: {leads.length}
        </span>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-10 text-gray-500">
          Loading leads...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && leads.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No leads found.
        </div>
      )}

      {/* TABLE */}
      {!loading && leads.length > 0 && (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Submitted On</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id}>
                  <td className="font-medium">
                    {lead.firstName} {lead.lastName}
                  </td>
                  <td>{lead.email}</td>
                  <td>{lead.phone || "-"}</td>
                  <td className="max-w-xs truncate" title={lead.message}>
                    {lead.message}
                  </td>
                  <td className="text-sm text-gray-500">
                    {new Date(lead.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
