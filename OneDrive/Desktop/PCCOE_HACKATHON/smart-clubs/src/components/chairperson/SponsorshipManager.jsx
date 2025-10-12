import { useState } from 'react';
import { Plus, Mail, Phone, ExternalLink } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function SponsorshipManager({ sponsorships, onCreateSponsorship, onUpdateSponsorship }) {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    sponsorName: '',
    amount: '',
    contact: '',
    phone: '',
    benefits: '',
    status: 'pending',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateSponsorship({
      ...formData,
      amount: parseFloat(formData.amount),
    });
    setShowModal(false);
    setFormData({
      eventName: '',
      sponsorName: '',
      amount: '',
      contact: '',
      phone: '',
      benefits: '',
      status: 'pending',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'negotiating':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <BentoCard className="col-span-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Sponsorship Manager</h3>
            <p className="text-sm text-gray-600 mt-1">Track and manage event sponsorships</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Sponsorship
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sponsor</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Event</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Contact</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sponsorships.map((sponsorship) => (
                <tr key={sponsorship.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">{sponsorship.sponsorName}</p>
                    <p className="text-xs text-gray-600">{sponsorship.benefits}</p>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{sponsorship.eventName}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-gray-900">₹{sponsorship.amount.toLocaleString()}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sponsorship.status)}`}>
                      {sponsorship.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span className="truncate max-w-[150px]">{sponsorship.contact}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <Phone className="w-4 h-4" />
                      <span>{sponsorship.phone}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <a
                      href={`mailto:${sponsorship.contact}`}
                      className="inline-flex items-center gap-1 text-sm text-accent-teal hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Contact
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BentoCard>

      {/* Create Sponsorship Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Sponsorship"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Create Sponsorship
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Event Name
            </label>
            <input
              type="text"
              value={formData.eventName}
              onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Sponsor Name
            </label>
            <input
              type="text"
              value={formData.sponsorName}
              onChange={(e) => setFormData({ ...formData, sponsorName: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Amount (₹)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Benefits
            </label>
            <textarea
              value={formData.benefits}
              onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
              className="input-field min-h-[80px]"
              placeholder="Logo placement, booth space, etc."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="input-field"
            >
              <option value="pending">Pending</option>
              <option value="negotiating">Negotiating</option>
              <option value="confirmed">Confirmed</option>
            </select>
          </div>
        </form>
      </Modal>
    </>
  );
}
