import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '../config/routes';

function BackButton({ to = APP_ROUTES.dashboard.path, label = '← Back to Dashboard' }) {
  const navigate = useNavigate();

  return (
    <button type="button" className="fl-back-btn" onClick={() => navigate(to)}>
      {label}
    </button>
  );
}

export default BackButton;
