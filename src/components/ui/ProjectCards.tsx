import { Icon } from "../Visuals"
import type { Project } from "../../data/portfolio"

interface ProjectCardProps extends Project {
  index: number
}

export function ProjectCard({ language, title, mark, index }: ProjectCardProps) {
  const formattedIndex = String(index + 1).padStart(2, "0")

  return (
    <article className="project-card">
      <div className="project-number">{formattedIndex}</div>
      <div className="project-mark">{mark}</div>
      <div>
        <span>{language}</span>
        <h3>{title}</h3>
      </div>
      <Icon name="arrow" />
    </article>
  )
}