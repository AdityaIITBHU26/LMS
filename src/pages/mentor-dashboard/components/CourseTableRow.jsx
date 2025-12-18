import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseTableRow = ({ course, onEdit, onViewAnalytics, onManageStudents }) => {
  const [isExpanded, setIsExpanded] = useState(false);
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
    <>
      <tr className="border-b border-border hover:bg-muted/50 transition-micro">
        <td className="px-6 py-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-muted rounded transition-micro focus-ring"
              aria-label={isExpanded ? 'Collapse course details' : 'Expand course details'}
            >
              <Icon 
                name={isExpanded ? 'ChevronDown' : 'ChevronRight'} 
                size={20} 
                color="var(--color-muted-foreground)" 
              />
            </button>
            <div>
              <p className="font-medium text-foreground">{course?.title}</p>
              <p className="text-sm text-muted-foreground">{course?.chapters} chapters</p>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 text-sm text-muted-foreground">
          {formatDate(course?.createdDate)}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} color="var(--color-muted-foreground)" />
            <span className="text-sm font-medium text-foreground">{course?.assignedStudents}</span>
          </div>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1 max-w-[120px]">
              <div className="progress-bar h-2">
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
            <span className={`text-sm font-medium ${getCompletionColor(course?.avgCompletion)}`}>
              {course?.avgCompletion}%
            </span>
          </div>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Edit"
              iconSize={16}
              onClick={() => onEdit(course?.id)}
              aria-label={`Edit ${course?.title}`}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="BarChart3"
              iconSize={16}
              onClick={() => onViewAnalytics(course?.id)}
              aria-label={`View analytics for ${course?.title}`}
            >
              Analytics
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="UserPlus"
              iconSize={16}
              onClick={() => onManageStudents(course?.id)}
              aria-label={`Manage students for ${course?.title}`}
            >
              Students
            </Button>
          </div>
        </td>
      </tr>
      {isExpanded && (
        <tr className="bg-muted/30 border-b border-border">
          <td colSpan="5" className="px-6 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Recent Activity</p>
                  <div className="space-y-2">
                    {course?.recentActivity?.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <Icon name="Activity" size={14} color="var(--color-primary)" className="mt-0.5" />
                        <div>
                          <p className="text-foreground">{activity?.student}</p>
                          <p className="text-muted-foreground text-xs">{activity?.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Chapter Progress</p>
                  <div className="space-y-2">
                    {course?.chapterProgress?.map((chapter, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-foreground">{chapter?.name}</span>
                          <span className="text-muted-foreground">{chapter?.completion}%</span>
                        </div>
                        <div className="progress-bar h-1.5">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${chapter?.completion}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Quick Actions</p>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="Plus"
                      iconPosition="left"
                      onClick={() => navigate('/course-creation', { state: { courseId: course?.id, mode: 'addChapter' } })}
                    >
                      Add Chapter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="Eye"
                      iconPosition="left"
                      onClick={() => navigate('/course-viewer', { state: { courseId: course?.id } })}
                    >
                      Preview Course
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="Download"
                      iconPosition="left"
                    >
                      Export Data
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default CourseTableRow;