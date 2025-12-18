import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    const icons = {
      completed: 'CheckCircle2',
      started: 'PlayCircle',
      enrolled: 'UserPlus',
      certificate: 'Award'
    };
    return icons?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colors = {
      completed: 'var(--color-success)',
      started: 'var(--color-primary)',
      enrolled: 'var(--color-accent)',
      certificate: 'var(--color-warning)'
    };
    return colors?.[type] || 'var(--color-muted-foreground)';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Student Activity</h3>
        <Icon name="Activity" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Inbox" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
            <p className="text-muted-foreground">No recent activity</p>
          </div>
        ) : (
          activities?.map((activity) => (
            <div 
              key={activity?.id} 
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-micro"
            >
              <div className="flex-shrink-0 mt-1">
                <Icon 
                  name={getActivityIcon(activity?.type)} 
                  size={20} 
                  color={getActivityColor(activity?.type)} 
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-medium">{activity?.studentName}</span>
                  {' '}{activity?.action}
                  {' '}<span className="font-medium">{activity?.courseName}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatTimestamp(activity?.timestamp)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivityFeed;