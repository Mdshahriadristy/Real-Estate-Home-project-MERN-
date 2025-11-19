import React from 'react'
import img2 from '../../assets/images/brand_img-DEuaOSfY.png'

const About = () => {
  return (
    <section id="about" className="w-full py-20 px-6 md:px-16 lg:px-28">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">
          About{' '}
          <span className="font-light underline underline-offset-4">
            Our Brand
          </span>
        </h2>
        <p className="mt-3 text-gray-600 text-lg">
          Passionate About Properties, Dedicated to <br /> Your Vision
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={img2}
            alt="About"
            className="w-[450px] h-[520px] object-cover rounded-tl-[250px]"
          />
        </div>

        {/* Right Content */}
        <div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-3xl font-bold">10+</h3>
              <p className="text-gray-600">Years of Excellence</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">12+</h3>
              <p className="text-gray-600">Projects Completed</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">20+</h3>
              <p className="text-gray-600">Mn. Sq. Ft. Delivered</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">25+</h3>
              <p className="text-gray-600">Ongoing Projects</p>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-8">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s...
          </p>

          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
            Learn more
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
