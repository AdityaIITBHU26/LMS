import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CourseHeader = ({ course, onToggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-card border-b border-border sticky top-0 z-navigation shadow-sm">
      <div className="px-4 lg:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <button
              onClick={() => navigate('/student-dashboard')}
              className="flex-shrink-0 p-2 rounded-md hover:bg-muted transition-micro focus-ring"
              aria-label="Back to dashboard"
            >
              <Icon name="ArrowLeft" size={20} color="var(--color-foreground)" />
            </button>

            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={course?.thumbnail}
                  alt={course?.thumbnailAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-foreground truncate">{course?.title}</h1>
                <p className="text-sm text-muted-foreground truncate">{course?.instructor}</p>
              </div>
            </div>
          </div>

          <button
            onClick={onToggleSidebar}
            className="lg:hidden flex-shrink-0 p-2 rounded-md hover:bg-muted transition-micro focus-ring ml-2"
            aria-label="Toggle chapter sidebar"
          >
            <Icon name="Menu" size={20} color="var(--color-foreground)" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseHeader;