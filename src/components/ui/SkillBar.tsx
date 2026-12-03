import type { Skill } from "../../data/portfolio"

export function SkillBar({ name, level }: Skill) {
  return (
    <div className="skill-row">
      <div>
        <span>{name}</span>
        <small>{level}%</small>
      </div>
      <div className="skill-track">
        <i style={{ width: `${level}%` }} />
      </div>
    </div>
  )
}