import React from 'react';
import Icon from '../../../components/AppIcon';

const CompletionSummary = ({ courseData }) => {
  const completionPercentage = (courseData?.completedChapters / courseData?.totalChapters) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Course Completion Summary</h3>
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 border border-success/20 rounded-full">
          <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
          <span className="text-sm font-medium text-success">100% Complete</span>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Overall Progress</span>
            <span className="text-sm font-mono font-semibold text-primary">{completionPercentage?.toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${completionPercentage}%` }}
              role="progressbar"
              aria-valuenow={completionPercentage}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="BookOpen" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Chapters Completed</p>
              <p className="text-2xl font-bold text-foreground">{courseData?.completedChapters}/{courseData?.totalChapters}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Learning Hours</p>
              <p className="text-2xl font-bold text-foreground">{courseData?.totalHours}h</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Target" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Final Grade</p>
              <p className="text-2xl font-bold text-success">{courseData?.finalGrade}%</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={20} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Achievements</p>
              <p className="text-2xl font-bold text-foreground">{courseData?.achievements}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3">Chapter Completion Status</h4>
          <div className="space-y-2">
            {courseData?.chapters?.map((chapter, index) => (
              <div key={chapter?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{chapter?.title}</p>
                    <p className="text-xs text-muted-foreground">Completed on {chapter?.completedDate}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-muted-foreground">{chapter?.duration}</span>
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3">Achievement Milestones</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center space-x-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <Icon name="Star" size={16} color="var(--color-primary)" />
              <span className="text-sm text-foreground">Perfect Attendance</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-success/5 border border-success/20 rounded-lg">
              <Icon name="Zap" size={16} color="var(--color-success)" />
              <span className="text-sm text-foreground">Quick Learner</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-accent/5 border border-accent/20 rounded-lg">
              <Icon name="Award" size={16} color="var(--color-accent)" />
              <span className="text-sm text-foreground">Top Performer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionSummary;