import { APP_CONFIG } from '../config/appConfig';
import { AUTHOR_INFO } from '../data/authorInfo';

function Header({ isDark, onToggleTheme }) {
  return (
    <>
      <div className="fl-topbar">
        <div className="fl-author-card">
          <div className="fl-author-avatar" aria-hidden="true">
            {AUTHOR_INFO.initials}
          </div>
          <div className="fl-author-info">
            <strong className="fl-author-name">{AUTHOR_INFO.name}</strong>
            <span className="fl-author-role">{AUTHOR_INFO.role}</span>
          </div>
        </div>

        <div className="fl-topbar-actions">
          <button
            type="button"
            className="fl-theme-switch"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <span className={`fl-theme-option ${isDark ? 'is-active' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" />
              </svg>
              <span>Dark</span>
            </span>
            <span className={`fl-theme-option ${!isDark ? 'is-active' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Light</span>
            </span>
          </button>
        </div>
      </div>

      <header className="fl-header">
        <div className="fl-header-content">
          <span className="fl-eyebrow">
            <span className="fl-eyebrow-dot" aria-hidden="true" />
            <span>&lt;/&gt; React &amp; Frontend Showcase</span>
          </span>
          <h1 className="fl-title">
            {APP_CONFIG.appNamePrefix}{' '}
            <span className="fl-title-gradient">{APP_CONFIG.appNameAccent}</span>
          </h1>
          <p className="fl-subtitle">
            Task-wise showcase of standalone React, JavaScript, and UI builds I have
            created. Select any task card below to inspect it.
          </p>
        </div>
      </header>
    </>
  );
}

export default Header;
