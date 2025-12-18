import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeBanner = ({ studentName }) => {
  const currentHour = new Date()?.getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 md:p-8 text-primary-foreground shadow-lg mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold">
            {greeting}, {studentName}!
          </h1>
          <p className="text-primary-foreground/90 text-sm md:text-base">
            Continue your learning journey and achieve your goals
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-lg">
          <Icon name="Calendar" size={20} color="var(--color-primary-foreground)" />
          <span className="text-sm font-medium">
            {new Date()?.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;