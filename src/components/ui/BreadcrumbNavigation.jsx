import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbNavigation = () => {
  const location = useLocation();

  const routeLabels = {
    '/student-dashboard': 'Dashboard',
    '/mentor-dashboard': 'Dashboard',
    '/admin-panel': 'Admin Panel',
    '/course-viewer': 'Course Viewer',
    '/certificate-download': 'Certificates',
    '/profile': 'Profile',
    '/course-creation': 'Create Course',
    '/student-management': 'Students',
    '/user-management': 'Users',
    '/course-management': 'Courses',
    '/analytics': 'Analytics',
  };

  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/' }];

    let currentPath = '';
    pathSegments?.forEach((segment) => {
      currentPath += `/${segment}`;
      const label = routeLabels?.[currentPath] || segment?.charAt(0)?.toUpperCase() + segment?.slice(1)?.replace(/-/g, ' ');
      breadcrumbs?.push({ label, path: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs?.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs?.map((crumb, index) => {
          const isLast = index === breadcrumbs?.length - 1;
          const isFirst = index === 0;

          if (index > 0 && index < breadcrumbs?.length - 1 && breadcrumbs?.length > 3) {
            if (index === 1) {
              return (
                <li key={crumb?.path} className="flex items-center space-x-2">
                  <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">...</span>
                </li>
              );
            }
            return null;
          }

          return (
            <li key={crumb?.path} className="flex items-center space-x-2">
              {!isFirst && (
                <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
              )}
              {isLast ? (
                <span className="font-medium text-foreground" aria-current="page">
                  {crumb?.label}
                </span>
              ) : (
                <Link
                  to={crumb?.path}
                  className="text-muted-foreground hover:text-foreground transition-micro focus-ring rounded px-1"
                >
                  {crumb?.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadcrumbNavigation;