import React from 'react';
import Icon from '../../../components/AppIcon';

const EligibilityCard = ({ isEligible, requirements }) => {
  return (
    <div className={`bg-card border-2 rounded-lg p-6 shadow-md ${
      isEligible ? 'border-success/30 bg-success/5' : 'border-warning/30 bg-warning/5'
    }`}>
      <div className="flex items-start space-x-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
          isEligible ? 'bg-success/20' : 'bg-warning/20'
        }`}>
          <Icon 
            name={isEligible ? "CheckCircle2" : "AlertCircle"} 
            size={28} 
            color={isEligible ? "var(--color-success)" : "var(--color-warning)"} 
          />
        </div>
        
        <div className="flex-1">
          <h3 className={`text-lg font-semibold mb-2 ${
            isEligible ? 'text-success' : 'text-warning'
          }`}>
            {isEligible ? 'Certificate Eligible' : 'Certificate Not Available'}
          </h3>
          
          <p className="text-sm text-muted-foreground mb-4">
            {isEligible 
              ? 'Congratulations! You have met all requirements to download your certificate.'
              : 'Complete the following requirements to unlock your certificate.'}
          </p>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Requirements Checklist:</h4>
            {requirements?.map((req, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  req?.completed ? 'bg-success/20' : 'bg-muted'
                }`}>
                  {req?.completed ? (
                    <Icon name="Check" size={14} color="var(--color-success)" />
                  ) : (
                    <Icon name="X" size={14} color="var(--color-muted-foreground)" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${
                    req?.completed ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {req?.label}
                  </p>
                  {req?.description && (
                    <p className="text-xs text-muted-foreground mt-1">{req?.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {!isEligible && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="Info" size={16} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  Return to your course and complete all remaining chapters to unlock certificate download.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EligibilityCard;