import BackButton from '../components/BackButton';
import Footer from '../components/Footer';

function NotFound() {
  return (
    <div className="fl-page">
      <div className="fl-container fl-layout-shell" style={{ textAlign: 'center', paddingTop: '4rem' }}>
        <div className="fl-layout-body">
          <span className="fl-eyebrow">404</span>
          <h1 className="fl-title">Page Not Found</h1>
          <p className="fl-subtitle" style={{ margin: '0 auto 1.5rem' }}>
            The page you are looking for does not exist.
          </p>
          <BackButton label="Back to Frontend Lab" />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default NotFound;
