import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#0E1525] text-gray-300 py-16 px-6 md:px-16 lg:px-28">
      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* ---------- LOGO & TEXT ---------- */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
              ⚡
            </div>
            <h2 className="text-2xl font-semibold text-white">Estate</h2>
          </div>

          <p className="text-gray-400 leading-relaxed w-4/5">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>

        {/* ---------- COMPANY LINKS ---------- */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About us</li>
            <li className="hover:text-white cursor-pointer">Contact us</li>
            <li className="hover:text-white cursor-pointer">Privacy policy</li>
          </ul>
        </div>

        {/* ---------- NEWSLETTER BOX ---------- */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Subscribe to our newsletter
          </h3>

          <p className="text-gray-400 mb-4 leading-relaxed">
            The latest news, articles, and resources, sent <br />
            to your inbox weekly.
          </p>

          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-[#1A2333] text-gray-300 px-4 py-3 rounded-md w-full outline-none border border-gray-700 focus:border-blue-500"
            />

            <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-md text-white">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* LINE DIVIDER */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">
        Copyright 2024 © GreatStack. All Right Reserved.
      </div>
    </footer>
  )
}

export default Footer
