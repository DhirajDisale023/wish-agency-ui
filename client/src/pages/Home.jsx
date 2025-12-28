import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero-marketing.png";

/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

/* ================= SERVICES DATA ================= */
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

export default function Home() {
  return (
    <main className="overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Grow Your Business with
              <span className="text-amber-300"> Digital Marketing</span>
            </h1>

            <p className="mt-6 text-lg max-w-xl text-indigo-100 leading-relaxed">
              SEO, paid ads, social media, and high-converting websites —
              everything your brand needs to scale online.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                to="/services"
                className="px-8 py-3 rounded-lg bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition"
              >
                Our Services
              </Link>

              <Link
                to="/contact"
                className="px-8 py-3 rounded-lg border border-white text-white hover:bg-white/10 transition"
              >
                Free Consultation
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center"
          >
            <img
              src={heroImage}
              alt="Digital Marketing"
              className="w-full max-w-md drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["250+", "Projects Delivered"],
            ["120+", "Happy Clients"],
            ["8+", "Years Experience"],
            ["3x", "Average ROI"],
          ].map(([num, label]) => (
            <div key={label}>
              <h3 className="text-4xl font-extrabold text-indigo-700">{num}</h3>
              <p className="mt-2 text-slate-500 uppercase tracking-wide text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700">
              Our Digital Marketing Services
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Result-driven solutions designed to grow traffic, leads, and revenue.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="
                  bg-white border border-gray-200 rounded-xl p-8
                  hover:shadow-xl hover:-translate-y-1
                  transition
                "
              >
                <div className="text-4xl">{service.icon}</div>

                <h3 className="mt-4 text-xl font-semibold text-indigo-700">
                  {service.title}
                </h3>

                <p className="mt-3 text-slate-600">
                  {service.desc}
                </p>

                <Link
                  to={`/services#${service.id}`}
                  className="inline-block mt-6 text-indigo-600 font-semibold hover:text-indigo-700"
                >
                  Learn More →
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              to="/services"
              className="inline-block px-8 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-indigo-700">How We Work</h2>

          <div className="grid md:grid-cols-4 gap-8 mt-16">
            {[
              ["Discover", "Understand your business & goals"],
              ["Strategize", "Create data-driven marketing plans"],
              ["Execute", "Launch & optimize campaigns"],
              ["Scale", "Maximize ROI & growth"],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="
                  relative bg-white p-8 rounded-2xl
                  border border-gray-100
                  shadow-[0_12px_30px_rgba(0,0,0,0.08)]
                  hover:shadow-[0_25px_50px_rgba(79,70,229,0.18)]
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >
                <h3 className="text-xl font-semibold text-indigo-600">
                  {title}
                </h3>
                <p className="mt-2 text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-indigo-700">Case Studies</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              ["E-commerce Growth", "3x revenue in 6 months"],
              ["Local SEO Success", "Ranked #1 locally"],
              ["Lead Generation", "5x qualified leads"],
            ].map(([title, result]) => (
              <div key={title} className="border rounded-xl p-6 bg-white">
                <h3 className="font-semibold text-xl text-indigo-700">
                  {title}
                </h3>
                <p className="mt-2 text-slate-600">{result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-indigo-700">
            What Clients Say
          </h2>

          <div className="grid gap-8 mt-14 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Our leads doubled within three months. Our leads doubled within three months. Our leads doubled within three months. Our leads doubled within three months.",
              "Professional, transparent, and results-driven team. Professional, transparent, and results-driven team. Professional, transparent, and results-driven team.",
              "Professional, transparent, and results-driven team. Professional, transparent, and results-driven team. Professional, transparent, and results-driven team.",
            ].map((quote, index) => (
              <blockquote
                key={index}
                className="p-8 bg-gray-50 rounded-xl shadow text-slate-600 italic"
              >
                “{quote}”
              </blockquote>
            ))}
          </div>
        </div>
      </section>


      {/* ================= FINAL CTA ================= */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20 text-white text-center">
        <h2 className="text-3xl font-extrabold">Ready to Grow Your Business?</h2>

        <Link
          to="/contact"
          className="inline-block mt-8 px-8 py-3 rounded-lg bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </section>

    </main>
  );
}
