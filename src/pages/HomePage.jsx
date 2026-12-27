import { useRef } from 'react'
import Hero from '../component/Hero'
import NoiseBackground from '../component/NoiseBackground'
import GotBackground from '../component/GotBackground'
import ScrollLitHeading from '../component/ScrollLitHeading'
import Skills from '../component/Skills'
import Project from '../component/Project'
import OurServices from '../component/Ourservices'
import StickyCards from '../component/StickyCards'
// Template only — uncomment this import and the #testimonials section below when adding real internships.
// import Internships from '../component/Internships'
import ProcessTimeline from '../component/ProcessTimeline'

const HomePage = () => {
  const sectionRef = useRef(null)

  return (
    <div className="m-3 min-h-screen bg-black text-white">
      <NoiseBackground />

      <div className="relative h-[93vh]">
        <div className="sticky top-0 z-20">
          <Hero />
        </div>
      </div>

      <div className="relative z-10">
        <section id="about" ref={sectionRef} className="relative h-[400vh]">
          <div className="sticky top-0 h-screen">
            <GotBackground>
              <ScrollLitHeading sectionRef={sectionRef} />
            </GotBackground>
          </div>
        </section>
        <Skills />
        <section id="">
          <div className="hidden lg:block">
            <StickyCards />
          </div>
          <div className="lg:hidden">
            <OurServices />
          </div>
        </section>
        <section id="projects">
          <Project />
        </section>
        {/* Internships template (commented out until you add your own internships).
            When ready: update `internships` array in src/component/Internships.jsx, then uncomment these lines. */}
        {/* <section id="testimonials">
          <Internships />
        </section> */}
        <ProcessTimeline />
        <section id="contact" className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">Contact section placeholder</p>
        </section>
      </div>
    </div>
  )
}

export default HomePage
