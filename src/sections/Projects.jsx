import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { featuredProjects, otherProjects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          id="projects-heading"
          eyebrow="04 / Projects"
          title="Selected work"
          description="A mix of independently built applications and collaborative projects."
        />

        <div className="projects-featured reveal">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} featured />
          ))}
        </div>

        <div className="projects-other-heading reveal">
          <p className="eyebrow">More projects</p>
        </div>

        <div className="project-grid reveal">
          {otherProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
