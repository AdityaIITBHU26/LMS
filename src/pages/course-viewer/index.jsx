import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import RoleNavigation from '../../components/ui/RoleNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import CourseHeader from './components/CourseHeader';
import ChapterSidebar from './components/ChapterSidebar';
import ChapterContent from './components/ChapterContent';
import ChapterNavigation from './components/ChapterNavigation';
import Icon from '../../components/AppIcon';

const CourseViewer = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseId = searchParams?.get('courseId');

  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [currentChapterId, setCurrentChapterId] = useState(null);
  const [completedChapters, setCompletedChapters] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!courseId) {
      navigate('/student-dashboard');
      return;
    }

    const mockCourse = {
      id: courseId,
      title: "Full Stack Web Development Bootcamp",
      instructor: "Dr. Sarah Johnson",
      thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1f78e47f3-1764895248616.png",
      thumbnailAlt: "Modern laptop displaying colorful code editor with multiple programming languages on dark desk with coffee cup",
      description: "Master modern web development from frontend to backend with hands-on projects and real-world applications.",
      totalChapters: 5,
      duration: "12 weeks"
    };

    const mockChapters = [
    {
      id: 1,
      order: 1,
      title: "Introduction to Web Development",
      description: "Learn the fundamentals of web development, including HTML, CSS, and the basics of how the web works. Understand client-server architecture and modern development workflows.",
      duration: "45 min",
      type: "Video + Reading",
      image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3",
      imageAlt: "Close-up view of HTML and CSS code on computer screen showing colorful syntax highlighting with web development tags",
      videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE",
      objectives: [
      "Understand the structure of web pages using HTML5",
      "Style web pages with CSS3 and modern layout techniques",
      "Learn about responsive design principles",
      "Set up a professional development environment"],

      content: `Welcome to the world of web development! In this chapter, we'll explore the foundational technologies that power the modern web.\n\nHTML (HyperText Markup Language) is the backbone of every website. It provides the structure and semantic meaning to web content. You'll learn how to create well-structured documents using semantic HTML5 elements.\n\nCSS (Cascading Style Sheets) brings your HTML to life with colors, layouts, and animations. We'll cover modern CSS techniques including Flexbox and Grid for creating responsive layouts.\n\nBy the end of this chapter, you'll be able to create beautiful, responsive web pages from scratch.`
    },
    {
      id: 2,
      order: 2,
      title: "JavaScript Fundamentals",
      description: "Dive deep into JavaScript programming language. Master variables, functions, objects, arrays, and modern ES6+ features that form the foundation of interactive web applications.",
      duration: "60 min",
      type: "Video + Exercises",
      image: "https://images.unsplash.com/photo-1685558557599-625cfa1ea1cc",
      imageAlt: "JavaScript code snippet on dark background showing function declarations and modern ES6 syntax with colorful highlighting",
      videoUrl: "https://www.youtube.com/embed/W6NZfCO5SIk",
      objectives: [
      "Master JavaScript syntax and data types",
      "Understand functions and scope",
      "Work with arrays and objects effectively",
      "Learn ES6+ modern JavaScript features"],

      content: `JavaScript is the programming language of the web. It enables interactivity and dynamic behavior in web applications.\n\nIn this chapter, we'll cover:\n- Variables and data types (let, const, var)\n- Functions and arrow functions\n- Objects and arrays\n- Control flow and loops\n- Modern ES6+ features like destructuring, spread operator, and template literals\n\nYou'll practice these concepts through hands-on coding exercises that build real-world functionality.`
    },
    {
      id: 3,
      order: 3,
      title: "React Framework Basics",
      description: "Build modern user interfaces with React. Learn components, props, state management, hooks, and how to create dynamic, interactive web applications using the most popular frontend framework.",
      duration: "75 min",
      type: "Video + Project",
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd7e25d2-1764751416114.png",
      imageAlt: "React logo and component code structure displayed on computer monitor with blue lighting showing JSX syntax",
      videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0",
      objectives: [
      "Understand React component architecture",
      "Master props and state management",
      "Use React Hooks effectively",
      "Build reusable UI components"],

      content: `React revolutionized frontend development with its component-based architecture and virtual DOM.\n\nKey concepts covered:\n- Functional components and JSX\n- Props for component communication\n- State management with useState\n- Side effects with useEffect\n- Component lifecycle and best practices\n\nYou'll build a complete React application that demonstrates these concepts in action.`
    },
    {
      id: 4,
      order: 4,
      title: "Backend Development with Node.js",
      description: "Create powerful server-side applications with Node.js and Express. Learn RESTful API design, database integration, authentication, and how to build scalable backend systems.",
      duration: "90 min",
      type: "Video + API Project",
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_153fb131f-1765864438603.png",
      imageAlt: "Node.js server code on dark screen showing Express.js routing and API endpoint definitions with green terminal output",
      videoUrl: "https://www.youtube.com/embed/Oe421EPjeBE",
      objectives: [
      "Set up Node.js and Express servers",
      "Design and implement RESTful APIs",
      "Connect to databases (MongoDB/PostgreSQL)",
      "Implement authentication and authorization"],

      content: `Backend development is where your application's logic and data management happen.\n\nIn this comprehensive chapter:\n- Setting up Express.js servers\n- Creating RESTful API endpoints\n- Database design and integration\n- User authentication with JWT\n- Error handling and validation\n- Security best practices\n\nYou'll build a complete backend API that powers a full-stack application.`
    },
    {
      id: 5,
      order: 5,
      title: "Full Stack Integration & Deployment",
      description: "Bring everything together by connecting your React frontend with Node.js backend. Learn deployment strategies, CI/CD pipelines, and how to launch your application to production.",
      duration: "120 min",
      type: "Project + Deployment",
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_14ec62168-1764737655576.png",
      imageAlt: "Full stack application architecture diagram on screen showing frontend, backend, and database connections with deployment pipeline",
      videoUrl: "https://www.youtube.com/embed/l134cBAJCuc",
      objectives: [
      "Connect frontend and backend applications",
      "Implement state management across the stack",
      "Deploy applications to cloud platforms",
      "Set up CI/CD pipelines"],

      content: `The final chapter brings together everything you've learned into a complete full-stack application.\n\nTopics covered:\n- Frontend-backend integration\n- State management with Redux/Context\n- Environment configuration\n- Deployment to Heroku/Vercel/AWS\n- Continuous Integration and Deployment\n- Performance optimization\n- Monitoring and maintenance\n\nYou'll deploy a production-ready full-stack application and receive your completion certificate!`
    }];


    const storedProgress = localStorage.getItem(`course_${courseId}_progress`);
    const completed = storedProgress ? JSON.parse(storedProgress) : [1];

    setCourse(mockCourse);
    setChapters(mockChapters);
    setCompletedChapters(completed);
    setCurrentChapterId(mockChapters?.[0]?.id);
    setIsLoading(false);
  }, [courseId, navigate]);

  const handleChapterSelect = (chapterId) => {
    const chapter = chapters?.find((ch) => ch?.id === chapterId);
    if (!chapter) return;

    const previousChapters = chapters?.filter((ch) => ch?.order < chapter?.order);
    const allPreviousCompleted = previousChapters?.every((ch) => completedChapters?.includes(ch?.id));

    if (allPreviousCompleted || chapter?.order === 1) {
      setCurrentChapterId(chapterId);
      setIsSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMarkComplete = () => {
    if (!completedChapters?.includes(currentChapterId)) {
      const updatedCompleted = [...completedChapters, currentChapterId];
      setCompletedChapters(updatedCompleted);
      localStorage.setItem(`course_${courseId}_progress`, JSON.stringify(updatedCompleted));

      if (updatedCompleted?.length === chapters?.length) {
        setTimeout(() => {
          const confirmNavigate = window.confirm('Congratulations! You have completed the course. Would you like to download your certificate?');
          if (confirmNavigate) {
            navigate('/certificate-download');
          }
        }, 500);
      }
    }
  };

  const currentChapter = chapters?.find((ch) => ch?.id === currentChapterId);
  const isCurrentCompleted = completedChapters?.includes(currentChapterId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading course content...</p>
        </div>
      </div>);

  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center space-y-4">
          <Icon name="AlertCircle" size={48} color="var(--color-destructive)" />
          <h2 className="text-xl font-semibold text-foreground">Course Not Found</h2>
          <p className="text-muted-foreground">The requested course could not be loaded.</p>
          <button
            onClick={() => navigate('/student-dashboard')}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-micro focus-ring">

            Return to Dashboard
          </button>
        </div>
      </div>);

  }

  return (
    <AuthenticationGuard requiredRole="student">
      <div className="min-h-screen bg-background">
        <RoleNavigation />
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className="flex-1 flex flex-col overflow-hidden">
            <CourseHeader
              course={course}
              onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />


            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6">
                <BreadcrumbNavigation />
                
                <ChapterContent
                  chapter={currentChapter}
                  onMarkComplete={handleMarkComplete}
                  isCompleted={isCurrentCompleted} />

              </div>
            </div>

            <ChapterNavigation
              chapters={chapters}
              currentChapterId={currentChapterId}
              completedChapters={completedChapters}
              onNavigate={handleChapterSelect} />

          </div>

          <ChapterSidebar
            chapters={chapters}
            currentChapterId={currentChapterId}
            completedChapters={completedChapters}
            onChapterSelect={handleChapterSelect}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)} />

        </div>
      </div>
    </AuthenticationGuard>);

};

export default CourseViewer;