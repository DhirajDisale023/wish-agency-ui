import { Link } from "react-router-dom";

const services = [
  {
    id: "web-design",
    title: "Web Design & Development",
    desc: "High-performance, conversion-focused websites.",
    icon: "🌐",
  },
  {
    id: "paid-ads",
    title: "Paid Advertisement",
    desc: "ROI-driven Google & social ad campaigns.",
    icon: "💰",
  },
  {
    id: "seo",
    title: "SEO Marketing",
    desc: "Rank higher and drive organic traffic.",
    icon: "📈",
  },
  {
    id: "smm",
    title: "Social Media Marketing",
    desc: "Grow brand awareness and engagement.",
    icon: "📱",
  },
  {
    id: "local-seo",
    title: "Local SEO Services",
    desc: "Dominate local search results.",
    icon: "📍",
  },
  {
    id: "content",
    title: "Content Marketing",
    desc: "Content strategies that convert visitors.",
    icon: "✍️",
  },
];

export default function Services() {
  return (
    <main className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-700">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Comprehensive digital marketing solutions built to grow your business.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div className="text-4xl">{service.icon}</div>

              <h3 className="mt-4 text-xl font-semibold text-indigo-700">
                {service.title}
              </h3>

              <p className="mt-3 text-slate-600">
                {service.desc}
              </p>

              <Link
                to="/contact"
                className="inline-block mt-6 text-indigo-600 font-semibold hover:text-indigo-700"
              >
                Get Started →
              </Link>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
