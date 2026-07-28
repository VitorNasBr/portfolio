import projects from '@/data/projects';

export default function Projects() {
  return (
    <div className="wrap">
      <section id="projetos">
        <div
          className="section-head"
          style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}
        >
          <span className="section-num">iv.</span>
          <h2 className="section-title">O que já construí</h2>
        </div>
        {projects.map((project) => (
          <div key={project.name} className="project">
            <div
              className="project-top"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px' }}
            >
              <div className="project-name">{project.name}</div>
              <div className="project-kind">{project.kind}</div>
            </div>
            <p className="project-desc">{project.description}</p>
            <div
              className="project-foot"
              style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div className="project-stack">{project.stack}</div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                {project.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
