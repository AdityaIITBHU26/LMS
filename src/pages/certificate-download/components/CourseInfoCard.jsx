import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CourseInfoCard = ({ course }) => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-md">
      <div className="relative h-48 overflow-hidden">
        <Image 
          src={course?.image} 
          alt={course?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-2xl font-bold text-white mb-1">{course?.title}</h2>
          <p className="text-sm text-white/80">{course?.category}</p>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image 
              src={course?.mentorImage} 
              alt={course?.mentorImageAlt}
              className="w-12 h-12 rounded-full object-cover border-2 border-border"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card flex items-center justify-center">
              <Icon name="Check" size={12} color="white" />
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Course Mentor</p>
            <p className="font-semibold text-foreground">{course?.mentorName}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Calendar" size={16} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Completed</p>
              <p className="text-sm font-semibold text-foreground">{course?.completionDate}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={16} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Final Grade</p>
              <p className="text-sm font-semibold text-success">{course?.finalGrade}%</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Course Progress</span>
            <span className="text-sm font-mono font-semibold text-primary">100%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: '100%' }}
              role="progressbar"
              aria-valuenow={100}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
        </div>

        <div className="flex items-center justify-center space-x-2 pt-2">
          <Icon name="Award" size={20} color="var(--color-primary)" />
          <span className="text-sm font-medium text-primary">Certificate Ready</span>
        </div>
      </div>
    </div>
  );
};

export default CourseInfoCard;