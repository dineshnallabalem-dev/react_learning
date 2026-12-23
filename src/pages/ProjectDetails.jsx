import { useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { MASTER_TASKS } from '../data/masterData';

function ProjectDetails() {
  const { id = '' } = useParams();

  const task = MASTER_TASKS.find((item) => item.id === id);
  const ProjectComponent = task?.component;

  if (!task) {
    return (
      <div className="fl-page">
        <div className="fl-container fl-layout-shell" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <div className="fl-layout-body">
            <span className="fl-eyebrow">Project Not Found</span>
            <h1 className="fl-title">No Project Found for &ldquo;{id}&rdquo;</h1>
            <p className="fl-subtitle" style={{ margin: '0 auto 1.5rem' }}>
              The requested project ID does not match any registered task.
            </p>
            <BackButton />
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="fl-page">
      <div className="fl-container fl-layout-shell">
        <div className="fl-sticky-bar">
          <BackButton />
          <span className={`fl-status fl-status--${task.status}`}>
            {task.status.replace('-', ' ')}
          </span>
        </div>

        <div className="fl-layout-body">
          <header className="fl-header">
            {task.taskNumber && <span className="fl-eyebrow">{task.taskNumber}</span>}
            <div className="fl-card-title-row" style={{ marginTop: '0.25rem' }}>
              {task.icon && (
                <span className="fl-card-icon" aria-hidden="true">
                  {task.icon}
                </span>
              )}
              <h1 className="fl-title" style={{ margin: 0 }}>
                {task.title}
              </h1>
            </div>
            <p className="fl-subtitle" style={{ marginTop: '0.65rem' }}>
              {task.description}
            </p>
            <div className="fl-tags" style={{ marginTop: '1rem' }}>
              {task.tags.map((tag) => (
                <span key={tag} className="fl-tag">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {ProjectComponent ? (
            <ProjectComponent />
          ) : (
            <div className="fl-project-workspace">
              <h2 className="fl-card-title" style={{ marginBottom: '0.75rem' }}>
                Highlights
              </h2>
              <ul className="fl-highlights" style={{ marginBottom: 0 }}>
                {task.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <Footer />
      </div>

      <ScrollToTopButton />
    </div>
  );
}

export default ProjectDetails;
