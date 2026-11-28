export default function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={featured ? 'project-card project-card--featured' : 'project-card'}
    >
      <div className="project-card-top">
        {project.number && <span className="project-number">{project.number}</span>}
        <span className="project-category">{project.category}</span>
        {project.status && <span className="project-status">{project.status}</span>}
      </div>

      <h3 className="project-name">{project.name}</h3>
      <p className="project-description">{project.description}</p>

      {project.highlights && (
        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      <dl className="project-meta">
        {project.technologies.length > 0 && (
          <div>
            <dt>Technologies</dt>
            <dd>{project.technologies.join(', ')}</dd>
          </div>
        )}
        <div>
          <dt>Ownership</dt>
          <dd>{project.ownership}</dd>
        </div>
        <div>
          <dt>My contribution</dt>
          <dd>{project.contribution}</dd>
        </div>
        {project.note && (
          <div>
            <dt>Note</dt>
            <dd>{project.note}</dd>
          </div>
        )}
      </dl>

      {project.links.length > 0 && (
        <div className="project-links">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
              <span className="sr-only"> for {project.name}, opens in a new tab</span>{' '}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
