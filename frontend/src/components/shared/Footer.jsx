import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              Job<span className="text-[#F83002]">Hunt</span>
            </h2>
            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
              Find your dream job with ease. We connect talented people with top
              companies worldwide. Start your career journey today.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-[#6A38C2] cursor-pointer">About Us</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Careers</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Blog</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Press</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-[#6A38C2] cursor-pointer">Help Center</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Contact Us</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Terms of Service</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe to get latest job updates and career tips.
            </p>
            <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 w-full outline-none text-sm"
              />
              <button className="bg-[#6A38C2] text-white px-5 py-2 text-sm hover:bg-[#5b30a6] transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 JobHunt. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-5">
            <a href="#" className="text-gray-500 hover:text-[#1877F2]">
              <i className="fab fa-facebook text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-[#1DA1F2]">
              <i className="fab fa-twitter text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-[#0A66C2]">
              <i className="fab fa-linkedin text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-[#E4405F]">
              <i className="fab fa-instagram text-lg"></i>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;