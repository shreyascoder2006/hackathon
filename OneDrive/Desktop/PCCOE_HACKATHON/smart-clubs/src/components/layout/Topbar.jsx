import { useState } from 'react';
import { Search, Bell, User, LogOut, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../ui/Avatar';

export default function Topbar({ onMenuToggle, notifications = [] }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="h-16 bg-white bg-opacity-5 border-b border-muted-border px-6 flex items-center justify-between sticky top-0 z-40 backdrop-blur-sm">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5 text-text-primary" />
        </button>
        
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-primary opacity-50" />
          <input
            type="text"
            placeholder="Search events, clubs..."
            className="pl-10 pr-4 py-2 w-64 lg:w-80 bg-white bg-opacity-5 border border-muted-border rounded-lg text-text-primary placeholder-text-primary placeholder-opacity-50 focus:outline-none focus:ring-2 focus:ring-accent-teal"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-text-primary" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent-coral rounded-full"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 card-dark shadow-soft-lg animate-slide-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-text-primary">Notifications</h3>
                <span className="text-sm text-accent-teal">{unreadCount} new</span>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {notifications.slice(0, 5).map(notification => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg ${
                      notification.read ? 'bg-white bg-opacity-5' : 'bg-accent-teal bg-opacity-10'
                    }`}
                  >
                    <p className="text-sm font-medium text-text-primary">{notification.title}</p>
                    <p className="text-xs text-text-primary opacity-70 mt-1">{notification.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
            aria-label="Profile menu"
          >
            <Avatar alt="Admin User" size="sm" emoji="👤" />
            <span className="text-sm font-medium text-text-primary hidden md:block">Admin</span>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 card-dark shadow-soft-lg animate-slide-in">
              <button
                onClick={() => navigate('/admin/roles')}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white hover:bg-opacity-5 rounded-lg transition-colors text-left"
              >
                <User className="w-4 h-4 text-text-primary" />
                <span className="text-sm text-text-primary">Switch Role</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white hover:bg-opacity-5 rounded-lg transition-colors text-left text-accent-coral"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
