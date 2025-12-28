import { useState } from "react";

/* ================= INITIAL STATE ================= */
const initialFormState = {
  service: "Book A FREE 15 Minutes Digital Marketing Consultancy",
  timeSlot: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  website: "",
  company: "",
  employees: "",
  role: "",
  monthlySpend: "",
  message: "",
};

/* ================= INPUT STYLE ================= */
const inputClass =
  "w-full rounded-lg px-4 py-3 border border-gray-300 bg-white " +
  "focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none";

export default function Contact() {
  const [form, setForm] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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
          body: JSON.stringify({ ...form, source: "contact" }),
        }
      );

      if (!res.ok) throw new Error("Submit failed");

      setSuccess(true);
      setForm(initialFormState);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Contact submit error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50">

      {/* ================= MAP ================= */}
      <section className="h-[420px] w-full">
        <iframe
          title="Google Map"
          className="w-full h-full border-0"
          loading="lazy"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.08679983703!2d-122.41941568468142!3d37.77492977975952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064dfb3b799%3A0x76b6eabbc1bfa0b2!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1695761688479"
        />
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* LEFT INFO */}
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">
            Contact Wish Digital Services
          </h1>
          <p className="mt-4 text-slate-600">
            Fill out the form and our digital marketing experts will
            contact you shortly.
          </p>

          <div className="mt-6 space-y-2 text-slate-600">
            <p><b>📍 Address:</b> New Jersey, USA</p>
            <p><b>📞 Phone:</b> +1-201-884-3302</p>
            <p><b>✉️ Email:</b> info@wishdigitalservices.com</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-xl p-8 space-y-4"
        >
          {success && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded">
              Thank you! Your request has been submitted.
            </div>
          )}

          <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
            <option>Book A FREE 15 Minutes Digital Marketing Consultancy</option>
            <option>SEO Services</option>
            <option>Paid Advertising</option>
            <option>Social Media Marketing</option>
            <option>Web Design & Development</option>
          </select>

          <select name="timeSlot" value={form.timeSlot} onChange={handleChange} className={inputClass}>
            <option value="">Preferred Time *</option>
            <option>Morning Hours</option>
            <option>Afternoon Hours</option>
            <option>Evening Hours</option>
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name *" required className={inputClass} />
            <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name *" required className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" required className={inputClass} />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone *" required className={inputClass} />
          </div>

          <input name="website" value={form.website} onChange={handleChange} placeholder="Share Your Website" className={inputClass} />
          <input name="company" value={form.company} onChange={handleChange} placeholder="Company Name" className={inputClass} />

          <select name="employees" value={form.employees} onChange={handleChange} className={inputClass}>
            <option value="">Number of Employees *</option>
            <option>1-20</option>
            <option>21-50</option>
            <option>51-200</option>
            <option>200+</option>
          </select>

          <input name="role" value={form.role} onChange={handleChange} placeholder="What is Your Role" className={inputClass} />

          <select name="monthlySpend" value={form.monthlySpend} onChange={handleChange} className={inputClass}>
            <option value="">How much do you currently spend on digital marketing per month?</option>
            <option>Less Than $1000</option>
            <option>$1000 – $5000</option>
            <option>$5000 – $10000</option>
            <option>$10000+</option>
          </select>

          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Comment or Message" className={`${inputClass} h-28 resize-none`} />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg py-3 bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </section>
    </main>
  );
}
