// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Input from '../../../components/ui/Input';
// import Button from '../../../components/ui/Button';
// import { Checkbox } from '../../../components/ui/Checkbox';
// import Icon from '../../../components/AppIcon';

// const LoginForm = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false
//   });
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [authError, setAuthError] = useState('');

//   const mockCredentials = {
//     student: { email: 'student@internlms.com', password: 'Student@123', role: 'student' },
//     mentor: { email: 'mentor@internlms.com', password: 'Mentor@123', role: 'mentor' },
//     admin: { email: 'admin@internlms.com', password: 'Admin@123', role: 'admin' }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData?.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     if (!formData?.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData?.password?.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors)?.length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e?.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//     if (errors?.[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//     if (authError) setAuthError('');
//   };

//   const handleSubmit = async (e) => {
//     e?.preventDefault();
//     setAuthError('');

//     if (!validateForm()) return;

//     setIsLoading(true);

//     setTimeout(() => {
//       const matchedUser = Object.values(mockCredentials)?.find(
//         cred => cred?.email === formData?.email && cred?.password === formData?.password
//       );

//       if (matchedUser) {
//         const mockToken = btoa(JSON.stringify({
//           email: formData?.email,
//           role: matchedUser?.role,
//           exp: Math.floor(Date.now() / 1000) + (3600 * 24)
//         }));

//         localStorage.setItem('authToken', mockToken);
//         localStorage.setItem('userRole', matchedUser?.role);

//         // const redirectPath = matchedUser?.role === 'student' ?'/student-dashboard' 
//         //   : matchedUser?.role === 'mentor' ?'/mentor-dashboard' :'/admin-panel';

//         // navigate(redirectPath);
//         const redirectPath =
//         matchedUser.role === 'student'
//           ? '/student-dashboard'
//           : matchedUser.role === 'mentor'
//           ? '/mentor-dashboard'
//           : '/admin-panel';
//         navigate(redirectPath, { replace: true });
//       } else {
//         setAuthError('Invalid email or password. Please check your credentials and try again.');
//       }

//       setIsLoading(false);
//     }, 1500);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       {authError && (
//         <div className="flex items-start space-x-3 p-4 bg-destructive/10 border border-destructive/20 rounded-md animate-fade-in">
//           <Icon name="AlertCircle" size={20} color="var(--color-destructive)" className="flex-shrink-0 mt-0.5" />
//           <p className="text-sm text-destructive">{authError}</p>
//         </div>
//       )}
//       <Input
//         label="Email Address"
//         type="email"
//         name="email"
//         placeholder="Enter your email"
//         value={formData?.email}
//         onChange={handleChange}
//         error={errors?.email}
//         required
//         disabled={isLoading}
//       />
//       <Input
//         label="Password"
//         type="password"
//         name="password"
//         placeholder="Enter your password"
//         value={formData?.password}
//         onChange={handleChange}
//         error={errors?.password}
//         required
//         disabled={isLoading}
//       />
//       <div className="flex items-center justify-between">
//         <Checkbox
//           label="Remember me"
//           name="rememberMe"
//           checked={formData?.rememberMe}
//           onChange={handleChange}
//           disabled={isLoading}
//         />
//         <button
//           type="button"
//           className="text-sm text-primary hover:text-primary/80 transition-micro focus-ring rounded px-2 py-1"
//           disabled={isLoading}
//         >
//           Forgot Password?
//         </button>
//       </div>
//       <Button
//         type="submit"
//         variant="default"
//         fullWidth
//         loading={isLoading}
//         iconName="LogIn"
//         iconPosition="right"
//       >
//         Sign In
//       </Button>
//     </form>
//   );
// };

// export default LoginForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { Checkbox } from "../../../components/ui/Checkbox";
import Icon from "../../../components/AppIcon";

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const users = [
    { email: "student@internlms.com", password: "Student@123", role: "student" },
    { email: "mentor@internlms.com", password: "Mentor@123", role: "mentor" },
    { email: "admin@internlms.com", password: "Admin@123", role: "admin" }
  ];

  const validate = () => {
    const e = {};
    if (!formData.email) e.email = "Email required";
    if (!formData.password) e.password = "Password required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value
    }));
    setAuthError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    setTimeout(() => {
      const user = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (!user) {
        setAuthError("Invalid email or password");
        setIsLoading(false);
        return;
      }

      const token = btoa(
        JSON.stringify({
          email: user.email,
          role: user.role,
          exp: Date.now() + 86400000
        })
      );

      localStorage.setItem("authToken", token);
      localStorage.setItem("userRole", user.role);

      const redirect =
        user.role === "student"
          ? "/student-dashboard"
          : user.role === "mentor"
          ? "/mentor-dashboard"
          : "/admin-panel";

      navigate(redirect, { replace: true });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {authError && (
        <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded">
          <Icon name="AlertCircle" size={18} />
          <span>{authError}</span>
        </div>
      )}

      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
      />

      <div className="flex justify-between items-center">
        <Checkbox
          name="rememberMe"
          label="Remember me"
          checked={formData.rememberMe}
          onChange={handleChange}
        />
      </div>

      <Button
        type="submit"
        fullWidth
        loading={isLoading}
        iconName="LogIn"
        iconPosition="right"
      >
        Sign In
      </Button>
    </form>
  );
};

export default LoginForm;
