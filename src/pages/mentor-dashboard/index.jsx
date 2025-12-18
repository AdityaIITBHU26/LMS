import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import RoleNavigation from '../../components/ui/RoleNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CourseStatsCard from './components/CourseStatsCard';
import CourseTableRow from './components/CourseTableRow';
import RecentActivityFeed from './components/RecentActivityFeed';
import MobileCourseCard from './components/MobileCourseCard';
import StudentManagementModal from './components/StudentManagementModal';

const MentorDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({});
  const [recentActivities, setRecentActivities] = useState([]);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = () => {
      const mockCourses = [
        {
          id: 1,
          title: 'Advanced React Development',
          chapters: 12,
          createdDate: '2024-09-15',
          assignedStudents: 45,
          avgCompletion: 78,
          recentActivity: [
            { student: 'Sarah Johnson', action: 'Completed Chapter 8' },
            { student: 'Michael Chen', action: 'Started Chapter 5' }
          ],
          chapterProgress: [
            { name: 'Chapter 1: Introduction', completion: 95 },
            { name: 'Chapter 2: Components', completion: 87 },
            { name: 'Chapter 3: State Management', completion: 72 }
          ]
        },
        {
          id: 2,
          title: 'JavaScript Fundamentals',
          chapters: 8,
          createdDate: '2024-10-01',
          assignedStudents: 62,
          avgCompletion: 85,
          recentActivity: [
            { student: 'Emily Rodriguez', action: 'Completed Chapter 6' },
            { student: 'David Kim', action: 'Started Chapter 4' }
          ],
          chapterProgress: [
            { name: 'Chapter 1: Basics', completion: 100 },
            { name: 'Chapter 2: Functions', completion: 92 },
            { name: 'Chapter 3: Objects', completion: 78 }
          ]
        },
        {
          id: 3,
          title: 'Web Design Principles',
          chapters: 10,
          createdDate: '2024-11-10',
          assignedStudents: 38,
          avgCompletion: 52,
          recentActivity: [
            { student: 'Lisa Anderson', action: 'Completed Chapter 3' },
            { student: 'James Wilson', action: 'Started Chapter 2' }
          ],
          chapterProgress: [
            { name: 'Chapter 1: Color Theory', completion: 88 },
            { name: 'Chapter 2: Typography', completion: 65 },
            { name: 'Chapter 3: Layout', completion: 42 }
          ]
        },
        {
          id: 4,
          title: 'Database Management Systems',
          chapters: 15,
          createdDate: '2024-08-20',
          assignedStudents: 51,
          avgCompletion: 91,
          recentActivity: [
            { student: 'Robert Taylor', action: 'Completed Chapter 12' },
            { student: 'Jennifer Lee', action: 'Started Chapter 10' }
          ],
          chapterProgress: [
            { name: 'Chapter 1: SQL Basics', completion: 98 },
            { name: 'Chapter 2: Normalization', completion: 94 },
            { name: 'Chapter 3: Indexing', completion: 89 }
          ]
        }
      ];

      const mockStats = {
        totalCourses: 4,
        totalStudents: 196,
        avgCompletion: 76.5,
        activeCourses: 4
      };

      const mockActivities = [
        {
          id: 1,
          studentName: 'Sarah Johnson',
          action: 'completed',
          courseName: 'Advanced React Development',
          type: 'completed',
          timestamp: new Date(Date.now() - 1800000)
        },
        {
          id: 2,
          studentName: 'Michael Chen',
          action: 'started',
          courseName: 'JavaScript Fundamentals',
          type: 'started',
          timestamp: new Date(Date.now() - 3600000)
        },
        {
          id: 3,
          studentName: 'Emily Rodriguez',
          action: 'enrolled in',
          courseName: 'Web Design Principles',
          type: 'enrolled',
          timestamp: new Date(Date.now() - 7200000)
        },
        {
          id: 4,
          studentName: 'David Kim',
          action: 'earned certificate for',
          courseName: 'Database Management Systems',
          type: 'certificate',
          timestamp: new Date(Date.now() - 10800000)
        },
        {
          id: 5,
          studentName: 'Lisa Anderson',
          action: 'completed',
          courseName: 'Advanced React Development',
          type: 'completed',
          timestamp: new Date(Date.now() - 14400000)
        }
      ];

      setCourses(mockCourses);
      setStats(mockStats);
      setRecentActivities(mockActivities);
      setIsLoading(false);
    };

    fetchDashboardData();
  }, []);

  const handleCreateCourse = () => {
    navigate('/course-creation');
  };

  const handleEditCourse = (courseId) => {
    navigate('/course-creation', { state: { courseId, mode: 'edit' } });
  };

  const handleViewAnalytics = (courseId) => {
    console.log('View analytics for course:', courseId);
  };

  const handleManageStudents = (courseId) => {
    const course = courses?.find(c => c?.id === courseId);
    setSelectedCourse(course);
    setIsStudentModalOpen(true);
  };

  if (isLoading) {
    return (
      <AuthenticationGuard requiredRole="mentor">
        <div className="flex items-center justify-center min-h-screen bg-background">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </AuthenticationGuard>
    );
  }

  return (
    <AuthenticationGuard requiredRole="mentor">
      <Helmet>
        <title>Mentor Dashboard - InternLMS</title>
        <meta name="description" content="Manage your courses, track student progress, and create educational content on InternLMS mentor dashboard" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <RoleNavigation />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Mentor Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your courses and track student progress</p>
            </div>
            <Button
              variant="default"
              size="lg"
              iconName="Plus"
              iconPosition="left"
              onClick={handleCreateCourse}
            >
              Create New Course
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <CourseStatsCard
              icon="BookOpen"
              label="Total Courses"
              value={stats?.totalCourses}
              trend="up"
              trendValue="+2 this month"
              color="primary"
            />
            <CourseStatsCard
              icon="Users"
              label="Students Taught"
              value={stats?.totalStudents}
              trend="up"
              trendValue="+15 this week"
              color="success"
            />
            <CourseStatsCard
              icon="TrendingUp"
              label="Avg. Completion"
              value={`${stats?.avgCompletion}%`}
              trend="up"
              trendValue="+5.2%"
              color="accent"
            />
            <CourseStatsCard
              icon="Activity"
              label="Active Courses"
              value={stats?.activeCourses}
              trend="neutral"
              trendValue=""
              color="warning"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg elevation-1 overflow-hidden">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">My Courses</h2>
                    <div className="flex items-center space-x-2">
                      <Icon name="BookOpen" size={20} color="var(--color-primary)" />
                      <span className="text-sm text-muted-foreground">{courses?.length} courses</span>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Course
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Created
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Students
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Completion
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-card divide-y divide-border">
                      {courses?.map(course => (
                        <CourseTableRow
                          key={course?.id}
                          course={course}
                          onEdit={handleEditCourse}
                          onViewAnalytics={handleViewAnalytics}
                          onManageStudents={handleManageStudents}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="lg:hidden p-4 space-y-4">
                  {courses?.map(course => (
                    <MobileCourseCard
                      key={course?.id}
                      course={course}
                      onEdit={handleEditCourse}
                      onViewAnalytics={handleViewAnalytics}
                      onManageStudents={handleManageStudents}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <RecentActivityFeed activities={recentActivities} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 elevation-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
              <Icon name="Zap" size={20} color="var(--color-warning)" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                fullWidth
                iconName="Plus"
                iconPosition="left"
                onClick={handleCreateCourse}
              >
                Create Course
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="Users"
                iconPosition="left"
                onClick={() => navigate('/student-management')}
              >
                View All Students
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="BarChart3"
                iconPosition="left"
                onClick={() => handleViewAnalytics(courses?.[0]?.id)}
              >
                View Analytics
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="Download"
                iconPosition="left"
              >
                Export Reports
              </Button>
            </div>
          </div>
        </main>

        <StudentManagementModal
          isOpen={isStudentModalOpen}
          onClose={() => setIsStudentModalOpen(false)}
          courseId={selectedCourse?.id}
          courseName={selectedCourse?.title}
        />
      </div>
    </AuthenticationGuard>
  );
};

export default MentorDashboard;