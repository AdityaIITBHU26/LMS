// import React, { useEffect, useState } from 'react';
// import { Navigate, useLocation } from 'react-router-dom';

// const AuthenticationGuard = ({ children, requiredRole }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(null);
//   const [userRole, setUserRole] = useState(null);
//   const location = useLocation();

//   useEffect(() => {
//     const checkAuth = () => {
//       const token = localStorage.getItem('authToken');
//       const role = localStorage.getItem('userRole');

//       if (!token) {
//         setIsAuthenticated(false);
//         return;
//       }

//       try {
//         const tokenData = JSON.parse(atob(token?.split('.')?.[1]));
//         const isExpired = tokenData?.exp * 1000 < Date.now();

//         if (isExpired) {
//           localStorage.removeItem('authToken');
//           localStorage.removeItem('userRole');
//           setIsAuthenticated(false);
//           return;
//         }

//         setIsAuthenticated(true);
//         setUserRole(role);
//       } catch (error) {
//         localStorage.removeItem('authToken');
//         localStorage.removeItem('userRole');
//         setIsAuthenticated(false);
//       }
//     };

//     checkAuth();

//     const interval = setInterval(checkAuth, 60000);

//     return () => clearInterval(interval);
//   }, []);

//   if (isAuthenticated === null) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-background">
//         <div className="text-center space-y-4">
//           <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
//           <p className="text-muted-foreground">Verifying authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login-and-registration" state={{ from: location }} replace />;
//   }

//   if (requiredRole && userRole !== requiredRole) {
//     const redirectPath = userRole === 'student' ?'/student-dashboard' 
//       : userRole === 'mentor' ?'/mentor-dashboard' :'/admin-panel';
    
//     return <Navigate to={redirectPath} replace />;
//   }

//   return <>{children}</>;
// };

// export default AuthenticationGuard;
import { Navigate } from "react-router-dom";

const AuthenticationGuard = ({ children, requiredRole }) => {
  const token = localStorage.getItem("authToken");
  const role = localStorage.getItem("userRole");

  // Not logged in
  if (!token || !role) {
    return <Navigate to="/" replace />;
  }

  // Role mismatch
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/not-found" replace />;
  }

  return children;
};

export default AuthenticationGuard;
