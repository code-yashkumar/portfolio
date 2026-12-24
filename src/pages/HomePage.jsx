import NoiseBackground from '../component/NoiseBackground'

const HomePage = () => {
  return (
    <div className="m-3 min-h-screen bg-black text-white">
      <NoiseBackground />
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
  )
}

export default HomePage
