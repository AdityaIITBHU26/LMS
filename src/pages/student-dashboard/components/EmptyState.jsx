import React from 'react';
import Icon from '../../../components/AppIcon';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name="BookOpen" size={48} color="var(--color-muted-foreground)" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Courses Assigned Yet</h3>
      <p className="text-muted-foreground max-w-md mb-6">
        You don't have any courses assigned at the moment. Please contact your mentor or administrator to get started with your learning journey.
      </p>
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Icon name="Info" size={16} color="var(--color-muted-foreground)" />
        <span>Courses will appear here once assigned by your mentor</span>
      </div>
    </div>
  );
};

export default EmptyState;