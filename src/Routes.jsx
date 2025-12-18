// import React from "react";
// import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
// import ScrollToTop from "components/ScrollToTop";
// import ErrorBoundary from "components/ErrorBoundary";
// import NotFound from "pages/NotFound";
// import AdminPanel from './pages/admin-panel';
// import MentorDashboard from './pages/mentor-dashboard';
// import LoginAndRegistration from './pages/login-and-registration';
// import StudentDashboard from './pages/student-dashboard';
// import CourseViewer from './pages/course-viewer';
// import CertificateDownload from './pages/certificate-download';

// const Routes = () => {
//   return (
//     <BrowserRouter>
//       <ErrorBoundary>
//       <ScrollToTop />
//       <RouterRoutes>
//         {/* Define your route here */}
//         <Route path="/" element={<LoginAndRegistration />} />
//         <Route path="/admin-panel" element={<AdminPanel />} />
//         <Route path="/mentor-dashboard" element={<MentorDashboard />} />
//         <Route path="/login-and-registration" element={<LoginAndRegistration />} />
//         <Route path="/student-dashboard" element={<StudentDashboard />} />
//         <Route path="/course-viewer" element={<CourseViewer />} />
//         <Route path="/certificate-download" element={<CertificateDownload />} />
//         <Route path="*" element={<NotFound />} />
//       </RouterRoutes>
//       </ErrorBoundary>
//     </BrowserRouter>
//   );
// };

// export default Routes;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";

import LoginAndRegistration from "./pages/login-and-registration";
import StudentDashboard from "./pages/student-dashboard";
import MentorDashboard from "./pages/mentor-dashboard";
import AdminPanel from "./pages/admin-panel";
import CourseViewer from "./pages/course-viewer";
import CertificateDownload from "./pages/certificate-download";
import NotFound from "./pages/NotFound";

import AuthenticationGuard from "./components/ui/AuthenticationGuard";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LoginAndRegistration />} />

          <Route
            path="/student-dashboard"
            element={
              <AuthenticationGuard requiredRole="student">
                <StudentDashboard />
              </AuthenticationGuard>
            }
          />

          <Route
            path="/mentor-dashboard"
            element={
              <AuthenticationGuard requiredRole="mentor">
                <MentorDashboard />
              </AuthenticationGuard>
            }
          />

          <Route
            path="/admin-panel"
            element={
              <AuthenticationGuard requiredRole="admin">
                <AdminPanel />
              </AuthenticationGuard>
            }
          />

          <Route
            path="/course-viewer"
            element={
              <AuthenticationGuard requiredRole="student">
                <CourseViewer />
              </AuthenticationGuard>
            }
          />

          <Route
            path="/certificate-download"
            element={
              <AuthenticationGuard requiredRole="student">
                <CertificateDownload />
              </AuthenticationGuard>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default AppRoutes;

