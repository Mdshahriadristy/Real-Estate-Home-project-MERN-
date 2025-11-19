import About from '../../Components/AboutComponent/About'
import Projects from '../../Projects/Projects'
import Testimonial from '../../Testmonial/Testmonial'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'
import Navbar from '../Navber/Navbar'
import Hero from './Hero'

const Home = () => {
  return (
    <div>
      <Hero />
      <Navbar />
      <About />
      <Projects />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
