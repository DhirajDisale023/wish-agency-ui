import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import QuoteDialog from "./QuoteDialog";

const navItem =
  "relative flex items-center h-full px-5 font-semibold text-[15px] tracking-wide transition-colors";

export default function Navbar() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [caseOpen, setCaseOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= TOPBAR ================= */}
      <div className="bg-indigo-900 text-indigo-100 text-sm">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">
          <div className="flex gap-6">
            <span>Welcome To WishDigital Services! Reach us at </span>
            <span>📞 +1-201-884-3302</span>
            <span>✉️ info@wishdigitalservices.com</span>
          </div>
          {/* <div className="hidden md:flex gap-4 font-medium">
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div> */}
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav
        className={`
          sticky top-0 z-50 backdrop-blur-xl
          ${scrolled ? "bg-white/85 shadow-md h-16" : "bg-white h-20"}
          transition-all duration-300
        `}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          {/* ================= BRAND ================= */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Wish Digital Services"
              className={`transition-all ${scrolled ? "h-10" : "h-12"}`}
            />
            <div className="leading-tight">
              <div className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                WISH
              </div>
              <div className="text-[11px] tracking-[0.25em] text-gray-500 uppercase">
                Digital Services
              </div>
            </div>
          </Link>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center h-full">

            <NavLink
              to="/"
              className={`${navItem} ${pathname === "/" ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"}`}
            >
              Home
            </NavLink>

            {/* ================= SERVICES (DESKTOP) ================= */}
            {/* <div className="relative group h-full">
              <Link
                to="/services"
                className={`${navItem} ${pathname.startsWith("/services") ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"}`}
              >
                Services
              </Link>
              */}

              {/* Caret */}
              {/*
              <div className="absolute left-1/2 -translate-x-1/2 bottom-1 w-3 h-3 rotate-45 bg-white border-l border-t border-indigo-200 opacity-0 group-hover:opacity-100 transition" />
              */}
              {/* Mega menu */}
              {/*
              <div
                className="
                  absolute left-1/2 top-full -translate-x-1/2
                  w-[700px]
                  bg-white/95 backdrop-blur-xl
                  border border-indigo-200
                  rounded-2xl rounded-t-none
                  shadow-2xl
                  opacity-0 invisible translate-y-2
                  group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                  transition-all duration-200
                  grid grid-cols-2 overflow-hidden
                "
              >
                {[
                  ["🎨", "Web Design & Marketing", "web-design"],
                  ["📢", "Paid Advertisement", "paid-ads"],
                  ["🔍", "SEO Marketing", "seo"],
                  ["📱", "SMM Advertising", "smm"],
                  ["📍", "Local SEO Services", "local-seo"],
                  ["✍️", "Content Marketing", "content"],
                ].map(([icon, label, id]) => (
                  <Link
                    key={id}
                    to={`/services#${id}`}
                    className="flex items-center gap-4 px-6 py-5 font-semibold text-gray-800 border-b border-r border-indigo-100 hover:bg-indigo-50 hover:text-indigo-700 transition"
                  >
                    <span className="text-xl">{icon}</span>
                    {label}
                  </Link>
                ))}
              </div>
            </div> */}

            {/* ================= SERVICES (DESKTOP) ================= */}
            <div className="relative group h-full">
              <Link
                to="/services"
                className={`${navItem} text-gray-800 hover:text-indigo-600`}
              >
                Services
              </Link>

              <div className="absolute left-0 top-full w-60 bg-white border border-indigo-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link
                  to="/services#web-design"
                  className="block px-5 py-4 font-semibold hover:bg-indigo-50"
                >
                  Web Design & Marketing
                </Link>
                <Link
                  to="/services#paid-ads"
                  className="block px-5 py-4 font-semibold hover:bg-indigo-50"
                >
                  Paid Advertisement
                </Link>
                <Link
                  to="/services#seo"
                  className="block px-5 py-4 font-semibold hover:bg-indigo-50"
                >
                  SEO Marketing
                </Link>
                <Link
                  to="/services#smm"
                  className="block px-5 py-4 font-semibold hover:bg-indigo-50"
                >
                  SMM Advertising
                </Link>
              </div>
            </div>


            {/* ================= CASE STUDIES (DESKTOP) ================= */}
            {/* <div className="relative group h-full">
              <span className={`${navItem} text-gray-800 hover:text-indigo-600 cursor-pointer`}>
                Case Studies
              </span>

              <div className="absolute left-0 top-full w-60 bg-white border border-indigo-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link to="/case-studies" className="block px-5 py-4 font-semibold hover:bg-indigo-50">Our Clients</Link>
                <Link to="/case-studies" className="block px-5 py-4 font-semibold hover:bg-indigo-50">Success Stories</Link>
              </div>
            </div> */}

            <NavLink to="/about" className={`${navItem} ${pathname === "/about" ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"}`}>
              About
            </NavLink>

            {/* <NavLink to="/blog" className={`${navItem} ${pathname === "/blog" ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"}`}>
              Blog
            </NavLink> */}

            <NavLink to="/contact" className={`${navItem} ${pathname === "/contact" ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"}`}>
              Contact
            </NavLink>

            <button
              onClick={() => setQuoteOpen(true)}
              className="ml-6 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
            >
              Get Quote
            </button>
          </div>

          {/* ================= MOBILE TOGGLE ================= */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-2xl">
            ☰
          </button>
        </div>
      </nav>

      {/* ================= MOBILE ACCORDION MENU ================= */}
      {/* {mobileOpen && (
        <div className="md:hidden bg-white border-t px-6 py-5 space-y-4 font-semibold">

          <NavLink to="/" onClick={() => setMobileOpen(false)}>Home</NavLink>

          <div>
            <button onClick={() => setServicesOpen(!servicesOpen)} className="w-full flex justify-between">
              Services <span>{servicesOpen ? "−" : "+"}</span>
            </button>
            {servicesOpen && (
              <div className="mt-3 pl-4 border-l border-indigo-200 space-y-2">
                {[
                  ["Web Design & Marketing", "web-design"],
                  ["Paid Advertisement", "paid-ads"],
                  ["SEO Marketing", "seo"],
                  ["SMM Advertising", "smm"],
                  ["Local SEO Services", "local-seo"],
                  ["Content Marketing", "content"],
                ].map(([label, id]) => (
                  <Link
                    key={id}
                    to={`/services#${id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-gray-700 hover:text-indigo-600"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button onClick={() => setCaseOpen(!caseOpen)} className="w-full flex justify-between">
              Case Studies <span>{caseOpen ? "−" : "+"}</span>
            </button>
            {caseOpen && (
              <div className="mt-3 pl-4 border-l border-indigo-200 space-y-2">
                <Link to="/case-studies" onClick={() => setMobileOpen(false)}>Our Clients</Link>
                <Link to="/case-studies" onClick={() => setMobileOpen(false)}>Success Stories</Link>
              </div>
            )}
          </div>

          <NavLink to="/about" onClick={() => setMobileOpen(false)}>About</NavLink>
          <NavLink to="/blog" onClick={() => setMobileOpen(false)}>Blog</NavLink>
          <NavLink to="/contact" onClick={() => setMobileOpen(false)}>Contact</NavLink>

          <button
            onClick={() => {
              setQuoteOpen(true);
              setMobileOpen(false);
            }}
            className="w-full mt-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow"
          >
            Get Quote
          </button>
        </div>
      )} */}

      {/* ================= MOBILE ACCORDION MENU ================= */}
      {/* ================= MOBILE ACCORDION MENU ================= */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-6 py-5 font-semibold flex flex-col space-y-4">

          {/* HOME */}
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block w-full py-2 text-left text-gray-800 hover:text-indigo-600"
          >
            Home
          </NavLink>

          {/* SERVICES */}
          <div className="flex flex-col">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="w-full flex justify-between items-center py-2 text-left text-gray-800 hover:text-indigo-600"
            >
              <span>Services</span>
              <span>{servicesOpen ? "−" : "+"}</span>
            </button>

            {servicesOpen && (
              <div className="mt-3 ml-3 pl-4 border-l border-indigo-200 flex flex-col space-y-2">
                {[
                  ["Web Design & Marketing", "web-design"],
                  ["Paid Advertisement", "paid-ads"],
                  ["SEO Marketing", "seo"],
                  ["SMM Advertising", "smm"],
                  ["Local SEO Services", "local-seo"],
                  ["Content Marketing", "content"],
                ].map(([label, id]) => (
                  <Link
                    key={id}
                    to={`/services#${id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block w-full py-2 text-gray-700 hover:text-indigo-600"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* CASE STUDIES */}
          {/* <div className="flex flex-col">
            <button
              onClick={() => setCaseOpen(!caseOpen)}
              className="w-full flex justify-between items-center py-2 text-left text-gray-800 hover:text-indigo-600"
            >
              <span>Case Studies</span>
              <span>{caseOpen ? "−" : "+"}</span>
            </button>

            {caseOpen && (
              <div className="mt-3 ml-3 pl-4 border-l border-indigo-200 flex flex-col space-y-2">
                <Link
                  to="/case-studies"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2 text-gray-700 hover:text-indigo-600"
                >
                  Our Clients
                </Link>
                <Link
                  to="/case-studies"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2 text-gray-700 hover:text-indigo-600"
                >
                  Success Stories
                </Link>
              </div>
            )}
          </div> */}

          {/* ABOUT */}
          <NavLink
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block w-full py-2 text-left text-gray-800 hover:text-indigo-600"
          >
            About
          </NavLink>

          {/* BLOG */}
          {/* <NavLink
            to="/blog"
            onClick={() => setMobileOpen(false)}
            className="block w-full py-2 text-left text-gray-800 hover:text-indigo-600"
          >
            Blog
          </NavLink> */}

          {/* CONTACT */}
          <NavLink
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full py-2 text-left text-gray-800 hover:text-indigo-600"
          >
            Contact
          </NavLink>

          {/* CTA */}
          <button
            onClick={() => {
              setQuoteOpen(true);
              setMobileOpen(false);
            }}
            className="w-full mt-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow"
          >
            Get Quote
          </button>

        </div>
      )}



      <QuoteDialog open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
