import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Users,
  DollarSign,
  FileText,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function Sidebar({ role = 'chairperson', isOpen, onClose }) {
  const [collapsed, setCollapsed] = useState(false);

  const roleMenus = {
    chairperson: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard/chairperson' },
      { icon: Calendar, label: 'Events', path: '/admin/events' },
      { icon: Users, label: 'Members', path: '/admin/members' },
      { icon: DollarSign, label: 'Sponsorships', path: '/admin/sponsorships' },
      { icon: FileText, label: 'Reports', path: '/admin/reports' },
      { icon: Award, label: 'Certificates', path: '/admin/certificates' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ],
    treasurer: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard/treasurer' },
      { icon: DollarSign, label: 'Finance', path: '/admin/finance' },
      { icon: FileText, label: 'Budget', path: '/admin/budget' },
      { icon: Calendar, label: 'Events', path: '/admin/events' },
    ],
    faculty: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard/faculty' },
      { icon: Calendar, label: 'Events', path: '/admin/events' },
      { icon: Users, label: 'Students', path: '/admin/students' },
      { icon: FileText, label: 'Reports', path: '/admin/reports' },
    ],
    coordinator: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard/coordinator' },
      { icon: Calendar, label: 'Events', path: '/admin/events' },
      { icon: Users, label: 'Participants', path: '/admin/participants' },
      { icon: Award, label: 'Attendance', path: '/admin/attendance' },
    ],
  };

  const menuItems = roleMenus[role] || roleMenus.chairperson;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white bg-opacity-5 border-r border-muted-border
          transition-all duration-300 z-50
          ${collapsed ? 'w-20' : 'w-64'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-muted-border">
            {!collapsed && (
              <h1 className="text-xl font-bold text-text-primary">
                Smart Clubs
              </h1>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors hidden lg:block"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="w-5 h-5 text-text-primary" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-text-primary" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-6 px-3">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-accent-teal text-white'
                        : 'text-text-primary hover:bg-white hover:bg-opacity-10'
                    } ${collapsed ? 'justify-center' : ''}`
                  }
                  title={collapsed ? item.label : ''}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>

          {/* Role badge */}
          {!collapsed && (
            <div className="p-4 border-t border-muted-border">
              <div className="bg-gradient-to-r from-accent-teal to-accent-violet p-3 rounded-lg">
                <p className="text-xs text-white opacity-80">Current Role</p>
                <p className="text-sm font-semibold text-white capitalize">{role}</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
