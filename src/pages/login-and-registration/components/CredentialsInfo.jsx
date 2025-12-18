import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const CredentialsInfo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = [
    {
      role: 'Student',
      email: 'student@internlms.com',
      password: 'Student@123',
      icon: 'GraduationCap',
      color: 'var(--color-primary)'
    },
    {
      role: 'Mentor',
      email: 'mentor@internlms.com',
      password: 'Mentor@123',
      icon: 'BookOpen',
      color: 'var(--color-accent)'
    },
    {
      role: 'Admin',
      email: 'admin@internlms.com',
      password: 'Admin@123',
      icon: 'Shield',
      color: 'var(--color-warning)'
    }
  ];

  return (
    <div className="mt-8 p-4 bg-muted/50 border border-border rounded-lg">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left focus-ring rounded"
      >
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={18} color="var(--color-muted-foreground)" />
          <span className="text-sm font-medium text-foreground">Demo Credentials</span>
        </div>
        <Icon
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          size={18}
          color="var(--color-muted-foreground)"
        />
      </button>
      {isExpanded && (
        <div className="mt-4 space-y-3 animate-fade-in">
          {credentials?.map((cred, index) => (
            <div
              key={index}
              className="p-3 bg-card border border-border rounded-md space-y-2"
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon name={cred?.icon} size={16} color={cred?.color} />
                <span className="text-sm font-semibold text-foreground">{cred?.role}</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Email:</span>
                  <code className="text-xs font-mono text-foreground bg-muted px-2 py-1 rounded">
                    {cred?.email}
                  </code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Password:</span>
                  <code className="text-xs font-mono text-foreground bg-muted px-2 py-1 rounded">
                    {cred?.password}
                  </code>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CredentialsInfo;