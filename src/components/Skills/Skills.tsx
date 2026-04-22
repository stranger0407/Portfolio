import { motion } from "motion/react";
import { skillsIcons } from "../../constants/AboutConstant";
import styled from "styled-components";

const SkillItem = styled(motion.div)`
  position: relative;
  
  &::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: -35px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.4rem 0.8rem;
    background: #0f172a;
    color: var(--text-primary);
    font-size: 0.75rem;
    font-weight: 500;
    border-radius: 6px;
    white-space: nowrap;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 10;
    box-shadow: var(--shadow-md);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }
  
  &::before {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-bottom-color: #0f172a;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }
  
  &:hover::after,
  &:hover::before {
    opacity: 1;
    visibility: visible;
  }
`;

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.35,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="hard-skills"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {skillsIcons.map((skill, index) => (
        <SkillItem 
          className="ability" 
          key={index}
          variants={itemVariants}
          data-tooltip={skill.alt}
          whileHover={{ 
            y: -2,
            scale: 1.04,
            transition: { duration: 0.2 }
          }}
        >
          <img
            src={skill.src}
            alt={skill.alt}
          />
        </SkillItem>
      ))}
    </motion.div>
  );
}
