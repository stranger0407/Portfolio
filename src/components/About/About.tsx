import { AboutStyled } from "./AboutStyled";
import rajaImg from "../../assets/raja.png";
import { useRef } from "react";
import Skills from "../Skills/Skills";
import PersonalInfo from "../PersonalInfo/PersonalInfo";
import {
  achievements,
  certifications,
  education,
  experience,
  toolingHighlights,
} from "../../constants/ResumeConstant";

export default function About() {
  const aboutInfoRef = useRef<HTMLDivElement>(null);

  return (
    <AboutStyled id="about">
      <div className="about-info" ref={aboutInfoRef}>
        <PersonalInfo />

        <div className="info-grid">
          <div className="info-card education">
            <h3>Education</h3>
            {education.map((item) => (
              <div className="info-block" key={`${item.school}-${item.degree}`}>
                <h4>{item.degree}</h4>
                <p className="meta">{item.school}</p>
                <p className="meta">{item.period}</p>
                {item.score ? <p className="meta">{item.score}</p> : null}
              </div>
            ))}
          </div>

          <div className="info-card experience">
            <h3>Professional Experience</h3>
            {experience.map((item) => (
              <div className="info-block" key={`${item.company}-${item.role}`}>
                <h4>{item.role}</h4>
                <p className="meta">{item.company} | {item.period}</p>
                {item.location ? <p className="meta">{item.location}</p> : null}
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="info-card certifications">
            <h3>Certifications</h3>
            <ul className="tag-list">
              {certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </div>

          <div className="info-card achievements">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>

          <div className="info-card tooling">
            <h3>Tooling & Practices</h3>
            <ul className="tag-list">
              {toolingHighlights.map((tooling) => (
                <li key={tooling}>{tooling}</li>
              ))}
            </ul>
          </div>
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
