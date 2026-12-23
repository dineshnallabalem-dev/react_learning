import { Navigate, Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from '../config/routes';
import FrontendLabDashboard from '../pages/FrontendLabDashboard';
import NotFound from '../pages/NotFound';
import ProjectDetails from '../pages/ProjectDetails';

function AppRoutes() {
  return (
    <Routes>
      {/* Frontend Lab Dashboard (main page) */}
      <Route path={APP_ROUTES.dashboard.path} element={<FrontendLabDashboard />} />

      {/* Project Details (dynamic component loader by :id) */}
      <Route path={APP_ROUTES.projectDetails.path} element={<ProjectDetails />} />

      {/* 404 & catch-all */}
      <Route path={APP_ROUTES.notFound.path} element={<NotFound />} />
      <Route path="*" element={<Navigate to={APP_ROUTES.notFound.path} replace />} />
    </Routes>
  );
}

export default AppRoutes;
