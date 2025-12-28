import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1E3A5F] to-[#162E4D] text-gray-200 mt-1">

      {/* ================= MAIN FOOTER ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

        {/* ================= ADDRESS ================= */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white">
              📍
            </div>
            <div>
              <p className="font-semibold text-white">Address</p>
              <p className="mt-1 leading-relaxed">
                Wish Digital Services<br />
                New Jersey,<br />
                United States
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white">
              📞
            </div>
            <div>
              <p className="font-semibold text-white">Phone</p>
              <p className="mt-1">+1-201-884-3302</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white">
              ✉️
            </div>
            <div>
              <p className="font-semibold text-white">Email</p>
              <p className="mt-1">info@wishdigitalservices.com</p>
            </div>
          </div>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
            <li><Link to="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* ================= BLOG LINKS ================= */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Blog Links
          </h4>
          <ul className="space-y-3">
            <li><Link to="/blog" className="hover:text-white transition">Digital Marketing</Link></li>
            <li><Link to="/blog" className="hover:text-white transition">Content Marketing</Link></li>
            <li><Link to="/blog" className="hover:text-white transition">Social Media Marketing</Link></li>
            <li><Link to="/blog" className="hover:text-white transition">Search Engine Optimization</Link></li>
          </ul>
        </div>

        {/* ================= IMPORTANT LINKS ================= */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Important Links
          </h4>
          <ul className="space-y-3">
            <li><Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/cookies-policy" className="hover:text-white transition">Cookies Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Wish Digital Services. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-lg text-gray-400">
            <a href="#" className="hover:text-white transition">𝕏</a>
            <a href="#" className="hover:text-white transition">📷</a>
            <a href="#" className="hover:text-white transition">in</a>
            <a href="#" className="hover:text-white transition">▶</a>
          </div>

        </div>
      </div>
    </footer>
  );
}
