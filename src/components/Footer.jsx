import React from "react";
import { Facebook, Twitter, Instagram, Github, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#EFFAFC] text-gray-800 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 gap-8">
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">BookStore</h2>
          <p className="text-sm text-gray-600">
            Discover thousands of books across genres. From timeless classics to
            the latest bestsellers, we bring stories that inspire, educate, and
            entertain every reader.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-500">Home</a></li>
            <li><a href="#" className="hover:text-blue-500">Shop</a></li>
            <li><a href="#" className="hover:text-blue-500">Categories</a></li>
            <li><a href="#" className="hover:text-blue-500">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-500">Blog</a></li>
            <li><a href="#" className="hover:text-blue-500">Reading Guides</a></li>
            <li><a href="#" className="hover:text-blue-500">Gift Cards</a></li>
            <li><a href="#" className="hover:text-blue-500">Help Center</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Stay Connected</h3>
          <p className="text-sm text-gray-600 mb-3">
            Follow us for book recommendations, offers, and updates.
          </p>
          <div className="flex space-x-4">
            <a href="#"><Facebook className="w-5 h-5 hover:text-blue-600" /></a>
            <a href="#"><Twitter className="w-5 h-5 hover:text-blue-400" /></a>
            <a href="#"><Instagram className="w-5 h-5 hover:text-pink-500" /></a>
            <a href="https://github.com/sandeep-saw1"><Github className="w-5 h-5 hover:text-gray-900" /></a>
            <a href="mailto:support@bookstore.com"><Mail className="w-5 h-5 hover:text-red-500" /></a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-300 pt-5 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} BookStore. All rights reserved. 📚
      </div>
    </footer>
  );
};

export default Footer;
