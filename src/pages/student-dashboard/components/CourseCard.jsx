import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const handleContinueLearning = () => {
    navigate('/course-viewer', { state: { courseId: course?.id, chapterId: course?.nextChapterId } });
  };

  const handleDownloadCertificate = () => {
    navigate('/certificate-download', { state: { courseId: course?.id } });
  };

  const getProgressColor = (progress) => {
    if (progress === 100) return 'bg-success';
    if (progress >= 50) return 'bg-primary';
    return 'bg-warning';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-smooth overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course?.image}
          alt={course?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="text-sm font-semibold text-foreground">{course?.progress}%</span>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
            {course?.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {course?.description}
          </p>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="User" size={16} color="var(--color-muted-foreground)" />
          <span>{course?.instructor}</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-mono font-medium text-foreground">
              {course?.completedChapters}/{course?.totalChapters} chapters
            </span>
          </div>
          <div className="progress-bar">
            <div
              className={`h-full transition-all duration-[400ms] ease-out ${getProgressColor(course?.progress)}`}
              style={{ width: `${course?.progress}%` }}
              role="progressbar"
              aria-valuenow={course?.progress}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 pt-2">
          {course?.progress === 100 ? (
            <Button
              variant="success"
              fullWidth
              iconName="Download"
              iconPosition="left"
              onClick={handleDownloadCertificate}
            >
              Download Certificate
            </Button>
          ) : (
            <Button
              variant="default"
              fullWidth
              iconName="PlayCircle"
              iconPosition="left"
              onClick={handleContinueLearning}
            >
              Continue Learning
            </Button>
          )}
        </div>

        <div className="flex items-center space-x-2 pt-2 border-t border-border">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
            <span className="text-xs text-muted-foreground">{course?.duration}</span>
          </div>
          <span className="text-muted-foreground">•</span>
          <div className="flex items-center space-x-1">
            <Icon name="BookOpen" size={14} color="var(--color-muted-foreground)" />
            <span className="text-xs text-muted-foreground">{course?.totalChapters} chapters</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;