import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setLoading(false);

    if (res.ok) {
      alert("Message sent!");
      form.reset();
    } else {
      alert("Failed to send message");
    }
  }

  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="max-w-xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Name"
            className="w-full border px-4 py-3 rounded-lg"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full border px-4 py-3 rounded-lg"
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            className="w-full border px-4 py-3 rounded-lg"
            required
          ></textarea>

          <button
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
