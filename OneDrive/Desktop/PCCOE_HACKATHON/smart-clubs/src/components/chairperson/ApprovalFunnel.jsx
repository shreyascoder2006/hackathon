import { useState } from 'react';
import BentoCard from '../ui/BentoCard';
import ChartWrapper from '../ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-gray-900">{payload[0].payload.stage}</p>
        <p className="text-sm text-accent-teal">{payload[0].value} events</p>
      </div>
    );
  }
  return null;
};

export default function ApprovalFunnel({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <BentoCard>
      <ChartWrapper
        title="Approval Tracking"
        description="Event approval pipeline stages"
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            layout="vertical"
            onMouseMove={(state) => {
              if (state.isTooltipActive) {
                setActiveIndex(state.activeTooltipIndex);
              } else {
                setActiveIndex(null);
              }
            }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis
              dataKey="stage"
              type="category"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              width={120}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(14, 165, 164, 0.1)' }} />
            <Bar dataKey="count" radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Stage breakdown */}
        <div className="mt-4 space-y-2">
          {data.map((stage, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 rounded hover:bg-gray-50 cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: stage.color }}
                />
                <span className="text-sm text-gray-700">{stage.stage}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{stage.count}</span>
            </div>
          ))}
        </div>
      </ChartWrapper>
    </BentoCard>
  );
}
