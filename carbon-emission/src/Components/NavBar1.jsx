import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function NavBar1() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Elevate navbar on scroll for premium feel
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  const linkBase =
    "group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-emerald-800 hover:text-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50 transition-colors duration-500 ease-out hover:bg-emerald-100/50";

  const activeLink =
    "bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 text-white shadow-sm ring-1 ring-inset ring-white/20 hover:text-white";

  return (
    <nav className={`sticky top-0 z-40 border-b border-emerald-100/50 bg-white/50 backdrop-blur-lg supports-[backdrop-filter]:bg-white/40 transition-all duration-500 ease-out ${
      scrolled ? "backdrop-saturate-150 shadow-[0_8px_30px_rgba(2,6,23,0.08)]" : "shadow-none"
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo + Company Name */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Company Logo"
              className="h-10 w-10 rounded-lg shadow-sm ring-1 ring-emerald-100/70 object-cover"
            />
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-slate-800 select-none">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-400">MyCompany</span>
            </span>
          </div>

          {/* Right: Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink
              to="/upstream"
              className={({ isActive }) => `${linkBase} ${isActive ? activeLink : ""}`}
            >
              Upstream
            </NavLink>
            <NavLink
              to="/downstream"
              className={({ isActive }) => `${linkBase} ${isActive ? activeLink : ""}`}
            >
              Downstream Analysis
            </NavLink>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 active:from-emerald-800/90 active:to-emerald-900/90 transition-colors duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
            >
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-emerald-900 hover:bg-emerald-100/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 transition duration-300 ease-out"
              aria-controls="primary-navigation"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Toggle menu</span>
              {/* Hamburger / Close icon */}
              {!open ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="primary-navigation"
        className={`md:hidden border-t border-emerald-100/60 bg-white/60 backdrop-blur-lg shadow-sm transition-all duration-500 ease-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col gap-2">
            <NavLink
              to="/upstream"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `${linkBase} ${isActive ? activeLink : ""}`}
            >
              Upstream
            </NavLink>
            <NavLink
              to="/downstream"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `${linkBase} ${isActive ? activeLink : ""}`}
            >
              Downstream Analysis
            </NavLink>
            <button
              onClick={() => {
                setOpen(false);
                handleLogout();
              }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 active:from-emerald-800/90 active:to-emerald-900/90 transition-colors duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
