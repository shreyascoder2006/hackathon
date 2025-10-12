import { useNavigate } from 'react-router-dom';
import { Crown, DollarSign, GraduationCap, Users, ArrowLeft } from 'lucide-react';

export default function RoleTokens() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'chairperson',
      name: 'Chairperson',
      description: 'Full access to all club operations and decisions',
      icon: Crown,
      gradient: 'from-accent-gold to-accent-coral',
      path: '/admin/dashboard/chairperson',
    },
    {
      id: 'treasurer',
      name: 'Treasurer',
      description: 'Manage finances, budgets, and sponsorships',
      icon: DollarSign,
      gradient: 'from-accent-teal to-accent-violet',
      path: '/admin/dashboard/treasurer',
    },
    {
      id: 'faculty',
      name: 'Faculty Mentor',
      description: 'Oversee student activities and provide guidance',
      icon: GraduationCap,
      gradient: 'from-accent-violet to-accent-coral',
      path: '/admin/dashboard/faculty',
    },
    {
      id: 'coordinator',
      name: 'Coordinator',
      description: 'Coordinate events and manage participants',
      icon: Users,
      gradient: 'from-accent-coral to-accent-gold',
      path: '/admin/dashboard/coordinator',
    },
  ];

  const handleRoleSelect = (role) => {
    localStorage.setItem('currentRole', role.id);
    navigate(role.path);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Back button */}
        <button
          onClick={() => navigate('/admin/login')}
          className="flex items-center gap-2 text-text-primary opacity-80 hover:opacity-100 mb-8 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Select Your Role
          </h1>
          <p className="text-xl text-text-primary opacity-80">
            Choose a role to access the corresponding dashboard
          </p>
        </div>

        {/* Role Tokens Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => handleRoleSelect(role)}
              className="group relative overflow-hidden rounded-2xl p-8 bg-white bg-opacity-5 border-2 border-muted-border hover:border-accent-teal hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-accent-teal focus:ring-offset-4 focus:ring-offset-bg-primary text-left"
              aria-label={`Select ${role.name} role`}
            >
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${role.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <role.icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-text-primary mb-3">
                  {role.name}
                </h2>
                <p className="text-text-primary opacity-80">
                  {role.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-accent-teal font-medium">
                  <span>Access Dashboard</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
              
              {/* Decorative gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
            </button>
          ))}
        </div>

        {/* Info */}
        <div className="mt-12 text-center">
          <p className="text-text-primary opacity-60 text-sm">
            You can switch between roles at any time from the dashboard
          </p>
        </div>
      </div>
    </div>
  );
}
