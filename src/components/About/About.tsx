import { AboutStyled } from "./AboutStyled";
import rajaImg from "../../assets/raja.png";
import { useRef } from "react";
import Skills from "../Skills/Skills";
import PersonalInfo from "../PersonalInfo/PersonalInfo";

export default function About() {
  const aboutInfoRef = useRef<HTMLDivElement>(null);

  return (
    <AboutStyled id="about">
      <div className="about-info" ref={aboutInfoRef}>
        <PersonalInfo aboutInfoRef={aboutInfoRef} />
        
        <div className="education">
          <h3>Education</h3>
          <h5>Bachelor of Engineering (B.E.) in Computer Engineering</h5>
          <p>L.D. College of Engineering</p>
          <p>CGPA: 8.6/10.0</p>
        </div>
        
        <div className="experience">
          <h3>Professional Experience</h3>
          <h4>Programmer Analyst Trainee</h4>
          <p>Cognizant Technology Solutions | Jun 2025 - Present</p>
          <p>📍 Pune, India</p>
          <p>• Building enterprise-grade web applications using React, Angular and Spring Boot</p>
          <p>• Working on microservices architecture with Docker and cloud deployment</p>
          <br/>
          <h4>React.js Developer Intern</h4>
          <p>Simform Solutions | Jan 2025 - May 2025</p>
          <p>📍 Ahmedabad, India</p>
          <p>• Developed reusable component libraries with React, TypeScript and Storybook</p>
          <p>• Built full-stack e-commerce and real-time collaborative applications</p>
          <p>• Created custom React hooks, canvas-based tools, and Netflix-clone UI</p>
        </div>
      </div>

      <div className="about-img">
        <div className="img-wrapper">
          <img src={rajaImg} alt="Raja Jha - Software Engineer" loading="lazy" />
        </div>
        
        <h3>Technical Skills</h3>
        <Skills />
      </div>
    </AboutStyled>
  );
}
