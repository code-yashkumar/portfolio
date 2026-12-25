const stats = [
  { value: "03", title: "Internships Completed", desc: "Hands-on experience with real-world development workflows and production codebases." },
  { value: "05+", title: "Projects Built", desc: "Full-stack projects designed and developed from concept to deployment." },
  { value: "04", title: "Projects Deployed & Adopted", desc: "Delivered projects actively supporting official college infrastructure." },
];

const Stats = () => {
  return (
    <section className="w-full bg-black/30 pb-10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {stats.map((item) => (
          <div key={item.title} className="text-left">
            <div className="text-5xl font-light text-neutral-300">{item.value}</div>
            <h4 className="mt-2 mb-2 text-base font-medium text-white">{item.title}</h4>
            <p className="text-sm leading-relaxed text-neutral-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
