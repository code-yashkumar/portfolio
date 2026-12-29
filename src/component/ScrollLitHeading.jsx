import { motion, useScroll, useTransform } from "framer-motion";

const text =
  "I write code, design interfaces, and obsess over the details most people scroll past. My work ranges from IIIT Bhagalpur’s official Convocation portal to full-stack applications with real-time workflows. I lead Frontend & UI/UX at DevC and have shaped the visual identities of campus initiatives. I refuse to choose between being technical and being creative. To me, the best software isn’t just engineered well — it’s experienced well.";

export default function ScrollLitHeading({ sectionRef }) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.35, 1]);

  return (
    <motion.h1
      style={{ opacity }}
      className="max-w-5xl mx-auto text-center text-sm sm:text-base md:text-lg lg:text-[1.35rem] xl:text-[1.55rem] font-light italic leading-relaxed text-[#DDDAD4] py-4"
    >
      {text}
    </motion.h1>
  );
}
