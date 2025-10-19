import { Twitter, Github, MessageCircle, Mail, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const footerLinks = {
    Product: ['Features', 'How It Works', 'Use Cases', 'Pricing', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Partners'],
    Resources: ['Documentation', 'API Reference', 'Tutorials', 'FAQ', 'Status'],
    Legal: ['Privacy', 'Terms', 'Security', 'Cookie Policy', 'Licenses']
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: MessageCircle, href: '#', label: 'Discord' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  return (
    <footer className="bg-gradient-to-b from-yellow-50 to-amber-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">B</span>
              </div>
              <div>
                <span className="text-2xl font-black gradient-text">BlinkBot</span>
                <div className="text-xs text-yellow-700 font-semibold">AI-Powered</div>
              </div>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              The AI-powered crypto bot that brings the power of Solana to X (Twitter). Manage your crypto without leaving your feed.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-black text-gray-800 mb-4 text-lg">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-yellow-600 transition-colors font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass-effect rounded-3xl p-8 mb-12">
          <div className="md:flex items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-black text-gray-800 mb-2">Stay Updated</h3>
              <p className="text-gray-600">Get the latest updates and features delivered to your inbox</p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-full glass-effect focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full md:w-64"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-yellow-200 pt-8">
          <div className="md:flex items-center justify-between">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              © 2025 BlinkBot. All rights reserved. Built with{' '}
              <Heart size={14} className="inline text-red-500 fill-red-500" /> on Solana.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-yellow-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-yellow-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-yellow-600 transition-colors">
                Cookie Settings
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
