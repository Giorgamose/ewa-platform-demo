import { DollarSign, History, TrendingUp, PiggyBank, Sparkles } from 'lucide-react';

interface QuickActionsProps {
  onGetCash: () => void;
  onViewHistory: () => void;
}

export function QuickActions({ onGetCash, onViewHistory }: QuickActionsProps) {
  const actions = [
    {
      icon: <DollarSign className="w-7 h-7" />,
      title: 'Get Cash Now',
      description: 'Request instant access',
      gradient: 'from-green-500 via-emerald-500 to-teal-600',
      bgGlow: 'from-green-400/40 to-teal-600/40',
      onClick: onGetCash,
      isPrimary: true,
    },
    {
      icon: <History className="w-7 h-7" />,
      title: 'View History',
      description: 'See all transactions',
      gradient: 'from-blue-500 via-indigo-500 to-purple-600',
      bgGlow: 'from-blue-400/40 to-purple-600/40',
      onClick: onViewHistory,
      isPrimary: false,
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: 'Track Spending',
      description: 'Monitor your budget',
      gradient: 'from-orange-500 via-amber-500 to-yellow-600',
      bgGlow: 'from-orange-400/40 to-yellow-600/40',
      onClick: () => {},
      isPrimary: false,
    },
    {
      icon: <PiggyBank className="w-7 h-7" />,
      title: 'Savings Goal',
      description: 'Set a target amount',
      gradient: 'from-pink-500 via-rose-500 to-red-600',
      bgGlow: 'from-pink-400/40 to-red-600/40',
      onClick: () => {},
      isPrimary: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {actions.map((action, index) => (
        <div
          key={index}
          className="relative group"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Animated Glow */}
          <div className={`absolute inset-0 bg-gradient-to-br ${action.bgGlow} rounded-2xl blur-xl ${
            action.isPrimary
              ? 'opacity-100 animate-pulse'
              : 'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
          }`} />

          <div
            onClick={action.onClick}
            className={`relative cursor-pointer rounded-2xl p-8 shadow-xl transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-300 ${
              action.isPrimary
                ? `bg-gradient-to-br ${action.gradient} text-white border-2 border-white/50`
                : 'bg-white/90 backdrop-blur-sm border-2 border-white'
            }`}
          >
            {/* Decorative Corner Element */}
            {action.isPrimary && (
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full blur-xl opacity-70 animate-pulse" />
            )}

            {/* Icon */}
            <div className="relative">
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ${
                  action.isPrimary
                    ? 'bg-white/20 backdrop-blur-sm text-white'
                    : `bg-gradient-to-br ${action.gradient} text-white`
                }`}
              >
                <div className="transform group-hover:scale-125 transition-transform duration-300">
                  {action.icon}
                </div>
              </div>

              {/* Sparkles for primary action */}
              {action.isPrimary && (
                <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-300 animate-pulse" />
              )}
            </div>

            {/* Content */}
            <h3 className={`text-xl font-black mb-2 ${
              action.isPrimary
                ? 'text-white drop-shadow-lg'
                : `bg-gradient-to-r ${action.gradient} bg-clip-text text-transparent`
            }`}>
              {action.title}
            </h3>
            <p className={`text-sm font-medium ${
              action.isPrimary
                ? 'text-white/90'
                : 'text-gray-700'
            }`}>
              {action.description}
            </p>

            {/* Bottom Accent Line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1.5 rounded-b-2xl ${
              action.isPrimary
                ? 'bg-white/30'
                : `bg-gradient-to-r ${action.gradient}`
            } transform ${
              action.isPrimary ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            } transition-transform duration-300`} />
          </div>
        </div>
      ))}
    </div>
  );
}
