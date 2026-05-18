import { useState } from "react";
import logo from "../assets/Group 44.svg";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home",      href: "#home" },
    { name: "About",     href: "#about" },
    { name: "Service",   href: "#service" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Blog",      href: "#blog" },
  ];

  return (
    <nav className="max-w-[1170px] mx-auto flex items-center justify-between py-4 px-4 xl:px-0 relative">

      <img src={logo} alt="Logo" className="cursor-pointer hover:opacity-80 transition duration-300" />

      <ul className="hidden md:flex gap-8">
        {navLinks.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              onClick={() => setActive(item.name)}
              className={`transition duration-200 ${
                active === item.name
                  ? "text-white font-semibold border-b-2 border-[#FFA63A] pb-1"
                  : "text-[#A1B5BB] hover:text-white"
              }`}
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
      <button className="hidden md:block border border-white/30 hover:bg-[#145E76] text-white px-6 py-3 rounded-[25px] transition duration-300">
        Contact
      </button>


      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <HiX /> : <HiMenu />}
      </button>

      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-[#094556] z-50 rounded-xl px-6 py-6 flex flex-col gap-4 md:hidden shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => {
                setActive(item.name);
                setMenuOpen(false);
              }}
              className={`transition duration-200 text-base ${
                active === item.name
                  ? "text-white font-semibold border-b border-[#FFA63A] pb-1 w-fit"
                  : "text-[#A1B5BB] hover:text-white"
              }`}
            >
              {item.name}
            </a>
          ))}
          <button className="border border-white/30 hover:bg-[#145E76] text-white px-6 py-3 rounded-[25px] transition duration-300 mt-2">
            Contact
          </button>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
