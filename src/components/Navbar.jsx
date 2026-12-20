import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Leaf, ArrowUpRight } from "lucide-react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { defaultWhatsAppMessage, whatsappUrl } from "../data/nurseryData";

const links = [
  { label: "Home", to: "/" },
  { label: "Plants", to: "/plants" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 16));

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-[350ms] ${scrolled ? "border-b border-border-soft bg-bg-main/90 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="page-shell flex h-full items-center justify-between">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 text-text-heading" aria-label="Bypass Garden home">
          <Leaf size={22} strokeWidth={1.5} />
          <span className="editorial-heading text-[1.65rem] leading-none">Bypass Garden</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `text-[0.72rem] transition-colors duration-[350ms] hover:text-text-heading ${isActive ? "font-semibold text-text-heading" : "text-text-muted"}`}>
              {label}
            </NavLink>
          ))}
        </nav>

        <a
          href={whatsappUrl(defaultWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-brand px-5 py-3 text-[0.68rem] font-semibold text-brand-text transition-colors duration-[350ms] hover:opacity-90 md:inline-flex"
        >
          WhatsApp Us <ArrowUpRight size={14} />
        </a>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-text-heading"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="absolute inset-x-0 top-[72px] border-b border-border-soft bg-bg-main px-6 pb-7 pt-3 shadow-sm md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(({ label, to }) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu} className={({ isActive }) => `border-b border-border-soft py-4 text-sm ${isActive ? "font-semibold text-text-heading" : "text-text-muted"}`}>
                {label}
              </NavLink>
            ))}
            <a href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm text-brand-text">
              WhatsApp Us <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
