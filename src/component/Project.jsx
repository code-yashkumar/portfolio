const projects = [
  {
    id: "01",
    title: "Enyugma Website",
    subtitle: "Official techno-cultural fest website of IIIT Bhagalpur.",
    description:
      "Designed and developed the official website for IIIT Bhagalpur’s annual techno-cultural fest using ReactJS and TailwindCSS, delivering a responsive interface and scalable backend services to support high traffic during the event.",
    tech: ["ReactJS", "TailwindCSS", "Node.js", "Express"],
    image: "/enyugma.jpg",
    live: "https://enyugma.iiitbh.ac.in",
  },
];

const Project = () => {
  return (
    <section className="bg-black text-white px-4 sm:px-8 lg:px-20 pt-20 sm:pt-24 lg:pt-28">
      <div className="text-center mb-14 sm:mb-20">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl italic font-light mb-4 glow-text">
          Projects
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
          A curated selection of projects showcasing my approach to problem-solving, design, and development.
        </p>
      </div>

      {projects.map((project) => (
        <div key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-14 items-start border-b border-neutral-800/80 last:border-b-0">
          <div>
            <span className="text-gray-500 block mb-3 text-sm font-mono">{project.id}</span>
            <h2 className="text-2xl sm:text-3xl font-medium mb-2">{project.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{project.subtitle}</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>
            <ul className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, i) => (
                <li key={i} className="px-3 py-1 border border-neutral-800 rounded-full text-xs text-gray-300">
                  {tech}
                </li>
              ))}
            </ul>
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:underline">
              View Live →
            </a>
          </div>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="rounded-xl overflow-hidden shadow-lg block">
            <img src={project.image} alt={project.title} className="w-full object-cover aspect-[16/10] bg-neutral-900" />
          </a>
        </div>
      ))}
    </section>
  );
};

export default Project;
