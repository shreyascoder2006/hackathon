import { TrendingUp, Users, Clock, DollarSign } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function KpiCards({ stats }) {
  const kpis = [
    {
      label: 'Upcoming Events',
      value: stats.upcomingEvents || 0,
      icon: Clock,
      color: 'text-accent-teal',
      bgColor: 'bg-accent-teal',
      trend: '+12%',
      sparklineData: [4, 3, 5, 6, 4, 7, 8],
    },
    {
      label: 'Total Members',
      value: stats.totalMembers || 0,
      icon: Users,
      color: 'text-accent-violet',
      bgColor: 'bg-accent-violet',
      trend: '+8%',
      sparklineData: [450, 460, 455, 470, 480, 490, 500],
    },
    {
      label: 'Pending Approvals',
      value: stats.pendingApprovals || 0,
      icon: TrendingUp,
      color: 'text-accent-coral',
      bgColor: 'bg-accent-coral',
      trend: '-5%',
      sparklineData: [8, 7, 9, 6, 5, 4, 3],
    },
    {
      label: 'Sponsorship Pipeline',
      value: `₹${(stats.sponsorshipAmount || 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-accent-gold',
      bgColor: 'bg-accent-gold',
      trend: '+23%',
      sparklineData: [200, 250, 220, 280, 300, 320, 350],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, index) => (
        <BentoCard key={index} className="relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">{kpi.label}</p>
              <h3 className="text-3xl font-bold text-gray-900">{kpi.value}</h3>
            </div>
            <div className={`p-3 ${kpi.bgColor} bg-opacity-10 rounded-lg`}>
              <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${kpi.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {kpi.trend} vs last month
            </span>
          </div>

          {/* Sparkline */}
          <div className="mt-4 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpi.sparklineData.map((value, i) => ({ value, index: i }))}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={kpi.color.replace('text-', '#')}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      ))}
    </div>
  );
}
