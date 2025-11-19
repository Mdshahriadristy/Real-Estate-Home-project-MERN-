import React from 'react'

const Contact = () => {
  return (
    <section className="w-full py-20 px-6 md:px-16 lg:px-28">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">
          Contact{' '}
          <span className="font-light underline underline-offset-4">
            With Us
          </span>
        </h2>

        <p className="mt-3 text-gray-600 text-lg">
          Ready to Make a Move? Let’s Build Your <br /> Future Together
        </p>
      </div>

      {/* Form */}
      <form className="max-w-4xl mx-auto space-y-6">
        {/* Name + Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Your Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block mb-1 font-medium">Message</label>
          <textarea
            rows="6"
            placeholder="Message"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <div className="text-center pt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-10 py-3 rounded-md text-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </div>
      </form>
    </section>
  )
}

export default Contact
