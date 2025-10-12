import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { adminApi } from '../../api/mockApi';
import BentoCard from '../../components/ui/BentoCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#0ea5a4', '#8e7aff', '#ff8066', '#d4b85f'];

export default function TreasurerDashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [sponsorships, setSponsorships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, eventsRes, sponsorshipsRes] = await Promise.all([
          adminApi.getStats(),
          adminApi.getEvents(),
          adminApi.getSponsorships(),
        ]);

        setStats(statsRes.data);
        setEvents(eventsRes.data);
        setSponsorships(sponsorshipsRes.data);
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

  const totalBudget = events.reduce((sum, e) => sum + e.budget, 0);
  const totalSpent = events.reduce((sum, e) => sum + e.spent, 0);
  const totalSponsorship = sponsorships.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.amount, 0);

  const budgetData = events.slice(0, 8).map(e => ({
    name: e.title.substring(0, 15),
    budget: e.budget,
    spent: e.spent,
  }));

  const sponsorshipData = sponsorships.map(s => ({
    name: s.sponsorName,
    value: s.amount,
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Treasurer Dashboard</h1>
        <p className="text-text-primary opacity-80">Financial overview and budget management</p>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Budget</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{totalBudget.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-accent-teal bg-opacity-10 rounded-lg">
              <Wallet className="w-6 h-6 text-accent-teal" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Spent</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{totalSpent.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-accent-coral bg-opacity-10 rounded-lg">
              <TrendingDown className="w-6 h-6 text-accent-coral" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Remaining</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{(totalBudget - totalSpent).toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-accent-gold bg-opacity-10 rounded-lg">
              <DollarSign className="w-6 h-6 text-accent-gold" />
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Sponsorships</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{totalSponsorship.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-accent-violet bg-opacity-10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-accent-violet" />
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BentoCard>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget vs Spent by Event</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} style={{ fontSize: '10px' }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="budget" fill="#0ea5a4" name="Budget" />
              <Bar dataKey="spent" fill="#ff8066" name="Spent" />
            </BarChart>
          </ResponsiveContainer>
        </BentoCard>

        <BentoCard>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sponsorship Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sponsorshipData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `₹${(entry.value / 1000).toFixed(0)}k`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sponsorshipData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </BentoCard>
      </div>

      {/* Recent Transactions */}
      <BentoCard>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Budget Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Event</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Budget</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Spent</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Remaining</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 10).map((event) => (
                <tr key={event.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{event.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">₹{event.budget.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">₹{event.spent.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-green-600">
                    ₹{(event.budget - event.spent).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      event.status === 'completed' ? 'bg-green-100 text-green-700' :
                      event.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BentoCard>
    </div>
  );
}
