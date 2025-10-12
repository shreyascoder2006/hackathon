import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { Calendar, MapPin, Users, Clock, Search } from 'lucide-react';
import { studentApi } from '../../api/mockApi';
import BentoCard from '../../components/ui/BentoCard';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';

export default function StudentDashboard() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [reason, setReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsRes = await studentApi.getEvents();
        setEvents(eventsRes.data);
        setFilteredEvents(eventsRes.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let filtered = events;

    if (searchTerm) {
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(e => e.type === filterType);
    }

    setFilteredEvents(filtered);
  }, [searchTerm, filterType, events]);

  const handleRegister = async () => {
    if (!selectedEvent) return;

    try {
      await studentApi.registerForEvent(selectedEvent.id, reason);
      alert('Registration request submitted successfully!');
      setShowRegisterModal(false);
      setSelectedEvent(null);
      setReason('');
    } catch (error) {
      console.error('Error registering:', error);
      alert('Failed to register. Please try again.');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen text-text-primary">Loading...</div>;
  }

  const eventTypes = ['all', ...new Set(events.map(e => e.type))];

  return (
    <>
      <div className="p-6 space-y-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Discover Events</h1>
          <p className="text-text-primary opacity-80">Find and register for upcoming club events</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-primary opacity-50" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-11 w-full"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field md:w-48"
          >
            {eventTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type}
              </option>
            ))}
          </select>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <BentoCard key={event.id} className="flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{event.image}</div>
                <span className="px-3 py-1 bg-accent-teal bg-opacity-20 text-accent-teal rounded-full text-xs font-medium">
                  {event.type}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-sm text-gray-600 mb-4 flex-1">{event.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Calendar className="w-4 h-4 text-accent-teal" />
                  <span>{dayjs(event.date).format('MMM D, YYYY - h:mm A')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-accent-teal" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Users className="w-4 h-4 text-accent-teal" />
                  <span>{event.registered}/{event.capacity} registered</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Clock className="w-4 h-4 text-accent-teal" />
                  <span>Organized by {event.organizer}</span>
                </div>
              </div>

              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  setSelectedEvent(event);
                  setShowRegisterModal(true);
                }}
                disabled={event.registered >= event.capacity}
              >
                {event.registered >= event.capacity ? 'Event Full' : 'Register Now'}
              </Button>
            </BentoCard>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-text-primary opacity-30" />
            <p className="text-text-primary opacity-70">No events found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Registration Modal */}
      <Modal
        isOpen={showRegisterModal}
        onClose={() => {
          setShowRegisterModal(false);
          setSelectedEvent(null);
          setReason('');
        }}
        title="Register for Event"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setShowRegisterModal(false);
                setSelectedEvent(null);
                setReason('');
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={handleRegister}>
              Submit Registration
            </Button>
          </>
        }
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div className="p-4 bg-accent-teal bg-opacity-10 rounded-lg">
              <h3 className="font-semibold text-text-primary mb-2">{selectedEvent.title}</h3>
              <p className="text-sm text-text-primary opacity-80">
                {dayjs(selectedEvent.date).format('MMMM D, YYYY')} at {selectedEvent.location}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Why do you want to participate? *
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="input-field min-h-[120px]"
                placeholder="Tell us why you're interested in this event..."
                required
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
