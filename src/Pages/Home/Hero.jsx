import img1 from '../../assets/images/header_img.png'

const Hero = () => {
  return (
    <section
      className="w-full h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{
        backgroundImage: `url(${img1})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h1 className="text-white text-5xl md:text-6xl font-bold leading-tight">
          Explore homes that <br /> fit your dreams
        </h1>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="px-8 py-3 border-2 border-white text-white rounded-lg text-lg hover:bg-white hover:text-black transition">
            Projects
          </button>

          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
