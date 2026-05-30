import { motion, useInView } from "motion/react";
import type { RefObject } from "react";
import { useRef } from "react";

interface PersonalInfoProps {
  aboutInfoRef: RefObject<HTMLDivElement | null>;
}

export default function PersonalInfo({ aboutInfoRef }: PersonalInfoProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <p className="section-title">About Me</p>
      <p>
        Hey there! I'm Raja — a Full Stack Software Engineer at Cognizant
        Technology Solutions with expertise in building production-grade web
        applications using React, Angular, Spring Boot, and modern cloud
        technologies.
      </p>
      <p>
        I specialize in crafting responsive, performant frontends and scalable
        backend systems. From microservices architecture to real-time
        collaborative tools, I enjoy solving complex engineering challenges with
        clean, maintainable code.
      </p>
      <p>
        Beyond development, I'm passionate about system design, CI/CD
        automation, and have hands-on experience with Docker, AWS, Kubernetes,
        and DevOps practices. I also love diving into algorithm optimization and
        competitive programming on LeetCode.
      </p>
    </motion.div>
  );
}
