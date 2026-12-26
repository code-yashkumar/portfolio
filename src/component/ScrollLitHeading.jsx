import { motion, useScroll, useTransform } from "framer-motion";

const text =
  "I build responsive web applications and design interfaces that prioritize clarity, performance, and real-world impact.";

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
