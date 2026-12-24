import Hero from '../component/Hero'
import NoiseBackground from '../component/NoiseBackground'

const HomePage = () => {
  return (
    <div className="m-3 min-h-screen bg-black text-white">
      <NoiseBackground />

      <div className="relative h-[93vh]">
        <div className="sticky top-0 z-20">
          <Hero />
        </div>
      </div>

      <div className="relative z-10">
        <section id="about" className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">About section placeholder</p>
        </section>
        <section id="projects" className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">Projects section placeholder</p>
        </section>
        <section id="contact" className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">Contact section placeholder</p>
        </section>
      </div>
    </div>
  )
}

export default HomePage
