import { X, Check, TrendingDown, TrendingUp, Heart, DollarSign } from 'lucide-react';

export function BenefitsSection() {
  const employeeBenefits = [
    {
      icon: <X className="w-6 h-6" />,
      text: 'No payday loans (400% APR)',
      isNegative: true,
    },
    {
      icon: <X className="w-6 h-6" />,
      text: 'No overdraft fees ($35 average)',
      isNegative: true,
    },
    {
      icon: <Check className="w-6 h-6" />,
      text: 'Access your earned money instantly',
      isNegative: false,
    },
    {
      icon: <Check className="w-6 h-6" />,
      text: 'Build financial wellness',
      isNegative: false,
    },
  ];

  const employerBenefits = [
    {
      icon: <TrendingDown className="w-6 h-6" />,
      title: 'Reduce Turnover by 27%',
      description: 'Employees stay longer when they have financial flexibility',
      gradient: 'from-green-500 via-emerald-500 to-teal-600',
      bgGlow: 'from-green-400/30 to-teal-600/30',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Improve Recruitment',
      description: 'Top benefit for millennial and Gen Z workers',
      gradient: 'from-blue-500 via-indigo-500 to-purple-600',
      bgGlow: 'from-blue-400/30 to-purple-600/30',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Increase Satisfaction',
      description: '4.6/5 average employee satisfaction score',
      gradient: 'from-pink-500 via-rose-500 to-red-600',
      bgGlow: 'from-pink-400/30 to-red-600/30',
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Zero Cost Implementation',
      description: 'No cost to employer, employees pay small fee for instant access',
      gradient: 'from-orange-500 via-amber-500 to-yellow-600',
      bgGlow: 'from-orange-400/30 to-yellow-600/30',
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-300/20 to-pink-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-orange-300/20 to-yellow-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 bg-clip-text text-transparent">
            Benefits for Everyone
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-medium">
            Win-win solution for employees and employers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Employee Benefits */}
          <div className="relative group">
            {/* Animated Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border-2 border-white transform group-hover:scale-105 transition-all duration-300">
              {/* Decorative Corner */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-400/40 to-purple-600/40 rounded-full blur-2xl animate-pulse" />

              <h3 className="text-3xl font-black mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                For Employees
              </h3>
              <div className="space-y-5">
                {employeeBenefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transform hover:scale-105 transition-all duration-200 group/item"
                  >
                    <div className={`p-2 rounded-lg ${
                      benefit.isNegative
                        ? 'bg-gradient-to-br from-red-500 to-pink-600 text-white'
                        : 'bg-gradient-to-br from-green-500 to-emerald-600 text-white'
                    } shadow-lg transform group-hover/item:scale-110 group-hover/item:rotate-12 transition-all duration-200`}>
                      {benefit.icon}
                    </div>
                    <p
                      className={`text-lg font-semibold ${
                        benefit.isNegative
                          ? 'text-gray-500 line-through'
                          : 'text-gray-900'
                      }`}
                    >
                      {benefit.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Employer Benefits */}
          <div className="relative group">
            {/* Animated Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400/30 to-pink-600/30 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />

            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border-2 border-white transform group-hover:scale-105 transition-all duration-300">
              {/* Decorative Corner */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-400/40 to-pink-600/40 rounded-full blur-2xl animate-pulse" />

              <h3 className="text-3xl font-black mb-8 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                For Employers
              </h3>
              <div className="space-y-6">
                {employerBenefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-pink-50 transform hover:scale-105 transition-all duration-200 group/item"
                  >
                    {/* Icon Glow */}
                    <div className={`absolute -left-2 -top-2 w-16 h-16 bg-gradient-to-br ${benefit.bgGlow} rounded-full blur-xl opacity-0 group-hover/item:opacity-100 transition-opacity duration-300`} />

                    <div className={`relative p-4 rounded-xl bg-gradient-to-br ${benefit.gradient} text-white shadow-xl transform group-hover/item:scale-110 group-hover/item:rotate-12 transition-all duration-200`}>
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className={`font-black text-lg mb-2 bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent`}>
                        {benefit.title}
                      </h4>
                      <p className="text-gray-700 font-medium leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
