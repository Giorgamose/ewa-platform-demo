import { TrendingUp, Info, Sparkles, Zap } from 'lucide-react';
import { Card } from '../shared/Card';
import { formatCurrency } from '../../lib/utils';

interface BalanceCardProps {
  availableBalance: number;
  hoursWorked: number;
  totalHours: number;
  className?: string;
}

export function BalanceCard({
  availableBalance,
  hoursWorked,
  totalHours,
  className,
}: BalanceCardProps) {
  const progress = Math.round((hoursWorked / totalHours) * 100);
  const isActive = availableBalance > 0;

  return (
    <div className={`relative ${className}`}>
      {/* Animated Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 animate-pulse" />

      <Card className="relative p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-2 border-white shadow-2xl overflow-hidden">
        {/* Decorative animated circles */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-300/30 to-orange-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-300/30 to-blue-400/30 rounded-full blur-2xl animate-pulse delay-500" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
              Available Balance
            </span>
            <span
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-lg transform hover:scale-110 transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white animate-pulse'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              {isActive ? 'Active' : 'Inactive'}
            </span>
          </div>

          {/* Balance Amount */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-xl animate-bounce">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-7xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent tracking-tight drop-shadow-lg">
                {formatCurrency(availableBalance)}
              </h2>
            </div>
            <p className="text-sm font-medium text-gray-700 flex items-center gap-2 bg-white/60 px-4 py-2 rounded-lg backdrop-blur-sm">
              Based on <span className="font-bold text-purple-600">{hoursWorked} hours</span> worked this period
              <button
                className="p-1.5 hover:bg-purple-100 rounded-lg transition-all transform hover:scale-110"
                title="Learn more about available balance calculation"
              >
                <Info className="w-4 h-4 text-purple-500" />
              </button>
            </p>
          </div>

          {/* Progress Bar */}
          <div className="relative pt-2 bg-white/60 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex mb-3 items-center justify-between">
              <span className="text-sm font-bold text-gray-700">Pay Period Progress</span>
              <span className="text-lg font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {progress}%
              </span>
            </div>
            <div className="relative overflow-hidden h-5 flex rounded-full bg-gradient-to-r from-gray-200 to-gray-300 shadow-inner">
              <div
                className="relative flex items-center justify-end pr-2 text-center whitespace-nowrap text-white font-bold text-xs bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-1000 rounded-full shadow-lg"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${progress}% of pay period completed`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 animate-pulse" />
              </div>
            </div>
            <div className="flex justify-between mt-2 text-sm font-semibold">
              <span className="text-blue-600">{hoursWorked}h worked</span>
              <span className="text-purple-600">{totalHours}h total</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
