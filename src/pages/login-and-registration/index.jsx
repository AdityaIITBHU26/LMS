import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';
import CredentialsInfo from './components/CredentialsInfo';

const LoginAndRegistration = () => {
  const [activeTab, setActiveTab] = useState('login');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole');

    if (token && role) {
      const redirectPath = role === 'student' ? '/student-dashboard' :
      role === 'mentor' ? '/mentor-dashboard' : '/admin-panel';
      navigate(redirectPath);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl">
                <Icon name="GraduationCap" size={32} color="var(--color-primary)" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">InternLMS</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Empowering learners through structured, role-based education with sequential progression and automated certification.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl elevation-3">
            <Image
              src="https://img.rocket.new/generatedImages/rocket_gen_img_12eb8803b-1765028183198.png"
              alt="Diverse group of young professionals collaborating on laptops in modern office space with natural lighting and contemporary furniture"
              className="w-full h-96 object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent flex items-end p-8">
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-white">Learn at Your Own Pace</h3>
                <p className="text-white/90">Track progress, earn certificates, and advance your career</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-card border border-border rounded-lg text-center space-y-2">
              <Icon name="Users" size={24} color="var(--color-primary)" className="mx-auto" />
              <p className="text-2xl font-bold text-foreground">10K+</p>
              <p className="text-xs text-muted-foreground">Active Learners</p>
            </div>
            <div className="p-4 bg-card border border-border rounded-lg text-center space-y-2">
              <Icon name="BookOpen" size={24} color="var(--color-accent)" className="mx-auto" />
              <p className="text-2xl font-bold text-foreground">500+</p>
              <p className="text-xs text-muted-foreground">Courses Available</p>
            </div>
            <div className="p-4 bg-card border border-border rounded-lg text-center space-y-2">
              <Icon name="Award" size={24} color="var(--color-warning)" className="mx-auto" />
              <p className="text-2xl font-bold text-foreground">95%</p>
              <p className="text-xs text-muted-foreground">Completion Rate</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto lg:mx-0">
          <div className="bg-card border border-border rounded-2xl shadow-xl elevation-3 p-8">
            <div className="lg:hidden mb-8 text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                  <Icon name="GraduationCap" size={28} color="var(--color-primary)" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">InternLMS</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                Your gateway to structured learning and professional growth
              </p>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {activeTab === 'login' ? 'Welcome Back' : 'Get Started'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {activeTab === 'login' ? 'Sign in to continue your learning journey' : 'Create your account to start learning today'}
              </p>
            </div>

            <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'login' ? <LoginForm /> : <RegistrationForm />}

            <CredentialsInfo />
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to our{' '}
              <button className="text-primary hover:text-primary/80 transition-micro focus-ring rounded px-1">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="text-primary hover:text-primary/80 transition-micro focus-ring rounded px-1">
                Privacy Policy
              </button>
            </p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-full shadow-lg text-xs text-muted-foreground">
        <Icon name="Shield" size={14} color="var(--color-success)" />
        <span>Secure SSL Connection</span>
      </div>
    </div>);

};

export default LoginAndRegistration;