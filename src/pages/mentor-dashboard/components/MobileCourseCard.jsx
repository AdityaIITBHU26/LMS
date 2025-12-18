import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MobileCourseCard = ({ course, onEdit, onViewAnalytics, onManageStudents }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const getCompletionColor = (rate) => {
    if (rate >= 80) return 'text-success';
    if (rate >= 50) return 'text-warning';
    return 'text-error';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 elevation-1">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">{course?.title}</h4>
          <p className="text-sm text-muted-foreground">{course?.chapters} chapters</p>
        </div>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 hover:bg-muted rounded-lg transition-micro focus-ring"
          aria-label="Toggle course actions menu"
        >
          <Icon name="MoreVertical" size={20} color="var(--color-foreground)" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Created</p>
          <p className="text-sm font-medium text-foreground">{formatDate(course?.createdDate)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Students</p>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} color="var(--color-muted-foreground)" />
            <p className="text-sm font-medium text-foreground">{course?.assignedStudents}</p>
          </div>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Avg. Completion</span>
          <span className={`font-medium ${getCompletionColor(course?.avgCompletion)}`}>
            {course?.avgCompletion}%
          </span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${course?.avgCompletion}%` }}
            role="progressbar"
            aria-valuenow={course?.avgCompletion}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>
      {isMenuOpen && (
        <div className="space-y-2 pt-3 border-t border-border animate-slide-up">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Edit"
            iconPosition="left"
            onClick={() => {
              onEdit(course?.id);
              setIsMenuOpen(false);
            }}
          >
            Edit Course
          </Button>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="BarChart3"
            iconPosition="left"
            onClick={() => {
              onViewAnalytics(course?.id);
              setIsMenuOpen(false);
            }}
          >
            View Analytics
          </Button>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="UserPlus"
            iconPosition="left"
            onClick={() => {
              onManageStudents(course?.id);
              setIsMenuOpen(false);
            }}
          >
            Manage Students
          </Button>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Eye"
            iconPosition="left"
            onClick={() => {
              navigate('/course-viewer', { state: { courseId: course?.id } });
              setIsMenuOpen(false);
            }}
          >
            Preview Course
          </Button>
        </div>
      )}
    </div>
  );
};

export default MobileCourseCard;