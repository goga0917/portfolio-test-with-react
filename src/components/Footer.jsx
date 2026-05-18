import logo from "../assets/Group 45.svg";
import { FaFacebook, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { HiArrowRight } from "react-icons/hi";

const Footer = () => {
  return (
    <footer id="contact" className="bg-white py-16 border-t border-gray-100">
     <div className="max-w-[1170px] mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 px-4 xl:px-0">
        <div>
          <a href="#" className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Logo" className="w-[77px] cursor-pointer" />
          </a>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus mattis nunc aliquam tincidunt est non.</p>

          <div className="flex gap-4">
            <a href="#" className="">
              <FaFacebook size={20} color="#094556" />
            </a>
            <a href="#" className="">
              <FaLinkedin size={20} color="#094556" />
            </a>
            <a href="#" className="">
              <FaInstagram size={20} color="#094556" />
            </a>
            <a href="#" className="">
              <FaTwitter size={20} color="#094556" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[#094556] font-semibold mb-5">Pages</h4>
          <ul className="flex flex-col gap-3 text-gray-500 text-sm">
            {["Home", "About", "Service", "Portfolio", "Blog"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#094556] transition">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[#094556] font-semibold mb-5">Services</h4>
          <ul className="flex flex-col gap-3 text-gray-500 text-sm">
            {["Web Design", "App Design", "Dashboard", "Illustration", "Development"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#094556] transition">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[#094556] font-semibold mb-5">Contact</h4>
          <ul className="flex flex-col gap-3 text-gray-500 text-sm">
            <li>+00 88 999 888 22</li>
            <li>example@gmail.com</li>
            <li>www.portfolio.com</li>
            <li>44, Housing State, 3200</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
