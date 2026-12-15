import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import ProjectVideo from '../components/ProjectVideo'
import projects, { getMainProject } from '../data/projects'
import type { Project } from '../data/projects'
import './Projects.css'

interface ProjectProps {
  project: Project
}

interface ProjectMediaProps extends ProjectProps {
  className: string
}

function ProjectMedia({ project, className }: ProjectMediaProps) {
  if (project.video) {
    return (
      <ProjectVideo
        video={project.video}
        title={project.title}
        className={className}
      />
    )
  }

  return (
    <div className={className}>
      {project.image ? (
        <img src={project.image.src} alt={project.image.alt} loading="lazy" />
      ) : (
        <span>Imagem do projeto</span>
      )}
    </div>
  )
}

function ProjectHighlights({ highlights }: Pick<Project, 'highlights'>) {
  if (!highlights?.length) {
    return null
  }

  return (
    <ul className="project-highlights">
      {highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  )
}

function ProjectTechnologies({
  technologies,
}: Pick<Project, 'technologies'>) {
  return (
    <div className="project-technologies">
      {technologies.map((technology) => (
        <span key={technology}>{technology}</span>
      ))}
    </div>
  )
}

function ProjectLinks({ github, demo }: Pick<Project, 'github' | 'demo'>) {
  return (
    <div className="project-links">
      {github ? (
        <a href={github} target="_blank" rel="noreferrer">
          <FaGithub aria-hidden="true" />
          GitHub
        </a>
      ) : (
        <span>GitHub em breve</span>
      )}

      {demo ? (
        <a href={demo} target="_blank" rel="noreferrer">
          <ExternalLink size={14} aria-hidden="true" />
          Ver demo
        </a>
      ) : (
        <span>Demo em breve</span>
      )}
    </div>
  )
}

function MainProject({ project }: ProjectProps) {
  return (
    <article className="project-featured">
      <ProjectMedia project={project} className="project-image" />

      <div className="project-info">
        <span className="project-main-label">Projeto principal</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ProjectHighlights highlights={project.highlights} />
        <ProjectTechnologies technologies={project.technologies} />
        <ProjectLinks github={project.github} demo={project.demo} />
        {project.demoNote && (
          <p className="project-demo-note">{project.demoNote}</p>
        )}
      </div>
    </article>
  )
}

function ProjectCard({ project }: ProjectProps) {
  return (
    <article className="project-card">
      <ProjectMedia project={project} className="project-card-image" />

      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ProjectTechnologies technologies={project.technologies} />
        <ProjectLinks github={project.github} demo={project.demo} />
        {project.demoNote && (
          <p className="project-demo-note">{project.demoNote}</p>
        )}
      </div>
    </article>
  )
}

interface ProjectsProps {
  projectList?: Project[]
}

function Projects({ projectList = projects }: ProjectsProps) {
  const mainProject = getMainProject(projectList)
  const otherProjects = projectList.filter(
    (project) => project !== mainProject,
  )

  return (
    <section className="projects section-container" id="projects">
      <h2 className="projects-heading">Projetos</h2>

      {mainProject && <MainProject project={mainProject} />}

      {otherProjects.length > 0 && (
        <div className="projects-grid">
          {otherProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Projects
