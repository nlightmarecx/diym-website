import { useEffect, useState } from "react";
import { GiIsland } from "react-icons/gi";
import { NavLink, useLocation } from "react-router-dom";

const LINKS = [
  { to: "/studio", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/government", label: "Government" },
];

// The same bar on every page: island and DIYB on the left, the pages and the
// Contact button on the right. On phones the pages move into a full-screen
// menu; Contact always stays visible.
const Navbar = ({ hidden = false }) => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // The island has a bright sky, so its bar uses dark text.
  const light = pathname === "/island" && !open;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ink = light ? "text-[#0b1120]" : "text-white";

  return (
    <header
      className={`site-nav fixed inset-x-0 top-0 z-40 font-poppins transition-[transform,visibility] duration-500 ${ink} ${
        hidden ? "invisible -translate-y-full" : "visible"
      } ${light || pathname === "/" ? "" : "nav-shade"}`}
    >
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-10">
        <div className="flex items-center gap-2">
          <NavLink
            to="/island"
            aria-label="Island"
            title="Island"
            className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:text-cyan-400"
          >
            <GiIsland size={28} aria-hidden="true" />
          </NavLink>
          <NavLink
            to="/"
            aria-label="DIYB home"
            className="flex h-11 items-center text-lg font-semibold tracking-[0.2em] transition-colors hover:text-cyan-400"
          >
            DIYB
          </NavLink>
        </div>

        <div className="flex items-center gap-2 sm:gap-7">
          <nav aria-label="Pages" className="hidden gap-7 lg:flex">
            {LINKS.map(({ to, label }) => (
              <NavLink key={to} to={to} className="nav-link py-2.5">
                {label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            to="/contact"
            className={`flex min-h-[44px] items-center rounded-full border px-5 font-medium transition-colors ${
              light
                ? "border-[#0b1120] hover:bg-[#0b1120] hover:text-white"
                : "border-cyan-300 text-cyan-200 hover:bg-cyan-300 hover:text-black"
            }`}
          >
            Contact
          </NavLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            <span className={`burger ${open ? "is-open" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="site-menu"
          aria-label="Menu"
          className="menu-door fixed inset-0 flex h-[100dvh] flex-col justify-center gap-3 bg-black px-8 lg:hidden"
        >
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-2 text-4xl font-semibold ${isActive ? "text-cyan-300" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
