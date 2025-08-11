import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaDumbbell, FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-gray-900 text-white py-16 border-t border-gray-800"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <FaDumbbell className="text-3xl text-amber-400" />
              <span className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                OLMOS
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Premium fitness experience in Uychi, Namangan. Transform your body and mind 
              in our state-of-the-art facility where legends are forged.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                <FaInstagram className="text-xl text-amber-400" />
              </a>
              <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                <FaFacebook className="text-xl text-amber-400" />
              </a>
              <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                <FaWhatsapp className="text-xl text-amber-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-amber-400 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" }
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-gray-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold text-amber-400 mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Personal Training",
                "Group Classes",
                "24/7 Gym Access",
                "Equipment Training",
                "Nutrition Guidance"
              ].map((service, index) => (
                <li key={index}>
                  <span className="text-gray-300 font-medium">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold text-amber-400 mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 font-medium">Uychi District</p>
                  <p className="text-gray-400">Namangan Region, Uzbekistan</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaPhone className="text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 font-medium">+998 XX XXX XX XX</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 font-medium">info@olmosgym.uz</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaClock className="text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 font-medium">24/7 Access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-center md:text-left">
              &copy; {new Date().getFullYear()} OLMOS Gym. All rights reserved. 
              Premium fitness experience in Uychi, Namangan.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                Membership Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
