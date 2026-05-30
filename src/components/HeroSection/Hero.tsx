import { motion } from "motion/react"
import Hello from "../../assets/Hello.gif";
import { HeroStyled } from "./HeroStyled";
import SocialMedia from "../SocialMedia/SocialMedia";
import { useState, useEffect } from "react";
import { heroHighlights, heroRoles, profile } from "../../constants/ResumeConstant";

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
  const typedText = useTypewriter(heroRoles, 80, 40, 2000);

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

  const codeLines = [
    { indent: 0, text: "const engineer = {", color: "#c792ea" },
    { indent: 1, text: `name: "${profile.name}",`, color: "#c3e88d" },
    { indent: 1, text: 'role: "Java Software Engineer",', color: "#c3e88d" },
    { indent: 1, text: 'focus: ["Backend Systems", "REST APIs"],', color: "#89ddff" },
    { indent: 1, text: 'cloud: ["AWS", "Azure"],', color: "#89ddff" },
    { indent: 1, text: 'currently: "Cognizant",', color: "#f78c6c" },
    { indent: 1, text: 'impact: "Reliable, scalable delivery",', color: "#ffcb6b" },
    { indent: 0, text: '};', color: '#c792ea' },
  ];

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
          {profile.name}
        </motion.h1>
        
        <motion.h3 variants={itemVariants} className="typewriter">
          {typedText}<span className="cursor">|</span>
        </motion.h3>

        <motion.p variants={itemVariants} className="small-resume">
          Building enterprise-grade backend systems and polished web experiences
        </motion.p>

        <motion.div variants={itemVariants} className="hero-highlights">
          {heroHighlights.map((highlight) => (
            <div key={highlight.label} className="highlight-pill">
              <span className="highlight-value">{highlight.value}</span>
              <span className="highlight-label">{highlight.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="hero-cta">
          <a href="#contact">
            <motion.button
              className="cta-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              Let's Connect
            </motion.button>
          </a>
          <a href="/Raja_G_Jha_Resume.pdf" download="Raja_G_Jha_Resume.pdf">
            <motion.button
              className="cta-secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Resume
            </motion.button>
          </a>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <SocialMedia/>
        </motion.div>
      </motion.div>

      <div className="hero-visual">
        <motion.div
          className="code-window"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.55,
            delay: 0.3,
            ease: "easeOut"
          }}
        >
          <div className="window-header">
            <div className="window-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="window-title">developer.ts</span>
            <span className="window-spacer"></span>
          </div>
          <div className="window-body">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                className="code-line"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.3 }}
              >
                <span className="line-number">{i + 1}</span>
                <span style={{ paddingLeft: `${line.indent * 1.5}rem`, color: line.color }}>
                  {line.text}
                </span>
              </motion.div>
            ))}
            <motion.div
              className="code-line cursor-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <span className="line-number">{codeLines.length + 1}</span>
              <span className="terminal-cursor">▊</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative floating elements */}
        <div className="hero-decoration">
          <span className="deco-bracket">&lt;/&gt;</span>
          <span className="deco-curly">&#123;&#125;</span>
          <span className="deco-hash">#</span>
        </div>
      </div>
    </HeroStyled>
  );
}
