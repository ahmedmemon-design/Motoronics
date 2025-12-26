import React from 'react';
import { motion } from 'framer-motion';
import { Car, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Buy Cars': ['Used Cars', 'New Cars', 'Certified Cars', 'Car Prices'],
    'Sell Cars': ['Sell Your Car', 'Car Valuation', 'Sell My Car FAQ', 'Dealer Sign Up'],
    'Resources': ['Car Reviews', 'Car News', 'Car Comparisons', 'Financing'],
    'Company': ['About Us', 'Contact Us', 'Careers', 'Blog'],
  };

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <Car className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">Motoronics</span>
            </motion.div>
            <p className="text-gray-400 mb-6">
              Your trusted platform for buying and selling cars. Find the perfect vehicle or get the best value for your car.
            </p>
            
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#60a5fa' }}
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-blue-400" />
              <span className="text-gray-400">support@motoronics.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-400" />
              <span className="text-gray-400">1-800-MOTORONICS</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-400" />
              <span className="text-gray-400">123 Car Street, Auto City</span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-8">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} Motoronics. All rights reserved.
            </p>
            
            <div className="flex space-x-6">
              <motion.a
                href="#"
                whileHover={{ color: '#60a5fa' }}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#60a5fa' }}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#60a5fa' }}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Cookie Policy
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;