import dayjs from 'dayjs';
import { Calendar, Users, Star, DollarSign, Download } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import Button from '../ui/Button';

export default function PastEventsGrid({ events }) {
  const pastEvents = events
    .filter(e => e.status === 'completed')
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const exportEventReport = (event) => {
    // Simple CSV export
    const csvContent = [
      ['Event Report'],
      [''],
      ['Event Name', event.title],
      ['Date', dayjs(event.date).format('MMMM D, YYYY')],
      ['Location', event.location],
      ['Attendees', event.attendees],
      ['Capacity', event.capacity],
      ['Attendance Rate', `${((event.attendees / event.capacity) * 100).toFixed(1)}%`],
      ['Budget', `₹${event.budget}`],
      ['Spent', `₹${event.spent}`],
      ['Savings', `₹${event.budget - event.spent}`],
      ['Average Feedback', `${event.avgFeedback}/5`],
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.title.replace(/\s+/g, '-')}-report.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <BentoCard className="col-span-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Past Events</h3>
          <p className="text-sm text-gray-600 mt-1">Recently completed events</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pastEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white bg-opacity-50 rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Event Header */}
            <div className="p-4 bg-gradient-to-br from-accent-teal to-accent-violet">
              <div className="text-center">
                <span className="text-5xl">{event.image}</span>
                <h4 className="text-white font-bold mt-2">{event.title}</h4>
              </div>
            </div>

            {/* Event Stats */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{dayjs(event.date).format('MMM D, YYYY')}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Users className="w-4 h-4" />
                    <span className="text-xs">Attendees</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">
                    {event.attendees}/{event.capacity}
                  </p>
                  <p className="text-xs text-gray-600">
                    {((event.attendees / event.capacity) * 100).toFixed(0)}% attendance
                  </p>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Star className="w-4 h-4" />
                    <span className="text-xs">Feedback</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">
                    {event.avgFeedback}/5
                  </p>
                  <p className="text-xs text-gray-600">Average rating</p>
                </div>
              </div>

              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xs">Budget</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      ₹{event.spent.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">
                      of ₹{event.budget.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">
                      ₹{(event.budget - event.spent).toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">saved</p>
                  </div>
                </div>
              </div>

              <Button
                size="sm"
                variant="ghost"
                onClick={() => exportEventReport(event)}
                className="w-full flex items-center justify-center gap-2 text-gray-700"
              >
                <Download className="w-4 h-4" />
                Generate Report (CSV)
              </Button>
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
