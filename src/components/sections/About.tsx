import { Icon } from "../Visuals"
import {
  EDUCATION,
  EXPERIENCE,
  HOBBIES,
  PROFILE,
  PROJECTS,
  SKILLS,
  SOFT_SKILLS,
  TOOLS,
} from "../../data/portfolio"
import { InfoBlock } from "../ui/InfoBlock"
import { ProjectCard } from "../ui/ProjectCards"
import { SectionHeading } from "../ui/SectionHeading"
import { SkillBar } from "../ui/SkillBar"
import { TimelineItem } from "../ui/TimeLineItem"

export function About() {
  return (
    <section id="about" className="about section-shell">
      <SectionHeading eyebrow="More about me" className="section-heading">
        Learning, building,
        <br />
        and <strong>growing.</strong>
      </SectionHeading>

      <div className="about-grid">
        <div className="about-left">
          <div className="info-block">
            <div className="block-title">
              <Icon name="code" />
              <h3>Skills</h3>
            </div>
            <div className="skill-list">
              {SKILLS.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>
          <InfoBlock icon="tool" title="Tools" items={TOOLS} variant="tags" />
          <InfoBlock icon="briefcase" title="Soft Skills" items={SOFT_SKILLS} />
        </div>

        <div className="about-right">
          <div className="detail-block">
            <div className="block-title">
              <Icon name="education" />
              <h3>Education</h3>
            </div>
            <div className="timeline">
              {EDUCATION.map((item) => (
                <TimelineItem key={item.title} {...item} />
              ))}
            </div>
          </div>

          <div className="detail-block">
            <div className="block-title">
              <Icon name="briefcase" />
              <h3>Work Experience</h3>
            </div>
            <div className="timeline">
              {EXPERIENCE.map((item) => (
                <TimelineItem key={item.title} {...item} />
              ))}
            </div>
          </div>

          <InfoBlock icon="hobby" title="Hobbies" items={HOBBIES} />
        </div>
      </div>

      <div className="objective-section">
        <blockquote>
          <span>“</span>
          <p>{PROFILE.objective}</p>
          <footer>My objective</footer>
        </blockquote>
      </div>

      <div className="projects">
        <div className="projects-heading">
          <SectionHeading eyebrow="Selected work">Projects</SectionHeading>
          <p>Small builds. Big lessons.</p>
        </div>
        <div className="project-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} index={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}