import React from 'react';

import Icon from '../../../components/AppIcon';

const CertificatePreview = ({ certificate, studentName }) => {
  return (
    <div className="bg-card border-2 border-border rounded-lg p-8 shadow-lg">
      <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 border-4 border-primary/20 rounded-lg p-12">
        <div className="absolute top-4 left-4 opacity-10">
          <Icon name="Award" size={120} color="var(--color-primary)" />
        </div>
        
        <div className="relative z-10 text-center space-y-6">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="GraduationCap" size={48} color="var(--color-primary)" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Certificate of Completion</h2>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">InternLMS Training Program</p>
          </div>

          <div className="py-6 space-y-4">
            <p className="text-lg text-muted-foreground">This is to certify that</p>
            <h3 className="text-4xl font-bold text-primary">{studentName}</h3>
            <p className="text-lg text-muted-foreground">has successfully completed</p>
            <h4 className="text-2xl font-semibold text-foreground">{certificate?.courseTitle}</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-t border-b border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Completion Date</p>
              <p className="font-semibold text-foreground">{certificate?.completionDate}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Final Grade</p>
              <p className="font-semibold text-success">{certificate?.finalGrade}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Hours</p>
              <p className="font-semibold text-foreground">{certificate?.totalHours}h</p>
            </div>
          </div>

          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Shield" size={20} color="var(--color-primary)" />
              <p className="text-sm font-mono text-muted-foreground">Certificate ID: {certificate?.certificateId}</p>
            </div>
            
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="w-32 h-px bg-border mb-2"></div>
                <p className="text-xs text-muted-foreground">Mentor Signature</p>
                <p className="text-sm font-medium text-foreground">{certificate?.mentorName}</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-px bg-border mb-2"></div>
                <p className="text-xs text-muted-foreground">Authorized By</p>
                <p className="text-sm font-medium text-foreground">InternLMS Admin</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-success/10 border border-success/20 rounded-full">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
              <span className="text-sm font-medium text-success">Verified & Authenticated</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 opacity-10">
          <Icon name="Stamp" size={80} color="var(--color-primary)" />
        </div>
      </div>
      <div className="mt-4 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Certificate Verification</p>
            <p>This certificate can be verified at internlms.com/verify using the certificate ID above. Digital signatures ensure authenticity and prevent tampering.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;