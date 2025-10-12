import { useNavigate } from 'react-router-dom';
import { GraduationCap, Shield } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-4">
            Smart Clubs Portal
          </h1>
          <p className="text-xl text-text-primary opacity-80">
            Manage clubs and events with ease
          </p>
        </div>

        {/* Login Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Student Login */}
          <button
            onClick={() => navigate('/student/login')}
            className="group relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-accent-teal to-accent-violet hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-accent-teal focus:ring-offset-4 focus:ring-offset-bg-primary"
          >
            <div className="relative z-10 text-left">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">
                Student Login
              </h2>
              <p className="text-white opacity-90 text-lg">
                Discover events, join clubs, and participate in activities
              </p>
              <div className="mt-6 flex items-center gap-2 text-white font-medium">
                <span>Continue as Student</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
          </button>

          {/* Admin Login */}
          <button
            onClick={() => navigate('/admin/login')}
            className="group relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-accent-gold to-accent-coral hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-accent-gold focus:ring-offset-4 focus:ring-offset-bg-primary"
          >
            <div className="relative z-10 text-left">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">
                Admin Login
              </h2>
              <p className="text-white opacity-90 text-lg">
                Manage events, approve requests, and oversee operations
              </p>
              <div className="mt-6 flex items-center gap-2 text-white font-medium">
                <span>Continue as Admin</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-text-primary opacity-60">
            © 2025 Smart Clubs Portal. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
