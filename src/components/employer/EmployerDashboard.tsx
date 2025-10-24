import { Users, DollarSign, TrendingUp, Heart, Sparkles, ArrowUp } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatCurrency } from '../../lib/utils';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockParticipationData, mockVolumeData } from '../../utils/mockData';

export function EmployerDashboard() {
  const { employer } = useData();

  const metrics = [
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Active Users',
      value: `${employer.activeEWAUsers} / ${employer.totalEmployees}`,
      subtext: `${employer.participationRate}% participation`,
      trend: '+12%',
      gradient: 'from-blue-500 via-indigo-500 to-purple-600',
      bgGlow: 'from-blue-400/40 to-purple-600/40',
    },
    {
      icon: <DollarSign className="w-7 h-7" />,
      title: 'Total Advances',
      value: formatCurrency(employer.totalAdvancesThisMonth),
      subtext: 'This month',
      trend: '+8%',
      gradient: 'from-green-500 via-emerald-500 to-teal-600',
      bgGlow: 'from-green-400/40 to-teal-600/40',
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: 'Average Advance',
      value: formatCurrency(employer.averageAdvance),
      subtext: 'Per transaction',
      trend: '→ Same',
      gradient: 'from-orange-500 via-amber-500 to-yellow-600',
      bgGlow: 'from-orange-400/40 to-yellow-600/40',
    },
    {
      icon: <Heart className="w-7 h-7" />,
      title: 'Satisfaction',
      value: `${employer.employeeSatisfactionScore} / 5.0`,
      subtext: 'Employee rating',
      trend: '+0.3',
      gradient: 'from-pink-500 via-rose-500 to-red-600',
      bgGlow: 'from-pink-400/40 to-red-600/40',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-300/20 to-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-bold mb-4 shadow-lg animate-pulse">
            <Sparkles className="w-4 h-4" />
            Employer Portal
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
            Employer Dashboard
          </h1>
          <p className="text-xl text-gray-700 font-semibold">{employer.companyName}</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Animated Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.bgGlow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse`} />

              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-white transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-300">
                {/* Decorative Corner */}
                <div className={`absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br ${metric.bgGlow} rounded-full blur-xl opacity-60 group-hover:opacity-100 animate-pulse`} />

                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-2">{metric.title}</p>
                    <h3 className={`text-3xl font-black bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent`}>
                      {metric.value}
                    </h3>
                  </div>
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${metric.gradient} text-white shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                    {metric.icon}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 font-medium">{metric.subtext}</p>
                  <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                    {metric.trend.includes('+') && <ArrowUp className="w-3 h-3" />}
                    {metric.trend}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Participation Chart */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-white">
              <div className="absolute -top-3 -left-3 w-20 h-20 bg-gradient-to-br from-blue-400/40 to-purple-600/40 rounded-full blur-2xl animate-pulse" />

              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Employee Participation
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockParticipationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '2px solid #6366f1',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)',
                      fontWeight: 600,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="participation"
                    stroke="url(#blueGradient)"
                    strokeWidth={4}
                    dot={{ fill: '#6366f1', r: 6, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 8, fill: '#6366f1' }}
                  />
                  <defs>
                    <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
              <p className="text-sm text-gray-700 font-semibold mt-6 bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-xl">
                {employer.participationRate}% of employees actively using EWA
              </p>
            </div>
          </div>

          {/* Volume Chart */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/30 to-teal-600/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-white">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-green-400/40 to-teal-600/40 rounded-full blur-2xl animate-pulse" />

              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Monthly Advance Volume
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0f0e0" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '2px solid #10b981',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(16, 185, 129, 0.3)',
                      fontWeight: 600,
                    }}
                    formatter={(value) => formatCurrency(value as number)}
                  />
                  <Bar dataKey="amount" fill="url(#greenGradient)" radius={[12, 12, 0, 0]} />
                  <defs>
                    <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-sm text-gray-700 font-semibold mt-6 bg-gradient-to-r from-green-50 to-teal-50 p-3 rounded-xl">
                Average: {formatCurrency(employer.averageAdvance)} • Total: {formatCurrency(employer.totalAdvancesThisMonth)}
              </p>
            </div>
          </div>
        </div>

        {/* ROI Section */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/40 to-orange-600/40 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

          <div className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 rounded-3xl p-10 shadow-2xl border-2 border-white/50 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-yellow-300/30 to-orange-400/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-orange-300/30 to-red-400/30 rounded-full blur-3xl animate-pulse delay-700" />

            <div className="relative">
              <h3 className="text-3xl font-black mb-8 text-center bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                Return on Investment
              </h3>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="relative group/item">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-600/20 rounded-2xl blur-lg opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg transform group-hover/item:scale-105 transition-all duration-300">
                    <h4 className="text-sm font-bold text-gray-600 mb-3">Estimated Annual Savings</h4>
                    <p className="text-5xl font-black mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      $18,500
                    </p>
                    <p className="text-sm text-gray-700 font-semibold">Reduced turnover costs</p>
                  </div>
                </div>

                <div className="relative group/item">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-2xl blur-lg opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg transform group-hover/item:scale-105 transition-all duration-300">
                    <h4 className="text-sm font-bold text-gray-600 mb-3">Turnover Reduction</h4>
                    <p className="text-5xl font-black mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      15%
                    </p>
                    <p className="text-sm text-gray-700 font-semibold">Year over year</p>
                  </div>
                </div>

                <div className="relative group/item">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-600/20 rounded-2xl blur-lg opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg transform group-hover/item:scale-105 transition-all duration-300">
                    <h4 className="text-sm font-bold text-gray-600 mb-3">Implementation Cost</h4>
                    <p className="text-5xl font-black mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      $0
                    </p>
                    <p className="text-sm text-gray-700 font-semibold">No cost to employer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
