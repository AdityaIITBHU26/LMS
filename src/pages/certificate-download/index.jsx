import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import RoleNavigation from '../../components/ui/RoleNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CertificatePreview from './components/CertificatePreview';
import CompletionSummary from './components/CompletionSummary';
import EligibilityCard from './components/EligibilityCard';
import CourseInfoCard from './components/CourseInfoCard';

const CertificateDownload = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseId = searchParams?.get('courseId');

  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [courseData, setCourseData] = useState(null);
  const [certificateData, setCertificateData] = useState(null);
  const [isEligible, setIsEligible] = useState(false);

  useEffect(() => {
    const fetchCertificateData = () => {
      setLoading(true);

      const mockStudentName = "Sarah Johnson";
      const mockCourseData = {
        id: courseId || "1",
        title: "Advanced React Development",
        category: "Web Development",
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_12225c17b-1765211045033.png",
        imageAlt: "Modern laptop displaying colorful React code editor with component structure and hooks implementation on dark themed IDE",
        mentorName: "Dr. Michael Chen",
        mentorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_176ca3a85-1763294277357.png",
        mentorImageAlt: "Professional headshot of Asian male instructor with short black hair wearing navy blue blazer and white shirt smiling warmly",
        completionDate: "12/15/2025",
        finalGrade: 95,
        totalChapters: 8,
        completedChapters: 8,
        totalHours: 42,
        achievements: 12,
        chapters: [
        { id: 1, title: "Introduction to React Fundamentals", completedDate: "11/20/2025", duration: "4h" },
        { id: 2, title: "Component Architecture & Props", completedDate: "11/25/2025", duration: "6h" },
        { id: 3, title: "State Management with Hooks", completedDate: "11/30/2025", duration: "5h" },
        { id: 4, title: "Advanced Hooks & Custom Hooks", completedDate: "12/03/2025", duration: "7h" },
        { id: 5, title: "Context API & Global State", completedDate: "12/06/2025", duration: "5h" },
        { id: 6, title: "Performance Optimization", completedDate: "12/09/2025", duration: "6h" },
        { id: 7, title: "Testing React Applications", completedDate: "12/12/2025", duration: "5h" },
        { id: 8, title: "Deployment & Best Practices", completedDate: "12/15/2025", duration: "4h" }]

      };

      const mockCertificateData = {
        certificateId: "ILMS-2025-ADV-REACT-001234",
        courseTitle: mockCourseData?.title,
        completionDate: mockCourseData?.completionDate,
        finalGrade: mockCourseData?.finalGrade,
        totalHours: mockCourseData?.totalHours,
        mentorName: mockCourseData?.mentorName,
        issueDate: "12/16/2025",
        verificationCode: "VRF-8X9Y2Z"
      };

      const eligibilityStatus = mockCourseData?.completedChapters === mockCourseData?.totalChapters;

      setStudentName(mockStudentName);
      setCourseData(mockCourseData);
      setCertificateData(mockCertificateData);
      setIsEligible(eligibilityStatus);
      setLoading(false);
    };

    fetchCertificateData();
  }, [courseId]);

  const requirements = [
  {
    label: "Complete all course chapters",
    description: `${courseData?.completedChapters || 0}/${courseData?.totalChapters || 0} chapters completed`,
    completed: courseData?.completedChapters === courseData?.totalChapters
  },
  {
    label: "Achieve minimum 70% grade",
    description: `Current grade: ${courseData?.finalGrade || 0}%`,
    completed: (courseData?.finalGrade || 0) >= 70
  },
  {
    label: "Submit final assessment",
    description: "Assessment submitted and graded",
    completed: true
  }];


  const handleDownloadCertificate = () => {
    if (!isEligible) {
      return;
    }

    setDownloading(true);

    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '#';
      link.download = `Certificate_${studentName?.replace(/\s+/g, '_')}_${courseData?.title?.replace(/\s+/g, '_')}.pdf`;
      document.body?.appendChild(link);
      link?.click();
      document.body?.removeChild(link);

      setDownloading(false);
    }, 2000);
  };

  if (loading) {
    return (
      <AuthenticationGuard requiredRole="student">
        <div className="min-h-screen bg-background">
          <RoleNavigation />
          <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-muted-foreground">Loading certificate data...</p>
            </div>
          </div>
        </div>
      </AuthenticationGuard>);

  }

  return (
    <AuthenticationGuard requiredRole="student">
      <div className="min-h-screen bg-background">
        <RoleNavigation />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation />

          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Award" size={28} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Certificate Download</h1>
                <p className="text-muted-foreground">Download your course completion certificate</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 space-y-6">
              <EligibilityCard isEligible={isEligible} requirements={requirements} />

              {isEligible &&
              <>
                  <CertificatePreview certificate={certificateData} studentName={studentName} />

                  <div className="bg-card border border-border rounded-lg p-6 shadow-md">
                    <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon name="Download" size={20} color="var(--color-primary)" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-1">Download Your Certificate</h3>
                          <p className="text-sm text-muted-foreground">Certificate will be downloaded as a PDF file with digital signature</p>
                        </div>
                      </div>
                      <Button
                      variant="default"
                      size="lg"
                      loading={downloading}
                      iconName="Download"
                      iconPosition="left"
                      onClick={handleDownloadCertificate}
                      className="w-full sm:w-auto">

                        {downloading ? 'Generating PDF...' : 'Download Certificate'}
                      </Button>
                    </div>
                  </div>

                  <div className="bg-muted/50 border border-border rounded-lg p-6">
                    <div className="flex items-start space-x-3">
                      <Icon name="Shield" size={24} color="var(--color-primary)" className="flex-shrink-0" />
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-foreground">Certificate Authenticity</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-start space-x-2">
                            <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                            <p><span className="font-medium text-foreground">Unique Certificate ID:</span> Each certificate contains a unique identifier for verification purposes</p>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                            <p><span className="font-medium text-foreground">Digital Signature:</span> Certificates are digitally signed to prevent tampering and ensure authenticity</p>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                            <p><span className="font-medium text-foreground">Online Verification:</span> Employers can verify certificate authenticity at internlms.com/verify</p>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                            <p><span className="font-medium text-foreground">Blockchain Record:</span> Certificate issuance is recorded on blockchain for permanent verification</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              }

              {!isEligible &&
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                  <div className="w-20 h-20 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Lock" size={40} color="var(--color-warning)" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Certificate Locked</h3>
                  <p className="text-muted-foreground mb-6">Complete all course requirements to unlock your certificate download</p>
                  <Button
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => navigate('/course-viewer')}>

                    Continue Learning
                  </Button>
                </div>
              }
            </div>

            <div className="space-y-6">
              <CourseInfoCard course={courseData} />

              <CompletionSummary courseData={courseData} />

              <div className="bg-card border border-border rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="LayoutDashboard"
                    iconPosition="left"
                    onClick={() => navigate('/student-dashboard')}>

                    Back to Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="BookOpen"
                    iconPosition="left"
                    onClick={() => navigate('/course-viewer')}>

                    View Course
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="Share2"
                    iconPosition="left">

                    Share Achievement
                  </Button>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Icon name="Lightbulb" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground">Pro Tip</h4>
                    <p className="text-xs text-muted-foreground">Add your certificate to LinkedIn to showcase your achievement to potential employers and expand your professional network.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthenticationGuard>);

};

export default CertificateDownload;
