import { useState } from "react";

const initialFormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  budget: "",
  message: "",
};

const inputClass =
  "w-full rounded-lg px-4 py-3 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none bg-white";

export default function QuoteDialog({ open, onClose }) {
  const [form, setForm] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/quote`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "quote" }),
        }
      );

      if (!res.ok) throw new Error("Submit failed");

      setSuccess(true);
      setForm(initialFormState);

      setTimeout(() => {
        setSuccess(false);
        onClose(); // ✅ CLOSES MODAL
      }, 1200);
    } catch (err) {
      console.error("Quote submit error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-md rounded-xl p-6 space-y-4">
        <h2 className="text-xl font-bold">Get a Quote</h2>

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-2 rounded">
            Submitted successfully!
          </div>
        )}

        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className={inputClass} required />
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className={inputClass} required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className={inputClass} required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className={inputClass} />

        <select name="budget" value={form.budget} onChange={handleChange} className={inputClass}>
          <option value="">Select Budget</option>
          <option>Less Than $1000</option>
          <option>$1000 – $5000</option>
          <option>$5000+</option>
        </select>

        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className={`${inputClass} h-24`} />

        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white py-2 rounded-lg disabled:opacity-60">
            {loading ? "Sending..." : "Submit"}
          </button>
          <button type="button" onClick={onClose} className="flex-1 border border-gray-300 rounded-lg">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
