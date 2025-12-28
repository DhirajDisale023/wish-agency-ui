import { motion } from "framer-motion";

/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <main className="bg-gray-50">

      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl font-extrabold"
          >
            About Wish Digital Services
          </motion.h1>
          <p className="mt-4 text-lg text-indigo-100 max-w-3xl mx-auto">
            A performance-driven digital marketing agency helping businesses grow
            through strategy, creativity, and technology.
          </p>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* LEFT */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-indigo-700">
            Who We Are
          </h2>

          <p className="mt-4 text-slate-600">
            Wish Digital Services is a full-service digital marketing agency
            dedicated to delivering measurable growth for startups, SMEs,
            and enterprises.
          </p>

          <p className="mt-4 text-slate-600">
            From SEO and paid advertising to high-converting websites and
            social media marketing, we focus on results — not vanity metrics.
          </p>

          <p className="mt-4 text-slate-600">
            Our team blends creativity, data, and technology to build scalable
            digital strategies that generate real ROI.
          </p>
        </motion.div>

        {/* RIGHT – STATS */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            ["250+", "Projects Delivered"],
            ["120+", "Happy Clients"],
            ["8+", "Years of Experience"],
            ["3x", "Average ROI"],
          ].map(([num, label]) => (
            <div
              key={label}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-extrabold text-indigo-700">
                {num}
              </div>
              <div className="mt-2 text-slate-600">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-indigo-700">
            Why Choose Wish Digital Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              ["Results-Focused", "We prioritize leads, sales, and growth."],
              ["Transparent Process", "Clear communication and honest reporting."],
              ["Custom Strategies", "No one-size-fits-all marketing plans."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="bg-gray-50 border border-gray-200 rounded-xl p-8"
              >
                <h3 className="text-xl font-semibold text-indigo-700">
                  {title}
                </h3>
                <p className="mt-3 text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[280px] w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="Wish Digital Services Location"
              className="w-full h-full border-0"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.08679983703!2d-122.41941568468142!3d37.77492977975952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064dfb3b799%3A0x76b6eabbc1bfa0b2!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1695761688479"
            />
          </div>
        </div>
      </section>

      {/* ================= CONTACT DETAILS ================= */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-indigo-700">
            Contact Information
          </h2>

          <div className="mt-10 space-y-4 text-slate-600 text-lg">
            <p><b>📍 Address:</b> New Jersey, United States</p>
            <p><b>📞 Phone:</b> +1-201-884-3302</p>
            <p><b>✉️ Email:</b> info@wishdigitalservices.com</p>
            <p><b>🕒 Working Hours:</b> Monday – Friday, 9:00 AM – 6:00 PM</p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20 text-white text-center">
        <h2 className="text-3xl font-bold">
          Let’s Build Your Digital Growth Strategy
        </h2>

        <p className="mt-4 text-indigo-100">
          Book a free 15-minute digital marketing consultation today.
        </p>

        <a
          href="/contact"
          className="inline-block mt-8 px-8 py-3 rounded-lg bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition"
        >
          Contact Us
        </a>
      </section>

    </main>
  );
}
