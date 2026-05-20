import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Calva-Tech Innovations
          </h2>

          <p className="text-gray-400 leading-7">
            Building smart digital solutions for businesses,
            churches, and organizations through innovative
            web design and branding services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <a href="/" className="hover:text-white">
                Home
              </a>
            </li>

            <li>
              <a href="/about" className="hover:text-white">
                About
              </a>
            </li>

            <li>
              <a href="/services" className="hover:text-white">
                Services
              </a>
            </li>

            <li>
              <a href="/portfolio" className="hover:text-white">
                Portfolio
              </a>
            </li>

            <li>
              <a href="/contact" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact Us
          </h3>

          <p className="text-gray-400 mb-3">
            Lagos, Nigeria
          </p>

          <p className="text-gray-400 mb-3">
            info@calvatech.com
          </p>

          <p className="text-gray-400 mb-5">
            +234 000 000 0000
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-xl">
            <a
              href="#"
              className="hover:text-blue-500 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="hover:text-pink-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="hover:text-green-500 transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
        © {new Date().getFullYear()} Calva-Tech Innovations.
        All rights reserved.
      </div>
    </footer>
  );
}