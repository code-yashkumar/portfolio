import { memo, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const text =
  "I write code, design interfaces, and obsess over the details most people scroll past. My work ranges from IIIT Bhagalpur’s official Convocation portal to full-stack applications with real-time workflows. I lead Frontend & UI/UX at DevC and have shaped the visual identities of campus initiatives. I refuse to choose between being technical and being creative. To me, the best software isn’t just engineered well — it’s experienced well.";

// Pre-compute the character layout once (module-level, zero cost on re-render)
const totalLen = text.length;
const words = text.split(" ");

function buildCharData() {
  const chars = [];
  let globalIndex = 0;

  words.forEach((word, wordIndex) => {
    const wordChars = word.split("").map((char) => ({
      char,
      globalIndex: globalIndex++,
      wordIndex,
    }));
    chars.push({ wordIndex, wordChars, isLast: wordIndex === words.length - 1 });
    // Account for the space between words
    if (wordIndex < words.length - 1) globalIndex++;
  });

  return chars;
}

const charData = buildCharData();

// Each character gets its own component so useTransform is called
// at the top level of a component (not inside a .map callback)
const CharSpan = memo(({ globalIndex, char, scrollYProgress }) => {
  const color = useTransform(
    scrollYProgress,
    [globalIndex / totalLen, (globalIndex + 1) / totalLen],
    ["#484745", "#DDDAD4"]
  );

  return <motion.span style={{ color }}>{char}</motion.span>;
});

CharSpan.displayName = "CharSpan";

export default function ScrollLitHeading({ sectionRef }) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <motion.h1
      className="
        max-w-5xl
        mx-auto
        text-center
        text-sm
        sm:text-base
        md:text-lg
        lg:text-[1.35rem]
        xl:text-[1.55rem]
        font-light
        italic
        tracking-normal
        leading-relaxed
        md:leading-relaxed
        flex
        flex-wrap
        justify-center
        py-2
        sm:py-4
      "
    >
      {charData.map((wordGroup) => (
        <span
          key={wordGroup.wordIndex}
          className="whitespace-nowrap inline-flex"
        >
          {wordGroup.wordChars.map((c) => (
            <CharSpan
              key={c.globalIndex}
              globalIndex={c.globalIndex}
              char={c.char}
              scrollYProgress={scrollYProgress}
            />
          ))}

          {/* Space after each word except last */}
          {!wordGroup.isLast && <span>&nbsp;</span>}
        </span>
      ))}
    </motion.h1>
  );
}
