import type { Project } from '../data/projects'
import '../styles/project-details.css'

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className="project-details">
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <p className="project-status">Development status · {project.status}</p>

      <h2>Overview</h2>
      <p>{project.overview}</p>

      <h2>Categories</h2>
      <p>{project.categories.join(', ')}</p>

      {project.technologies.length > 0 && (
        <>
          <h2>Technologies</h2>
          <p>{project.technologies.join(', ')}</p>
        </>
      )}

      {(project.githubUrl || project.liveUrl) && (
        <div className="project-links">
          {project.githubUrl && <a href={project.githubUrl}>GitHub</a>}
          {project.liveUrl && <a href={project.liveUrl}>Live demo</a>}
        </div>
      )}
    </article>
  )
}