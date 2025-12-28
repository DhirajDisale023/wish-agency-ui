// src/components/Services.jsx
export default function Services() {
  const services = [
    { title: "Web Development", desc: "Fast and scalable websites." },
    { title: "UI/UX Design", desc: "Clean and modern designs." },
    { title: "Consulting", desc: "Tech strategy and planning." },
  ];

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="p-6 border rounded-xl hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
