import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SystemSettingsTab = () => {
  const [platformName, setPlatformName] = useState('InternLMS');
  const [supportEmail, setSupportEmail] = useState('support@internlms.com');
  const [maxUploadSize, setMaxUploadSize] = useState('10');
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoApproval, setAutoApproval] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [certificateTemplate, setCertificateTemplate] = useState('modern');

  const uploadSizeOptions = [
    { value: '5', label: '5 MB' },
    { value: '10', label: '10 MB' },
    { value: '25', label: '25 MB' },
    { value: '50', label: '50 MB' }
  ];

  const sessionTimeoutOptions = [
    { value: '15', label: '15 minutes' },
    { value: '30', label: '30 minutes' },
    { value: '60', label: '1 hour' },
    { value: '120', label: '2 hours' }
  ];

  const certificateTemplateOptions = [
    { value: 'modern', label: 'Modern Design' },
    { value: 'classic', label: 'Classic Design' },
    { value: 'minimal', label: 'Minimal Design' },
    { value: 'professional', label: 'Professional Design' }
  ];

  const handleSaveSettings = () => {
    console.log('Saving settings:', {
      platformName,
      supportEmail,
      maxUploadSize,
      sessionTimeout,
      emailNotifications,
      autoApproval,
      maintenanceMode,
      certificateTemplate
    });
  };

  const handleResetSettings = () => {
    setPlatformName('InternLMS');
    setSupportEmail('support@internlms.com');
    setMaxUploadSize('10');
    setSessionTimeout('30');
    setEmailNotifications(true);
    setAutoApproval(false);
    setMaintenanceMode(false);
    setCertificateTemplate('modern');
  };

  const settingSections = [
    {
      title: "General Settings",
      icon: "Settings",
      description: "Basic platform configuration",
      fields: [
        {
          label: "Platform Name",
          description: "Display name for the learning management system",
          component: (
            <Input
              type="text"
              value={platformName}
              onChange={(e) => setPlatformName(e?.target?.value)}
              placeholder="Enter platform name"
            />
          )
        },
        {
          label: "Support Email",
          description: "Primary contact email for user support",
          component: (
            <Input
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e?.target?.value)}
              placeholder="support@example.com"
            />
          )
        }
      ]
    },
    {
      title: "Security Settings",
      icon: "Shield",
      description: "Authentication and access control",
      fields: [
        {
          label: "Session Timeout",
          description: "Automatic logout after inactivity period",
          component: (
            <Select
              options={sessionTimeoutOptions}
              value={sessionTimeout}
              onChange={setSessionTimeout}
              placeholder="Select timeout duration"
            />
          )
        },
        {
          label: "Maintenance Mode",
          description: "Restrict platform access for system maintenance",
          component: (
            <Checkbox
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e?.target?.checked)}
              label="Enable maintenance mode"
            />
          )
        }
      ]
    },
    {
      title: "Content Settings",
      icon: "FileText",
      description: "Course and media configuration",
      fields: [
        {
          label: "Maximum Upload Size",
          description: "File size limit for course materials",
          component: (
            <Select
              options={uploadSizeOptions}
              value={maxUploadSize}
              onChange={setMaxUploadSize}
              placeholder="Select upload limit"
            />
          )
        },
        {
          label: "Certificate Template",
          description: "Default design for generated certificates",
          component: (
            <Select
              options={certificateTemplateOptions}
              value={certificateTemplate}
              onChange={setCertificateTemplate}
              placeholder="Select template"
            />
          )
        }
      ]
    },
    {
      title: "Notification Settings",
      icon: "Bell",
      description: "Email and system notifications",
      fields: [
        {
          label: "Email Notifications",
          description: "Send automated emails for platform events",
          component: (
            <Checkbox
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e?.target?.checked)}
              label="Enable email notifications"
            />
          )
        }
      ]
    },
    {
      title: "User Management",
      icon: "Users",
      description: "Registration and approval settings",
      fields: [
        {
          label: "Auto-Approve Mentors",
          description: "Automatically approve mentor registrations without admin review",
          component: (
            <Checkbox
              checked={autoApproval}
              onChange={(e) => setAutoApproval(e?.target?.checked)}
              label="Enable auto-approval for mentors"
            />
          )
        }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">System Settings</h3>
          <p className="text-sm text-muted-foreground">Configure platform behavior and preferences</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="default" iconName="RotateCcw" onClick={handleResetSettings}>
            Reset
          </Button>
          <Button variant="default" size="default" iconName="Save" onClick={handleSaveSettings}>
            Save Changes
          </Button>
        </div>
      </div>
      <div className="space-y-6">
        {settingSections?.map((section, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg flex-shrink-0">
                <Icon name={section?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-1">{section?.title}</h4>
                <p className="text-sm text-muted-foreground">{section?.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              {section?.fields?.map((field, fieldIndex) => (
                <div key={fieldIndex} className="space-y-2">
                  <div className="mb-3">
                    <label className="text-sm font-medium text-foreground block mb-1">
                      {field?.label}
                    </label>
                    <p className="text-xs text-muted-foreground">{field?.description}</p>
                  </div>
                  {field?.component}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-warning/5 border border-warning/20 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">Important Notice</h4>
            <p className="text-sm text-muted-foreground">
              Changes to system settings will affect all users immediately. Please ensure you understand the impact before saving modifications. Some settings may require platform restart to take effect.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-1">System Information</h4>
            <p className="text-sm text-muted-foreground">Current platform status and version details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Platform Version</span>
              <span className="text-sm font-medium text-foreground">v2.4.1</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Database Status</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                <Icon name="CheckCircle2" size={12} className="mr-1" />
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Storage Used</span>
              <span className="text-sm font-medium text-foreground">45.2 GB / 100 GB</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Last Backup</span>
              <span className="text-sm font-medium text-foreground">Dec 18, 2025 02:30 AM</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Server Status</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                <Icon name="CheckCircle2" size={12} className="mr-1" />
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">API Response Time</span>
              <span className="text-sm font-medium text-foreground">124 ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettingsTab;