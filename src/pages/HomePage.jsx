import Hero from '../component/Hero'
import NoiseBackground from '../component/NoiseBackground'
import GotBackground from '../component/GotBackground'
import Skills from '../component/Skills'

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
        <section id="about" className="relative min-h-screen">
          <GotBackground>
            <p className="max-w-5xl mx-auto text-center text-sm sm:text-base md:text-lg lg:text-[1.35rem] xl:text-[1.55rem] font-light italic leading-relaxed text-[#DDDAD4] py-4">
              I build responsive web applications and design interfaces that prioritize clarity, performance, and real-world impact.
            </p>
          </GotBackground>
        </section>
        <Skills />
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
