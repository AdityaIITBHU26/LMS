import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PlatformAnalyticsTab = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [roleFilter, setRoleFilter] = useState('all');

  const dateRangeOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: 'year', label: 'This Year' }
  ];

  const roleFilterOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'student', label: 'Students Only' },
    { value: 'mentor', label: 'Mentors Only' }
  ];

  const summaryCards = [
    {
      title: "Total Users",
      value: "1,247",
      change: "+12.5%",
      trend: "up",
      icon: "Users",
      color: "primary",
      description: "Active platform users"
    },
    {
      title: "Active Courses",
      value: "89",
      change: "+8.3%",
      trend: "up",
      icon: "BookOpen",
      color: "accent",
      description: "Published courses"
    },
    {
      title: "Certificates Issued",
      value: "456",
      change: "+23.1%",
      trend: "up",
      icon: "Award",
      color: "success",
      description: "This month"
    },
    {
      title: "Completion Rate",
      value: "78.4%",
      change: "+5.2%",
      trend: "up",
      icon: "TrendingUp",
      color: "warning",
      description: "Average completion"
    }
  ];

  const userGrowthData = [
    { month: 'Jul', students: 120, mentors: 15, total: 135 },
    { month: 'Aug', students: 180, mentors: 22, total: 202 },
    { month: 'Sep', students: 245, mentors: 28, total: 273 },
    { month: 'Oct', students: 320, mentors: 35, total: 355 },
    { month: 'Nov', students: 410, mentors: 42, total: 452 },
    { month: 'Dec', students: 520, mentors: 48, total: 568 }
  ];

  const courseCompletionData = [
    { month: 'Jul', completed: 45, inProgress: 78, notStarted: 12 },
    { month: 'Aug', completed: 67, inProgress: 92, notStarted: 18 },
    { month: 'Sep', completed: 89, inProgress: 105, notStarted: 22 },
    { month: 'Oct', completed: 112, inProgress: 118, notStarted: 15 },
    { month: 'Nov', completed: 145, inProgress: 132, notStarted: 20 },
    { month: 'Dec', completed: 178, inProgress: 145, notStarted: 25 }
  ];

  const userDistributionData = [
    { name: 'Students', value: 1045, color: 'var(--color-primary)' },
    { name: 'Mentors', value: 156, color: 'var(--color-accent)' },
    { name: 'Admins', value: 46, color: 'var(--color-secondary)' }
  ];

  const engagementData = [
    { day: 'Mon', activeUsers: 890, coursesViewed: 1240, certificatesIssued: 45 },
    { day: 'Tue', activeUsers: 920, coursesViewed: 1380, certificatesIssued: 52 },
    { day: 'Wed', activeUsers: 850, coursesViewed: 1150, certificatesIssued: 38 },
    { day: 'Thu', activeUsers: 980, coursesViewed: 1520, certificatesIssued: 67 },
    { day: 'Fri', activeUsers: 1050, coursesViewed: 1680, certificatesIssued: 78 },
    { day: 'Sat', activeUsers: 720, coursesViewed: 980, certificatesIssued: 34 },
    { day: 'Sun', activeUsers: 680, coursesViewed: 890, certificatesIssued: 28 }
  ];

  const getColorClass = (color) => {
    const colors = {
      primary: 'bg-primary/10 text-primary border-primary/20',
      accent: 'bg-accent/10 text-accent border-accent/20',
      success: 'bg-success/10 text-success border-success/20',
      warning: 'bg-warning/10 text-warning border-warning/20'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Platform Analytics</h3>
          <p className="text-sm text-muted-foreground">Comprehensive system performance metrics</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Select
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange}
            placeholder="Select date range"
          />
          <Select
            options={roleFilterOptions}
            value={roleFilter}
            onChange={setRoleFilter}
            placeholder="Filter by role"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards?.map((card, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-micro">
            <div className="flex items-start justify-between mb-4">
              <div className={`flex items-center justify-center w-12 h-12 rounded-lg border ${getColorClass(card?.color)}`}>
                <Icon name={card?.icon} size={24} color={`var(--color-${card?.color})`} />
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                card?.trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
              }`}>
                <Icon name={card?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} className="mr-1" />
                {card?.change}
              </span>
            </div>
            <h4 className="text-2xl font-bold text-foreground mb-1">{card?.value}</h4>
            <p className="text-sm font-medium text-muted-foreground mb-1">{card?.title}</p>
            <p className="text-xs text-muted-foreground">{card?.description}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-1">User Growth Trend</h4>
            <p className="text-sm text-muted-foreground">Monthly user registration statistics</p>
          </div>
          <div className="w-full h-80" aria-label="User Growth Bar Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Bar dataKey="students" fill="var(--color-primary)" name="Students" radius={[8, 8, 0, 0]} />
                <Bar dataKey="mentors" fill="var(--color-accent)" name="Mentors" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-1">User Distribution</h4>
            <p className="text-sm text-muted-foreground">Current user role breakdown</p>
          </div>
          <div className="w-full h-80" aria-label="User Distribution Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100)?.toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {userDistributionData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-1">Course Completion Statistics</h4>
            <p className="text-sm text-muted-foreground">Monthly completion tracking</p>
          </div>
          <div className="w-full h-80" aria-label="Course Completion Line Chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={courseCompletionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="var(--color-success)" strokeWidth={2} name="Completed" />
                <Line type="monotone" dataKey="inProgress" stroke="var(--color-warning)" strokeWidth={2} name="In Progress" />
                <Line type="monotone" dataKey="notStarted" stroke="var(--color-muted-foreground)" strokeWidth={2} name="Not Started" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-1">Weekly Engagement</h4>
            <p className="text-sm text-muted-foreground">User activity and certificate issuance</p>
          </div>
          <div className="w-full h-80" aria-label="Weekly Engagement Bar Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Bar dataKey="activeUsers" fill="var(--color-primary)" name="Active Users" radius={[8, 8, 0, 0]} />
                <Bar dataKey="certificatesIssued" fill="var(--color-success)" name="Certificates Issued" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-foreground mb-1">Key Performance Indicators</h4>
          <p className="text-sm text-muted-foreground">Critical metrics for platform health</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Monthly Active Users</span>
              <span className="text-sm font-bold text-foreground">1,089</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '87%' }} />
            </div>
            <p className="text-xs text-muted-foreground">87% of total users</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Course Creation Rate</span>
              <span className="text-sm font-bold text-foreground">12/month</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '75%' }} />
            </div>
            <p className="text-xs text-muted-foreground">75% of target</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Average Completion Time</span>
              <span className="text-sm font-bold text-foreground">14 days</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '93%' }} />
            </div>
            <p className="text-xs text-muted-foreground">93% within target</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Student Satisfaction</span>
              <span className="text-sm font-bold text-foreground">4.6/5.0</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '92%' }} />
            </div>
            <p className="text-xs text-muted-foreground">Based on 456 reviews</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Mentor Response Time</span>
              <span className="text-sm font-bold text-foreground">2.3 hrs</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '88%' }} />
            </div>
            <p className="text-xs text-muted-foreground">88% within SLA</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Certificate Success Rate</span>
              <span className="text-sm font-bold text-foreground">98.2%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '98%' }} />
            </div>
            <p className="text-xs text-muted-foreground">456 of 465 issued</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformAnalyticsTab;