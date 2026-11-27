import { useEffect, useState } from "react";
import { FiFileText, FiMenu, FiX } from "react-icons/fi";
import pic from "../assets/pic.png";

const navItems = [
  { name: "About", link: "section2" },
  { name: "Skills", link: "section3" },
  { name: "Projects", link: "section4" },
  { name: "Contact", link: "section5" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToView = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`nav-glass sticky top-0 z-50 border-b transition-all ${
        scrolled ? "border-slate-200 shadow-sm" : "border-transparent"
      }`}
    >
      <div className="section-shell h-[72px] flex items-center justify-between">
        <button
          onClick={() => scrollToView("section1")}
          className="flex items-center gap-3 text-left"
          aria-label="Go to home"
        >
          <img
            src={pic}
            alt=""
            className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-white"
          />
          <div>
            <p className="font-display text-sm font-extrabold leading-none text-ink">Rohit Singha</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
              Full-Stack Developer
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.link}
              onClick={() => scrollToView(item.link)}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-teal"
            >
              {item.name}
            </button>
          ))}
          <button
            onClick={() => scrollToView("section5")}
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-teal"
          >
            Let&apos;s talk
          </button>
          <a
            href="https://drive.google.com/file/d/16MljKOd5-6ONeZJg3pae71cYcuNwrAdh/view"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-teal"
          >
            Resume
            <FiFileText />
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-paper px-4 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="section-shell flex flex-col !w-full gap-1">
            {navItems.map((item) => (
              <button
                key={item.link}
                onClick={() => scrollToView(item.link)}
                className="rounded-lg px-3 py-3 text-left text-sm font-bold text-slate-700 hover:bg-mist"
              >
                {item.name}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
