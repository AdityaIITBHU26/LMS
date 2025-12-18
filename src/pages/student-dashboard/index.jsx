import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import RoleNavigation from '../../components/ui/RoleNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import CourseCard from './components/CourseCard';
import StatisticsPanel from './components/StatisticsPanel';
import WelcomeBanner from './components/WelcomeBanner';
import EmptyState from './components/EmptyState';
import Icon from '../../components/AppIcon';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = () => {
      const mockStudentName = 'Sarah Johnson';

      const mockCourses = [
      {
        id: 1,
        title: 'Introduction to Web Development',
        description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites from scratch.',
        instructor: 'Dr. Michael Chen',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1781d3c80-1765361009749.png",
        imageAlt: 'Modern laptop displaying colorful code editor with HTML and CSS syntax on dark background',
        progress: 65,
        completedChapters: 13,
        totalChapters: 20,
        nextChapterId: 14,
        duration: '8 weeks'
      },
      {
        id: 2,
        title: 'Advanced React Development',
        description: 'Master React hooks, context API, and state management with Redux for building scalable applications.',
        instructor: 'Prof. Emily Rodriguez',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd7e25d2-1764751416114.png",
        imageAlt: 'Computer screen showing React component code with blue and white syntax highlighting',
        progress: 100,
        completedChapters: 15,
        totalChapters: 15,
        nextChapterId: null,
        duration: '6 weeks'
      },
      {
        id: 3,
        title: 'Database Design & SQL',
        description: 'Understand relational database concepts, SQL queries, and database optimization techniques.',
        instructor: 'Dr. James Wilson',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bff0cc1b-1764677600001.png",
        imageAlt: 'Database schema diagram with connected tables and relationships on white background',
        progress: 30,
        completedChapters: 6,
        totalChapters: 20,
        nextChapterId: 7,
        duration: '10 weeks'
      },
      {
        id: 4,
        title: 'UI/UX Design Principles',
        description: 'Create user-centered designs with modern design tools and principles for web and mobile applications.',
        instructor: 'Sarah Martinez',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_15d0b73e0-1764764623950.png",
        imageAlt: 'Designer workspace with color swatches, wireframe sketches, and digital tablet showing UI mockups',
        progress: 45,
        completedChapters: 9,
        totalChapters: 20,
        nextChapterId: 10,
        duration: '7 weeks'
      }];


      const mockStatistics = {
        totalCourses: 4,
        completedCourses: 1,
        inProgressCourses: 3,
        overallProgress: 60,
        currentChapter: {
          courseName: 'Introduction to Web Development',
          chapterName: 'Chapter 14: JavaScript ES6 Features',
          progress: 65
        },
        achievements: [
        {
          id: 1,
          title: 'Completed Advanced React Development',
          date: '12/15/2025'
        },
        {
          id: 2,
          title: 'Reached 50% in UI/UX Design',
          date: '12/10/2025'
        }]

      };

      setStudentName(mockStudentName);
      setCourses(mockCourses);
      setStatistics(mockStatistics);
      setLoading(false);
    };

    setTimeout(fetchDashboardData, 800);
  }, []);

  if (loading) {
    return (
      <AuthenticationGuard requiredRole="student">
        <div className="flex items-center justify-center min-h-screen bg-background">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading your dashboard...</p>
          </div>
        </div>
      </AuthenticationGuard>);

  }

  return (
    <AuthenticationGuard requiredRole="student">
      <Helmet>
        <title>Student Dashboard - InternLMS</title>
        <meta name="description" content="Access your assigned courses, track learning progress, and download certificates on your personalized student dashboard." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <RoleNavigation />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <BreadcrumbNavigation />

          <WelcomeBanner studentName={studentName} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-foreground">My Courses</h2>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="BookOpen" size={16} color="var(--color-muted-foreground)" />
                  <span>{courses?.length} {courses?.length === 1 ? 'course' : 'courses'}</span>
                </div>
              </div>

              {courses?.length === 0 ?
              <EmptyState /> :

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses?.map((course) =>
                <CourseCard key={course?.id} course={course} />
                )}
                </div>
              }
            </div>

            <div className="lg:col-span-1">
              {statistics && <StatisticsPanel statistics={statistics} />}
            </div>
          </div>

          <div className="mt-8 bg-card border border-border rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={24} color="var(--color-warning)" />
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Learning Tips</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span>Complete chapters sequentially to unlock new content and maintain learning flow</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span>Download your certificate immediately after completing 100% of course chapters</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span>Track your progress regularly to stay motivated and meet your learning goals</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthenticationGuard>);

};

export default StudentDashboard;