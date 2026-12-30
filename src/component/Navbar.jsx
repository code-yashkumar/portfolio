import { useEffect, useState, useCallback } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback((sectionId, fallbackId) => {
    setOpen(false);
    const el =
      document.getElementById(sectionId) ||
      (fallbackId ? document.getElementById(fallbackId) : null);
    if (!el) return;
    const offset = 100;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] backdrop-blur-xl transition-all duration-300 rounded-xl px-4 py-3 ${
        scrolled ? "max-w-[720px] bg-neutral-900/40" : "max-w-[1100px] bg-neutral-900/85"
      }`}
    >
      <div className="flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg text-white italic font-semibold nav-glow glow-text"
        >
          Yash.
        </button>

        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
          <li onClick={() => scrollToSection("about")} className="hover:text-white font-semibold cursor-pointer transition glow-text">About</li>
          <li onClick={() => scrollToSection("projects")} className="hover:text-white font-semibold cursor-pointer transition glow-text">Project</li>
          <li onClick={() => scrollToSection("testimonials", "projects")} className="hover:text-white font-semibold cursor-pointer transition glow-text">Experience</li>
        </ul>

        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:block bg-white text-black text-sm px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          Get In Touch
        </button>

        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5">
          <span className={`h-[2px] w-6 bg-white transition ${open && "rotate-45 translate-y-[6px]"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "opacity-0"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "-rotate-45 -translate-y-[6px]"}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/10">
          <ul className="flex flex-col gap-4 text-sm text-gray-300">
            <li onClick={() => scrollToSection("about")} className="hover:text-white cursor-pointer">About</li>
            <li onClick={() => scrollToSection("projects")} className="hover:text-white cursor-pointer">Project</li>
            <li onClick={() => scrollToSection("testimonials", "projects")} className="hover:text-white cursor-pointer">Reviews</li>
            <li>
              <button onClick={() => scrollToSection("contact")} className="mt-2 w-full bg-white text-black py-2 rounded-lg">
                Get In Touch
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
