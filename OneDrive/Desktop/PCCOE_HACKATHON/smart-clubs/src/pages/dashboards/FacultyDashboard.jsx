import { useState, useEffect } from 'react';
import { Calendar, Users, CheckCircle, Clock } from 'lucide-react';
import dayjs from 'dayjs';
import { adminApi } from '../../api/mockApi';
import BentoCard from '../../components/ui/BentoCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function FacultyDashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, eventsRes] = await Promise.all([
          adminApi.getStats(),
          adminApi.getEvents(),
        ]);

        setStats(statsRes.data);
        setEvents(eventsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen text-text-primary">Loading...</div>;
  }

  const upcomingEvents = events.filter(e => dayjs(e.date).isAfter(dayjs()) && e.status === 'approved');
  const pendingApprovals = events.filter(e => e.status === 'pending');

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Faculty Mentor Dashboard</h1>
        <p className="text-text-primary opacity-80">Oversee student activities and provide guidance</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Events</p>
              <h3 className="text-2xl font-bold text-gray-900">{events.length}</h3>
            </div>
            <div className="p-3 bg-accent-teal bg-opacity-10 rounded-lg">
              <Calendar className="w-6 h-6 text-accent-teal" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Students</p>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalMembers}</h3>
            </div>
            <div className="p-3 bg-accent-violet bg-opacity-10 rounded-lg">
              <Users className="w-6 h-6 text-accent-violet" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Upcoming Events</p>
              <h3 className="text-2xl font-bold text-gray-900">{upcomingEvents.length}</h3>
            </div>
            <div className="p-3 bg-accent-gold bg-opacity-10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-accent-gold" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Review</p>
              <h3 className="text-2xl font-bold text-gray-900">{pendingApprovals.length}</h3>
            </div>
            <div className="p-3 bg-accent-coral bg-opacity-10 rounded-lg">
              <Clock className="w-6 h-6 text-accent-coral" />
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Event Timeline */}
      <BentoCard className="col-span-full">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Activity Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.timeline}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="events" stroke="#0ea5a4" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </BentoCard>

      {/* Pending Approvals */}
      <BentoCard>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Events Pending Approval</h3>
        <div className="space-y-3">
          {pendingApprovals.slice(0, 5).map((event) => (
            <div key={event.id} className="p-4 bg-white bg-opacity-50 rounded-lg border border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {dayjs(event.date).format('MMM D, YYYY')} • {event.location}
                  </p>
                  <p className="text-sm text-gray-600">Organized by: {event.organizer}</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                  Pending
                </span>
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* Upcoming Events */}
      <BentoCard>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Approved Events</h3>
        <div className="space-y-3">
          {upcomingEvents.slice(0, 5).map((event) => (
            <div key={event.id} className="p-4 bg-white bg-opacity-50 rounded-lg border border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {dayjs(event.date).format('MMM D, YYYY')} • {event.location}
                  </p>
                  <p className="text-sm text-gray-600">
                    {event.registered}/{event.capacity} registered
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                  Approved
                </span>
              </div>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
