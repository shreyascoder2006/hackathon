import { useState } from 'react';
import BentoCard from '../ui/BentoCard';
import ChartWrapper from '../ui/ChartWrapper';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        <p className="text-sm text-accent-teal font-medium mb-2">
          {payload[0].value} events scheduled
        </p>
        {data.details && data.details.length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-1">Events:</p>
            {data.details.map((event, i) => (
              <p key={i} className="text-xs text-gray-800">• {event}</p>
            ))}
          </div>
        )}
      </div>
    );
  }
  return null;
};

export default function EventsTimeline({ data }) {
  const [selectedWeek, setSelectedWeek] = useState(null);

  return (
    <BentoCard className="col-span-full lg:col-span-2">
      <ChartWrapper
        title="Events Timeline"
        description="Upcoming events over the next 12 weeks"
      >
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={data}
            onClick={(e) => e && e.activePayload && setSelectedWeek(e.activePayload[0].payload)}
          >
            <defs>
              <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5a4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5a4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="week"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '14px', paddingTop: '10px' }}
            />
            <Area
              type="monotone"
              dataKey="events"
              stroke="#0ea5a4"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorEvents)"
              name="Events Count"
            />
          </AreaChart>
        </ResponsiveContainer>

        {selectedWeek && (
          <div className="mt-4 p-3 bg-accent-teal bg-opacity-10 rounded-lg">
            <p className="text-sm font-medium text-gray-900">
              {selectedWeek.week} - {selectedWeek.date}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              {selectedWeek.events} events scheduled
            </p>
          </div>
        )}
      </ChartWrapper>
    </BentoCard>
  );
}
