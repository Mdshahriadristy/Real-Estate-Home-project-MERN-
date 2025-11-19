import React, { useState } from 'react'
import p1 from '../assets/images/project_img_1-3elwKRsQ.jpg'
import p2 from '../assets/images/project_img_2-DnQUAazb.jpg'
import p3 from '../assets/images/project_img_3-3sNYAKXT.jpg'
import p4 from '../assets/images/project_img_4-C5CE8mdZ.jpg'
import p5 from '../assets/images/project_img_5-DXUdfqvc.jpg'
import p6 from '../assets/images/project_img_6-PJDGxfJF.jpg'

const projects = [
  {
    img: p1,
    name: 'Skyline Haven',
    price: '$2,50,000',
    location: 'California',
  },
  {
    img: p2,
    name: 'Vista Verde',
    price: '$2,50,000',
    location: 'San Francisco',
  },
  { img: p3, name: 'Serenity Suites', price: '$2,50,000', location: 'Chicago' },
  {
    img: p4,
    name: 'Central Square',
    price: '$2,50,000',
    location: 'Los Angeles',
  },
  {
    img: p5,
    name: 'Central Square',
    price: '$2,50,000',
    location: 'Los Angeles',
  },
  {
    img: p6,
    name: 'Central Square',
    price: '$2,50,000',
    location: 'Los Angeles',
  },
]

const Projects = () => {
  const [index, setIndex] = useState(0)

  return (
    <section id="projects" className="w-full py-20 px-6 md:px-16 lg:px-28">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">
          Projects{' '}
          <span className="font-light underline underline-offset-4">
            Completed
          </span>
        </h2>
        <p className="mt-3 text-gray-600 text-lg">
          Crafting Spaces, Building Legacies—Explore <br /> Our Portfolio
        </p>
      </div>

      {/* Slider Controls */}
      <div className="flex justify-end mb-4 gap-3 pr-12">
        <button
          onClick={() => index > 0 && setIndex(index - 1)}
          className="w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-200"
        >
          ◀
        </button>
        <button
          onClick={() => index < projects.length - 1 && setIndex(index + 1)}
          className="w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-200"
        >
          ▶
        </button>
      </div>

      {/* Cards */}
      <div className="overflow-hidden">
        <div
          className="flex transition-all duration-500 gap-10"
          style={{ transform: `translateX(-${index * 320}px)` }}
        >
          {projects.map((p, i) => (
            <div
              key={i}
              className="min-w-[300px] rounded-lg shadow-sm pb-4 bg-white"
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-72 object-cover rounded-lg"
              />
              <div className="p-4 -mt-6 bg-white mx-4 shadow-md rounded-md">
                <h3 className="font-semibold text-lg mt-2">{p.name}</h3>
                <p className="text-gray-600 text-sm">
                  {p.price} | {p.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
