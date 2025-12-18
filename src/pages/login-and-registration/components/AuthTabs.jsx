import React from 'react';

const AuthTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'login', label: 'Sign In' },
    { id: 'register', label: 'Create Account' }
  ];

  return (
    <div className="flex space-x-2 p-1 bg-muted rounded-lg mb-8">
      {tabs?.map(tab => (
        <button
          key={tab?.id}
          onClick={() => onTabChange(tab?.id)}
          className={`flex-1 px-6 py-3 text-sm font-medium rounded-md transition-micro focus-ring ${
            activeTab === tab?.id
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-current={activeTab === tab?.id ? 'page' : undefined}
        >
          {tab?.label}
        </button>
      ))}
    </div>
  );
};

export default AuthTabs;