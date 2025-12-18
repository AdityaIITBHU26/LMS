import React, { useState } from 'react';
import RoleNavigation from '../../components/ui/RoleNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import Icon from '../../components/AppIcon';
import UserManagementTab from './components/UserManagementTab';
import PlatformAnalyticsTab from './components/PlatformAnalyticsTab';
import SystemSettingsTab from './components/SystemSettingsTab';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'User Management', icon: 'Users' },
    { id: 'analytics', label: 'Platform Analytics', icon: 'BarChart3' },
    { id: 'settings', label: 'System Settings', icon: 'Settings' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <UserManagementTab />;
      case 'analytics':
        return <PlatformAnalyticsTab />;
      case 'settings':
        return <SystemSettingsTab />;
      default:
        return <UserManagementTab />;
    }
  };

  return (
    <AuthenticationGuard requiredRole="admin">
      <div className="min-h-screen bg-background">
        <RoleNavigation />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <BreadcrumbNavigation />

          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name="Shield" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
                <p className="text-muted-foreground">Comprehensive platform oversight and management</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-border overflow-x-auto">
              <nav className="flex space-x-1 p-2" aria-label="Admin panel tabs">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-micro whitespace-nowrap ${
                      activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                    aria-current={activeTab === tab?.id ? 'page' : undefined}
                  >
                    <Icon
                      name={tab?.icon}
                      size={18}
                      color={activeTab === tab?.id ? 'var(--color-primary-foreground)' : 'var(--color-muted-foreground)'}
                    />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>

          <footer className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; {new Date()?.getFullYear()} InternLMS. All rights reserved.
              </p>
              <div className="flex items-center space-x-6">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-micro">
                  Documentation
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-micro">
                  Support
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-micro">
                  Privacy Policy
                </a>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </AuthenticationGuard>
  );
};

export default AdminPanel;