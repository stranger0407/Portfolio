import github from "../../assets/github.svg";
import externalLink from "../../assets/external-link-icon.svg";
import { ProjectCardStyled } from "./ProjectCardStyled";
import type { ProjectCardProps } from "./ProjectCardInterface";

export default function ProjectCard({
  githubProp,
  live,
  title,
  desc,
  technology,
}: ProjectCardProps) {
  const hasLinks = Boolean(githubProp || live);

  return (
    <ProjectCardStyled>
      {hasLinks ? (
        <div className="link">
          {githubProp ? (
            <a
              href={githubProp}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Link"
            >
              <img src={github} alt="github" />
            </a>
          ) : null}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              aria-label="Live Link"
            >
              <img src={externalLink} alt="live demo" />
            </a>
          )}
        </div>
      ) : null}
      <div className="description">
        <div className="title">{title}</div>
        <div className="description">{desc}</div>
      </div>
      <div className="footer">
        {technology.map((value: string, index: number) => {
          return (
            <span key={`tech-${index}`}>
              {value}
            </span>
          );
        })}
      </div>
    </ProjectCardStyled>
  );
}
