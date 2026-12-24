export default function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[1100px] bg-neutral-900/85 backdrop-blur-xl rounded-xl px-4 py-3">
      <div className="flex items-center justify-between">
        <a href="#top" className="text-lg text-white italic font-semibold nav-glow glow-text">
          Portfolio.
        </a>
        <ul className="flex gap-6 text-sm text-gray-300">
          <li><a href="#about" className="hover:text-white font-semibold transition">About</a></li>
          <li><a href="#projects" className="hover:text-white font-semibold transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-white font-semibold transition">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
