import { BalanceCard } from './BalanceCard';
import { QuickActions } from './QuickActions';
import { RecentTransactions } from './RecentTransactions';
import { useData } from '../../context/DataContext';
import { getDaysUntilPayday } from '../../lib/utils';
import { Card } from '../shared/Card';
import { Calendar } from 'lucide-react';

export function Dashboard() {
  const { employeeProfile, transactions } = useData();

  if (!employeeProfile) {
    return <div>Loading...</div>;
  }

  const daysUntilPayday = getDaysUntilPayday(employeeProfile.nextPayday);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {employeeProfile.name.split(' ')[0]}!
          </h1>
          <p className="text-gray-600">Here's your earnings summary</p>
        </div>

        {/* Balance Card */}
        <BalanceCard
          availableBalance={employeeProfile.availableBalance}
          hoursWorked={employeeProfile.hoursWorkedThisPeriod}
          totalHours={employeeProfile.totalHoursInPeriod}
          className="mb-8"
        />

        {/* Quick Actions */}
        <div className="mb-8">
          <QuickActions
            onGetCash={() => {}}
            onViewHistory={() => {}}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Transactions */}
          <div className="lg:col-span-2">
            <RecentTransactions
              transactions={transactions}
              onViewAll={() => {}}
            />
          </div>

          {/* Right Column - Info Cards */}
          <div className="space-y-6">
            {/* Payday Countdown */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Next Payday</div>
                  <div className="text-2xl font-bold text-gray-900">{daysUntilPayday} days</div>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                {new Date(employeeProfile.nextPayday).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </Card>

            {/* Stats Card */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600">Lifetime Advances</div>
                  <div className="text-2xl font-bold text-gray-900">
                    ${employeeProfile.lifetimeAdvances.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Member Since</div>
                  <div className="font-medium text-gray-900">
                    {new Date(employeeProfile.memberSince).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
