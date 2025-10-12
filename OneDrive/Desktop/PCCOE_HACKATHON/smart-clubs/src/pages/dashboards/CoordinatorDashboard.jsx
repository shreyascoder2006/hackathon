import { useState, useEffect } from 'react';
import { Users, Award, Calendar, CheckCircle } from 'lucide-react';
import dayjs from 'dayjs';
import { adminApi } from '../../api/mockApi';
import BentoCard from '../../components/ui/BentoCard';

export default function CoordinatorDashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [participantRequests, setParticipantRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, eventsRes, participantsRes] = await Promise.all([
          adminApi.getStats(),
          adminApi.getEvents(),
          adminApi.getParticipantRequests(),
        ]);

        setStats(statsRes.data);
        setEvents(eventsRes.data);
        setParticipantRequests(participantsRes.data);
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

  const upcomingEvents = events.filter(e => dayjs(e.date).isAfter(dayjs()));
  const pendingRequests = participantRequests.filter(r => r.status === 'pending');

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Coordinator Dashboard</h1>
        <p className="text-text-primary opacity-80">Coordinate events and manage participants</p>
      </div>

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
              <p className="text-sm text-gray-600 mb-1">Participants</p>
              <h3 className="text-2xl font-bold text-gray-900">{participantRequests.length}</h3>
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
              <p className="text-sm text-gray-600 mb-1">Pending Requests</p>
              <h3 className="text-2xl font-bold text-gray-900">{pendingRequests.length}</h3>
            </div>
            <div className="p-3 bg-accent-coral bg-opacity-10 rounded-lg">
              <Award className="w-6 h-6 text-accent-coral" />
            </div>
          </div>
        </BentoCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BentoCard>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {upcomingEvents.slice(0, 5).map((event) => (
              <div key={event.id} className="p-4 bg-white bg-opacity-50 rounded-lg">
                <h4 className="font-semibold text-gray-900">{event.title}</h4>
                <p className="text-sm text-gray-600">{dayjs(event.date).format('MMM D, YYYY')}</p>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Participant Requests</h3>
          <div className="space-y-3">
            {pendingRequests.slice(0, 5).map((request) => (
              <div key={request.id} className="p-4 bg-white bg-opacity-50 rounded-lg">
                <h4 className="font-semibold text-gray-900">{request.userName}</h4>
                <p className="text-sm text-gray-600">{request.eventName}</p>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>
    </div>
  );
}
