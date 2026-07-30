
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Next Horizon Travels
            </h2>

            <p className="text-gray-400 leading-7">
              Explore the world's most breathtaking destinations with carefully
              crafted travel experiences. Your next unforgettable adventure
              begins here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="hover:text-blue-500 duration-300"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/packages"
                  className="hover:text-blue-500 duration-300"
                >
                  Packages
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-500 duration-300"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-500 duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Top Destinations
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-blue-500 duration-300 cursor-pointer">
                Japan
              </li>

              <li className="hover:text-blue-500 duration-300 cursor-pointer">
                Switzerland
              </li>

              <li className="hover:text-blue-500 duration-300 cursor-pointer">
                France
              </li>

              <li className="hover:text-blue-500 duration-300 cursor-pointer">
                Germany
              </li>

              <li className="hover:text-blue-500 duration-300 cursor-pointer">
                Finland
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>📍 New Delhi, India</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ support@nexthorizon.com</p>
            </div>

            <div className="flex gap-4 mt-6 text-xl">

              <a
                href="#"
                className="hover:text-blue-500 hover:scale-110 duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="hover:text-pink-500 hover:scale-110 duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="hover:text-white hover:scale-110 duration-300"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="hover:text-blue-400 hover:scale-110 duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="hover:text-red-500 hover:scale-110 duration-300"
              >
                <FaYoutube />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

          <p>
            © {new Date().getFullYear()} Next Horizon Travels. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">

            <Link
              to="/privacy"
              className="hover:text-blue-500 duration-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-blue-500 duration-300"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}