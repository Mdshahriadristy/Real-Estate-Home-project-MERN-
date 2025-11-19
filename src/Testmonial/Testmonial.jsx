import React from 'react'

// Image imports (adjust the paths based on your folder structure)
import user1 from '../assets/images/profile_img_1-zaNAVS_M.png'
import user2 from '../assets/images/profile_img_2-dUNED7vt.png'
import user3 from '../assets/images/profile_img_3-JahKdPEp.png'

const testimonials = [
  {
    img: user1,
    name: 'Donald Jackman',
    role: 'Marketing Manager',
    rating: 5,
    text: 'From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched.',
  },
  {
    img: user2,
    name: 'Richard Nelson',
    role: 'UI/UX Designer',
    rating: 5,
    text: 'From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched.',
  },
  {
    img: user3,
    name: 'James Washington',
    role: 'Co-Founder',
    rating: 5,
    text: 'From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched.',
  },
]

const Testimonial = () => {
  return (
    <div className="text-center py-16 px-4">
      {/* Title */}
      <h2 className="text-4xl font-bold">
        Customer <span className="font-normal text-gray-600">Testimonials</span>
      </h2>
      <p className="text-gray-600 mt-2 text-lg">
        Real Stories from Those Who Found Home with Us
      </p>

      {/* Cards */}
      <div className="mt-12 flex flex-wrap justify-center gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="w-80 bg-white shadow-lg rounded-xl p-8 hover:-translate-y-2 transition-all duration-300"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
            />

            <h3 className="text-xl font-semibold">{t.name}</h3>
            <p className="text-gray-500">{t.role}</p>

            {/* Stars */}
            <div className="text-red-500 text-xl my-3">
              {'★'.repeat(t.rating)}
            </div>

            <p className="text-gray-600 leading-relaxed text-sm">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonial
