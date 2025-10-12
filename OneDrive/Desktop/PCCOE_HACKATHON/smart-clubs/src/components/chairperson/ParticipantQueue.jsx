import { useState } from 'react';
import dayjs from 'dayjs';
import { CheckCircle, XCircle, Award } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function ParticipantQueue({ requests, onAccept, onReject }) {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [badgeData, setBadgeData] = useState({
    badgeType: 'participant',
    role: 'Participant',
  });

  const handleAccept = (request) => {
    setSelectedRequest(request);
    setShowBadgeModal(true);
  };

  const confirmAccept = () => {
    if (selectedRequest) {
      onAccept(selectedRequest.id, badgeData);
      setShowBadgeModal(false);
      setSelectedRequest(null);
      setBadgeData({ badgeType: 'participant', role: 'Participant' });
    }
  };

  const handleReject = (requestId) => {
    if (confirm('Are you sure you want to reject this request?')) {
      onReject(requestId, 'Does not meet requirements');
    }
  };

  return (
    <>
      <BentoCard className="col-span-full lg:col-span-2">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Participant Requests</h3>
            <p className="text-sm text-gray-600 mt-1">{requests.length} pending requests</p>
          </div>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {requests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No pending participant requests</p>
            </div>
          ) : (
            requests.map((request) => (
              <div
                key={request.id}
                className="p-4 bg-white bg-opacity-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <Avatar emoji={request.avatar} size="lg" alt={request.userName} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{request.userName}</h4>
                        <p className="text-sm text-gray-600">{request.userEmail}</p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {dayjs(request.timestamp).fromNow()}
                      </span>
                    </div>

                    <div className="mb-3">
                      <p className="text-sm text-gray-700 mb-1">
                        <span className="font-medium">Event:</span> {request.eventName}
                      </p>
                      <p className="text-sm text-gray-700 mb-1">
                        <span className="font-medium">Department:</span> {request.department} • {request.year}
                      </p>
                      <p className="text-sm text-gray-600 italic">"{request.reason}"</p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleAccept(request)}
                        className="flex items-center gap-1"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleReject(request.id)}
                        className="flex items-center gap-1"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </BentoCard>

      {/* Badge Assignment Modal */}
      <Modal
        isOpen={showBadgeModal}
        onClose={() => {
          setShowBadgeModal(false);
          setSelectedRequest(null);
        }}
        title="Assign Badge & Role"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setShowBadgeModal(false);
                setSelectedRequest(null);
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={confirmAccept}>
              Confirm & Accept
            </Button>
          </>
        }
      >
        {selectedRequest && (
          <div className="space-y-4">
            <div className="p-4 bg-accent-teal bg-opacity-10 rounded-lg">
              <p className="text-text-primary font-medium">
                Accepting: {selectedRequest.userName}
              </p>
              <p className="text-text-primary opacity-70 text-sm">
                For event: {selectedRequest.eventName}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Badge Type
              </label>
              <select
                value={badgeData.badgeType}
                onChange={(e) => setBadgeData({ ...badgeData, badgeType: e.target.value })}
                className="input-field"
              >
                <option value="participant">Participant</option>
                <option value="volunteer">Volunteer</option>
                <option value="organizer">Organizer</option>
                <option value="speaker">Speaker</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Role/Position
              </label>
              <input
                type="text"
                value={badgeData.role}
                onChange={(e) => setBadgeData({ ...badgeData, role: e.target.value })}
                className="input-field"
                placeholder="e.g., Team Member, Coordinator"
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
