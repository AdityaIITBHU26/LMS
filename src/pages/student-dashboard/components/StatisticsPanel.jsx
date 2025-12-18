import React from 'react';
import Icon from '../../../components/AppIcon';

const StatisticsPanel = ({ statistics }) => {
  const stats = [
    {
      id: 1,
      label: 'Total Courses',
      value: statistics?.totalCourses,
      icon: 'BookOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      id: 2,
      label: 'Completed',
      value: statistics?.completedCourses,
      icon: 'CheckCircle2',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      id: 3,
      label: 'In Progress',
      value: statistics?.inProgressCourses,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      id: 4,
      label: 'Overall Progress',
      value: `${statistics?.overallProgress}%`,
      icon: 'TrendingUp',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6">Learning Statistics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {stats?.map((stat) => (
          <div
            key={stat?.id}
            className="flex items-center space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-micro"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={24} color={`var(--color-${stat?.color?.replace('text-', '')})`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              <p className="text-sm text-muted-foreground">{stat?.label}</p>
            </div>
          </div>
        ))}
      </div>
      {statistics?.currentChapter && (
        <div className="border-t border-border pt-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Current Learning</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Icon name="BookMarked" size={20} color="var(--color-primary)" />
              <div>
                <p className="text-sm font-medium text-foreground">{statistics?.currentChapter?.courseName}</p>
                <p className="text-xs text-muted-foreground mt-1">{statistics?.currentChapter?.chapterName}</p>
              </div>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${statistics?.currentChapter?.progress}%` }}
                role="progressbar"
                aria-valuenow={statistics?.currentChapter?.progress}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>
        </div>
      )}
      {statistics?.achievements && statistics?.achievements?.length > 0 && (
        <div className="border-t border-border pt-6 mt-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            {statistics?.achievements?.map((achievement) => (
              <div
                key={achievement?.id}
                className="flex items-center space-x-3 p-3 rounded-lg bg-success/10 border border-success/20"
              >
                <Icon name="Award" size={20} color="var(--color-success)" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{achievement?.title}</p>
                  <p className="text-xs text-muted-foreground">{achievement?.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatisticsPanel;