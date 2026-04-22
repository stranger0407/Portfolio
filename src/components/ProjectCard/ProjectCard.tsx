import github from "../../assets/github.svg";
import externalLink from "../../assets/external-link-icon.svg";
import { ProjectCardStyled } from "./ProjectCardStyled";
import { motion } from "motion/react";
import type { ProjectCardProps } from "./ProjectCardInterface";

export default function ProjectCard({
  githubProp,
  live,
  title,
  desc,
  technology,
}: ProjectCardProps) {
  return (
    <ProjectCardStyled
      as={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="link">
        <motion.a
          href={githubProp}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub Link"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
        >
          <img src={github} alt="github" />
        </motion.a>
        {live && (
          <motion.a
            href={live}
            target="_blank"
            rel="noreferrer"
            aria-label="Live Link"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
          >
            <img src={externalLink} alt="live demo" />
          </motion.a>
        )}
      </div>
      <div className="description">
        <div className="title">{title}</div>
        <div className="description">{desc}</div>
      </div>
      <div className="footer">
        {technology.map((value: string, index: number) => {
          return (
            <motion.span
              key={`tech-${index}`}
              whileHover={{ y: -1 }}
              transition={{ duration: 0.2 }}
            >
              {value}
            </motion.span>
          );
        })}
      </div>
    </ProjectCardStyled>
  );
}
