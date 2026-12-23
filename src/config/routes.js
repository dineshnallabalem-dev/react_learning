export const APP_ROUTES = {
  dashboard: {
    key: 'dashboard',
    label: 'Frontend Lab',
    path: '/',
  },
  projectDetails: {
    key: 'projectDetails',
    label: 'Project Details',
    path: '/frontendlab/:id',
  },
  notFound: {
    key: 'notFound',
    label: 'Not Found',
    path: '/404',
  },
};

export function getProjectRoute(projectId) {
  return `/frontendlab/${projectId}`;
}
