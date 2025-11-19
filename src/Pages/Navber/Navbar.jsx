import React from 'react'

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 z-20">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-xl">⚡</span>
        </div>
        <h1 className="text-white text-2xl font-semibold">Estate</h1>
      </div>

      {/* Menu Items */}
      <ul className="hidden md:flex gap-10 text-white text-lg">
        <li className="hover:text-blue-400 cursor-pointer">Home</li>
        <li className="hover:text-blue-400 cursor-pointer">About</li>
        <li className="hover:text-blue-400 cursor-pointer">Projects</li>
        <li className="hover:text-blue-400 cursor-pointer">Testimonials</li>
      </ul>

      {/* Button */}
      <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200">
        Sign up
      </button>
    </nav>
  )
}

export default Navbar
