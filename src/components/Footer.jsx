import { APP_CONFIG } from '../config/appConfig';
import { AUTHOR_INFO } from '../data/authorInfo';

function Footer() {
  return (
    <footer className="fl-footer">
      <div className="fl-footer-inner">
        <span className="fl-footer-brand">
          <strong>{APP_CONFIG.appName}</strong> — {APP_CONFIG.tagline}
        </span>
        <span className="fl-footer-copy">
          © {APP_CONFIG.copyrightYear} {AUTHOR_INFO.name}. {APP_CONFIG.builtWith}
        </span>
      </div>
    </footer>
  );
}

export default Footer;
