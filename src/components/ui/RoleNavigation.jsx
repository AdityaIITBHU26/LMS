import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const RoleNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole');
    
    if (!token || !role) {
      navigate('/login-and-registration');
      return;
    }
    
    setUserRole(role);
  }, [navigate]);

  const navigationItems = {
    student: [
      { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard', tooltip: 'View your learning progress' },
      { label: 'Courses', path: '/course-viewer', icon: 'BookOpen', tooltip: 'Access your enrolled courses' },
      { label: 'Certificates', path: '/certificate-download', icon: 'Award', tooltip: 'Download your certificates' },
      { label: 'Profile', path: '/profile', icon: 'User', tooltip: 'Manage your account' },
    ],
    mentor: [
      { label: 'Dashboard', path: '/mentor-dashboard', icon: 'LayoutDashboard', tooltip: 'Manage your courses' },
      { label: 'Create Course', path: '/course-creation', icon: 'PlusCircle', tooltip: 'Create new course content' },
      { label: 'Students', path: '/student-management', icon: 'Users', tooltip: 'Monitor student progress' },
      { label: 'Profile', path: '/profile', icon: 'User', tooltip: 'Manage your account' },
    ],
    admin: [
      { label: 'Admin Panel', path: '/admin-panel', icon: 'Settings', tooltip: 'System administration' },
      { label: 'Users', path: '/user-management', icon: 'Users', tooltip: 'Manage all users' },
      { label: 'Courses', path: '/course-management', icon: 'BookOpen', tooltip: 'Oversee all courses' },
      { label: 'Analytics', path: '/analytics', icon: 'BarChart3', tooltip: 'View platform analytics' },
    ],
  };

  const currentItems = userRole ? navigationItems?.[userRole] || [] : [];

  const isActive = (path) => location?.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/login-and-registration');
  };

  if (!userRole) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-card border border-border shadow-md hover:bg-muted transition-micro focus-ring"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        <Icon name={isOpen ? 'X' : 'Menu'} size={24} color="var(--color-foreground)" />
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-overlay lg:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
      <nav
        className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border shadow-lg z-overlay transform transition-transform duration-standard lg:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:w-auto lg:h-auto lg:shadow-none lg:border-0`}
        aria-label="Main navigation"
      >
        <div className="lg:hidden p-6 border-b border-border">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
            <Icon name="GraduationCap" size={28} color="var(--color-primary)" />
          </div>
          <h2 className="mt-3 text-lg font-semibold text-foreground">InternLMS</h2>
        </div>

        <div className="p-4 lg:p-0">
          <ul className="space-y-2 lg:space-y-0 lg:flex lg:items-center lg:space-x-6">
            {currentItems?.map((item) => (
              <li key={item?.path} className="relative group">
                <Link
                  to={item?.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-micro hover-lift focus-ring ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-foreground hover:bg-muted'
                  }`}
                  aria-current={isActive(item?.path) ? 'page' : undefined}
                >
                  <Icon
                    name={item?.icon}
                    size={20}
                    color={isActive(item?.path) ? 'var(--color-primary-foreground)' : 'var(--color-foreground)'}
                  />
                  <span className="font-medium">{item?.label}</span>
                </Link>
                <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full mt-2 tooltip opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
                  {item?.tooltip}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-6 border-t border-border lg:hidden">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-md text-destructive hover:bg-destructive/10 transition-micro focus-ring"
            >
              <Icon name="LogOut" size={20} color="var(--color-destructive)" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </nav>
      <div className="hidden lg:flex items-center justify-between px-6 py-4 bg-card border-b border-border sticky top-0 z-navigation">
        <Link to={userRole === 'student' ? '/student-dashboard' : userRole === 'mentor' ? '/mentor-dashboard' : '/admin-panel'} className="flex items-center space-x-3 hover-lift transition-micro">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="GraduationCap" size={24} color="var(--color-primary)" />
          </div>
          <span className="text-xl font-semibold text-foreground">InternLMS</span>
        </Link>

        <div className="flex items-center space-x-4">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 rounded-md text-destructive hover:bg-destructive/10 transition-micro focus-ring"
          >
            <Icon name="LogOut" size={18} color="var(--color-destructive)" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default RoleNavigation;