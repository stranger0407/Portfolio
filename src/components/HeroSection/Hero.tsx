import { motion } from "motion/react"
import Illustration from "../../assets/illustration.svg";
import Hello from "../../assets/Hello.gif";
import { HeroStyled } from "./HeroStyled";
import SocialMedia from "../SocialMedia/SocialMedia";
import { useState, useEffect } from "react";

// Typewriter hook for animated text
function useTypewriter(texts: string[], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
}

export default function Hero() {
  const roles = [
    "Full Stack Software Engineer",
    "React.js Developer",
    "Spring Boot Developer",
    "Problem Solver"
  ];
  
  const typedText = useTypewriter(roles, 80, 40, 2000);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: "easeOut"
      }
    }
  };

  return (
    <HeroStyled id="home">
      <motion.div 
        className="hero-info"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={itemVariants} className="greeting">
          Hello <img src={Hello} alt="Hello" width="20px" />, I'm
        </motion.p>

        <motion.h1 variants={itemVariants}>
          Raja Jha
        </motion.h1>
        
        <motion.h3 variants={itemVariants} className="typewriter">
          {typedText}<span className="cursor">|</span>
        </motion.h3>

        <motion.p variants={itemVariants} className="small-resume">
          Transforming Ideas into Elegant and Scalable Solutions
        </motion.p>

        <motion.div variants={itemVariants} className="contact-info">
          <a href="#contact">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Let's Connect
            </motion.button>
          </a>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <SocialMedia/>
        </motion.div>
      </motion.div>

      <div className="hero-img">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.55,
            delay: 0.2,
            ease: "easeOut"
          }}
        >
          <motion.img 
            src={Illustration} 
            alt="illustration"
            animate={{ 
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>
    </HeroStyled>
  );
}
