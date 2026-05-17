import logo from "../assets/Group 44.svg";

const Navbar = () => {
  return (
   <nav className="max-w-[1170px] mx-auto flex items-center justify-between py-4 px-4 xl:px-0">
      <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition duration-300">
        <img src={logo} alt="Logo" />
      </div>

      <ul className="flex gap-8">
        {["Home", "About", "Service", "Portfolio", "Blog"].map((item) => (
          <li key={item}>
            <a href="#" className="text-[#A1B5BB] hover:text-white transition duration-200">
              {item}
            </a>
          </li>
        ))}
      </ul>

      <button className="border border-white/30 hover:bg-[#145E76] text-white font-bold px-6 py-3 rounded-[25px] transition duration-300">
        Contact
      </button>
    </nav>
  );
};

export default Navbar;
