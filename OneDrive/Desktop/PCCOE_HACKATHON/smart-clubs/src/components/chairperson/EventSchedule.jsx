import { useState } from 'react';
import dayjs from 'dayjs';
import { Calendar, MapPin, Users, CheckCircle, XCircle, Edit } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function EventSchedule({ events, onApprove, onReject, onRequestChanges }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [notes, setNotes] = useState('');

  // Filter events for next 7 days
  const upcomingEvents = events
    .filter(e => {
      const eventDate = dayjs(e.date);
      const today = dayjs();
      const weekFromNow = today.add(7, 'day');
      return eventDate.isAfter(today) && eventDate.isBefore(weekFromNow);
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  const handleAction = () => {
    if (!selectedEvent) return;

    if (actionType === 'approve') {
      onApprove(selectedEvent.id, notes);
    } else if (actionType === 'reject') {
      onReject(selectedEvent.id, notes);
    } else if (actionType === 'changes') {
      onRequestChanges(selectedEvent.id, notes);
    }

    setSelectedEvent(null);
    setActionType(null);
    setNotes('');
  };

  const openModal = (event, action) => {
    setSelectedEvent(event);
    setActionType(action);
  };

  return (
    <>
      <BentoCard className="col-span-full lg:col-span-2">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Event Schedule</h3>
            <p className="text-sm text-gray-600 mt-1">Next 7 days</p>
          </div>
          <Calendar className="w-5 h-5 text-accent-teal" />
        </div>

        <div className="space-y-4">
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No events scheduled for the next 7 days</p>
            </div>
          ) : (
            upcomingEvents.map(event => (
              <div
                key={event.id}
                className="p-4 bg-white bg-opacity-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{event.image}</span>
                      <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{dayjs(event.date).format('MMM D, YYYY - h:mm A')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{event.registered}/{event.capacity} registered</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : event.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {event.status}
                  </span>
                </div>

                {event.status === 'pending' && (
                  <div className="flex gap-2 pt-3 border-t border-gray-200">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => openModal(event, 'approve')}
                      className="flex items-center gap-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => openModal(event, 'reject')}
                      className="flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openModal(event, 'changes')}
                      className="flex items-center gap-1 text-gray-700"
                    >
                      <Edit className="w-4 h-4" />
                      Request Changes
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </BentoCard>

      {/* Action Modal */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => {
          setSelectedEvent(null);
          setActionType(null);
          setNotes('');
        }}
        title={
          actionType === 'approve'
            ? 'Approve Event'
            : actionType === 'reject'
            ? 'Reject Event'
            : 'Request Changes'
        }
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setSelectedEvent(null);
                setActionType(null);
                setNotes('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant={actionType === 'reject' ? 'danger' : 'primary'}
              onClick={handleAction}
            >
              Confirm
            </Button>
          </>
        }
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div>
              <p className="text-text-primary font-medium mb-2">Event: {selectedEvent.title}</p>
              <p className="text-text-primary opacity-70 text-sm">
                {dayjs(selectedEvent.date).format('MMM D, YYYY')} at {selectedEvent.location}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                {actionType === 'approve'
                  ? 'Approval Notes (Optional)'
                  : actionType === 'reject'
                  ? 'Rejection Reason'
                  : 'Requested Changes'}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field min-h-[100px]"
                placeholder={
                  actionType === 'approve'
                    ? 'Add any notes for the organizers...'
                    : actionType === 'reject'
                    ? 'Please provide a reason for rejection...'
                    : 'Describe the changes needed...'
                }
                required={actionType !== 'approve'}
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
