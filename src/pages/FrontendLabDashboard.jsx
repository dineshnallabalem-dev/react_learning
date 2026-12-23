import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { APP_CONFIG } from '../config/appConfig';
import { getProjectRoute } from '../config/routes';
import { MASTER_CATEGORIES, MASTER_TASKS } from '../data/masterData';

function TaskCard({ task, onOpen }) {
  return (
    <article
      className="fl-card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(task);
        }
      }}
    >
      <div>
        <div className="fl-card-top">
          {task.taskNumber && <span className="fl-task-badge">{task.taskNumber}</span>}
          <span className={`fl-status fl-status--${task.status}`}>
            {task.status.replace('-', ' ')}
          </span>
        </div>

        <div className="fl-card-title-row">
          {task.icon && (
            <span className="fl-card-icon" aria-hidden="true">
              {task.icon}
            </span>
          )}
          <h2 className="fl-card-title">{task.title}</h2>
        </div>

        <p className="fl-card-desc">{task.description}</p>

        {task.highlights.length > 0 && (
          <ul className="fl-highlights">
            {task.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="fl-card-footer">
        <div className="fl-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="fl-tag">
              {tag}
            </span>
          ))}
        </div>
        <span className="fl-open-cta">
          Open Task <span aria-hidden="true">→</span>
        </span>
      </div>
    </article>
  );
}

export function FrontendLabDashboard() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(APP_CONFIG.defaultTheme);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const isDark = theme === 'dark';

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_TASKS.filter((task) => {
      const matchesCategory =
        selectedCategory === 'all' || task.categoryId === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        task.title.toLowerCase().includes(q) ||
        (task.taskNumber ?? '').toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q) ||
        task.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const completedCount = MASTER_TASKS.filter((t) => t.status === 'completed').length;

  return (
    <div className={`fl-page ${isDark ? 'fl-dark' : 'fl-light'}`}>
      <div className="fl-container fl-layout-shell">
        <Header
          isDark={isDark}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <div className="fl-layout-body">
          <section className="fl-toolbar" aria-label="Task summary and search">
            <div className="fl-stats">
              <div className="fl-stat-pill">
                <span>Total Tasks:</span>
                <span className="fl-stat-value">{MASTER_TASKS.length}</span>
              </div>
              <div className="fl-stat-pill">
                <span>Completed:</span>
                <span className="fl-stat-value">{completedCount}</span>
              </div>
            </div>

            <div className="fl-search-wrap">
              <svg
                className="fl-search-icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M20 20L16.65 16.65"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                className="fl-search-input"
                placeholder="Search tasks or tags..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search frontend lab tasks"
              />
            </div>
          </section>

          <div className="fl-category-bar" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              className={`fl-cat-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {MASTER_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`fl-cat-pill ${selectedCategory === category.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {filteredTasks.length > 0 ? (
            <main className="fl-grid">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onOpen={(selectedTask) => navigate(getProjectRoute(selectedTask.id))}
                />
              ))}
            </main>
          ) : (
            <div className="fl-empty">
              No tasks matched &ldquo;{query}&rdquo;. Try a different keyword.
            </div>
          )}
        </div>

        <Footer />
      </div>

      <ScrollToTopButton />
    </div>
  );
}

export default FrontendLabDashboard;
