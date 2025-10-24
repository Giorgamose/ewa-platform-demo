import { ArrowRight, CheckCircle, Clock, XCircle, AlertCircle, Zap, TrendingDown } from 'lucide-react';
import { Badge } from '../shared/Badge';
import { formatCurrency, formatRelativeDate } from '../../lib/utils';
import type { Transaction } from '../../types';

interface RecentTransactionsProps {
  transactions: Transaction[];
  onViewAll: () => void;
}

export function RecentTransactions({ transactions, onViewAll }: RecentTransactionsProps) {
  const recentTxns = transactions.slice(0, 5);

  const getStatusVariant = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'default';
      case 'failed':
        return 'danger';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5" />;
      case 'pending':
        return <Clock className="w-5 h-5" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getStatusGradient = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'from-green-500 to-emerald-600';
      case 'pending':
        return 'from-orange-500 to-amber-600';
      case 'cancelled':
        return 'from-gray-500 to-slate-600';
      case 'failed':
        return 'from-red-500 to-pink-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  return (
    <div className="relative group">
      {/* Animated Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/30 to-blue-600/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

      <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-white">
        {/* Decorative Corner */}
        <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-purple-400/40 to-blue-600/40 rounded-full blur-2xl animate-pulse" />

        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-black bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Recent Transactions
          </h3>
          <button
            onClick={onViewAll}
            className="group/btn flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            View All
            <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {recentTxns.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <TrendingDown className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-600 font-semibold mb-1">No transactions yet</p>
            <p className="text-sm text-gray-500">Request your first advance to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTxns.map((txn, index) => (
              <div
                key={txn.id}
                className="group/item relative"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${getStatusGradient(txn.status)}/20 rounded-xl blur-md opacity-0 group-hover/item:opacity-100 transition-opacity duration-300`} />

                <div className="relative flex items-center justify-between p-5 rounded-xl bg-gradient-to-r from-white to-gray-50/50 border border-gray-100 shadow-sm hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200">
                  {/* Status Icon */}
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${getStatusGradient(txn.status)} text-white shadow-md transform group-hover/item:scale-110 group-hover/item:rotate-12 transition-all duration-200`}>
                    {getStatusIcon(txn.status)}
                  </div>

                  {/* Transaction Details */}
                  <div className="flex-1 ml-4">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`text-xl font-black bg-gradient-to-r ${getStatusGradient(txn.status)} bg-clip-text text-transparent`}>
                        {formatCurrency(txn.amount)}
                      </span>
                      <Badge variant={getStatusVariant(txn.status)}>
                        {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                      </Badge>
                      {txn.payoutMethod === 'instant' && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full">
                          <Zap className="w-3 h-3" />
                          Instant
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">
                      {formatRelativeDate(txn.requestedAt)} • {txn.payoutMethod === 'instant' ? 'Instant Transfer' : 'Standard ACH'}
                    </div>
                  </div>

                  {/* Fee */}
                  {txn.fee > 0 && (
                    <div className="text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-lg">
                      Fee: {formatCurrency(txn.fee)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
