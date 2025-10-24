import { Clock, DollarSign, CheckCircle, Wallet } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Track Your Earnings',
      description: 'Your earnings are calculated in real-time as you work each shift.',
      gradient: 'from-blue-500 via-indigo-500 to-purple-600',
      bgGlow: 'from-blue-400/30 to-purple-600/30',
      numberGradient: 'from-blue-600 to-purple-600',
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Request Instant Access',
      description: 'Choose how much you need and select your payout speed - instant or standard.',
      gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
      bgGlow: 'from-emerald-400/30 to-cyan-600/30',
      numberGradient: 'from-emerald-600 to-cyan-600',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Get Approved Instantly',
      description: 'Your request is approved immediately with no credit check required.',
      gradient: 'from-green-500 via-lime-500 to-emerald-600',
      bgGlow: 'from-green-400/30 to-emerald-600/30',
      numberGradient: 'from-green-600 to-emerald-600',
    },
    {
      icon: <Wallet className="w-8 h-8" />,
      title: 'Money in Your Account',
      description: 'Receive your money in 30 minutes or 1-2 days, depending on your choice.',
      gradient: 'from-orange-500 via-amber-500 to-yellow-600',
      bgGlow: 'from-orange-400/30 to-yellow-600/30',
      numberGradient: 'from-orange-600 to-yellow-600',
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-pink-300/20 to-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto font-medium">
            Get access to your earned wages in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Animated Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-full h-1 overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${step.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse" />
                </div>
              )}

              {/* Animated Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.bgGlow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 animate-pulse`} />

              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-white transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-300">
                {/* Decorative Corner */}
                <div className={`absolute -top-3 -left-3 w-20 h-20 bg-gradient-to-br ${step.bgGlow} rounded-full blur-2xl opacity-60 group-hover:opacity-100 animate-pulse`} />

                {/* Icon with Animation */}
                <div className="relative">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white mb-6 shadow-2xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300`}>
                    <div className="transform group-hover:scale-125 transition-transform duration-300">
                      {step.icon}
                    </div>
                  </div>
                </div>

                {/* Step Number Badge */}
                <div className={`absolute top-6 right-6 w-10 h-10 rounded-full bg-gradient-to-br ${step.numberGradient} flex items-center justify-center text-lg font-black text-white shadow-lg transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                  {index + 1}
                </div>

                {/* Content */}
                <h3 className={`text-xl font-bold mb-3 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                  {step.title}
                </h3>
                <p className="text-gray-700 font-medium leading-relaxed">{step.description}</p>

                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${step.gradient} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
