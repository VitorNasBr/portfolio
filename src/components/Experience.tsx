import experience from '@/data/experience';

export default function Experience() {
  return (
    <div className="wrap">
      <section id="experiencia">
        <div
          className="section-head"
          style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}
        >
          <span className="section-num">iii.</span>
          <h2 className="section-title">Trajetória</h2>
        </div>
        {experience.map((job) => (
          <div key={job.role} className="job">
            <div className="job-period">{job.period}</div>
            <div>
              <div className="job-role">{job.role}</div>
              <div className="job-org">{job.org}</div>
              <p className="job-desc">{job.description}</p>
              {job.stack && <div className="job-stack">{job.stack}</div>}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
