import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { aboutParagraphs, summaryTags } from "../../constants/ResumeConstant";

export default function PersonalInfo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <p className="section-title">Professional Summary</p>
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <div className="summary-tags">
        {summaryTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}
