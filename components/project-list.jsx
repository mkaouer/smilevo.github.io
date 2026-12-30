import Link from 'next/link';
import { safeUrl } from '@/lib/content';

function projectLinks(project) {
  const software = project.software || [];
  const code = software.map((s) => s.code).find((u) => safeUrl(u));
  return [
    ['Project page', `/research/${project.id}/`],
    safeUrl(project.url) && ['Website', project.url],
    code && ['Code', code],
  ].filter(Boolean);
}

function ProjectEntry({ project, people, highlighted }) {
  const names = (project.personIds || [])
    .map((id) => people.find((p) => p.id === id)?.name)
    .filter(Boolean);
  const count = (project.publicationIds || []).length;
  const tools = (project.software || []).map((s) => s.name);
  return (
    <article
      id={project.id}
      className={`research-entry${highlighted ? ' research-highlight' : ''}`}
    >
      {project.image && (
        <Link className="research-thumb" href={`/research/${project.id}/`} tabIndex={-1}>
          <img src={project.image} alt="" loading="lazy" />
        </Link>
      )}
      <div className="research-body">
        <h3>
          <Link href={`/research/${project.id}/`}>{project.title}</Link>
        </h3>
        {names.length > 0 && <p className="research-people">{names.join(', ')}</p>}
        <p className="research-meta">
          {highlighted && project.area ? `${project.area} · ` : ''}
          {count} {count === 1 ? 'publication' : 'publications'}
        </p>
        {project.summary && <p className="research-summary">{project.summary}</p>}
        <div className="paper-links">
          {projectLinks(project).map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </div>
        {tools.length > 0 && (
          <div className="tags">
            {tools.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectList({ projects, people = [] }) {
  if (!projects.length) return null;
  const highlighted = projects.filter((p) => p.highlight === true);
  const areas = [...new Set(projects.map((p) => p.area).filter(Boolean))];
  return (
    <>
      {highlighted.length > 0 && (
        <section className="section" id="highlighted">
          <h2>Highlighted</h2>
          {highlighted.map((p) => (
            <ProjectEntry key={p.id} project={p} people={people} highlighted />
          ))}
        </section>
      )}
      <section className="section" id="all">
        <h2>All</h2>
        {areas.map((area) => (
          <div key={area} className="research-group">
            <h3 className="research-area">{area}</h3>
            {projects
              .filter((p) => p.area === area)
              .map((p) => (
                <ProjectEntry key={p.id} project={p} people={people} />
              ))}
          </div>
        ))}
      </section>
    </>
  );
}
