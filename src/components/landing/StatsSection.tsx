export function StatsSection() {
  const stats = [
    {
      value: '$22B+',
      label: 'Annual Market Size',
      gradient: 'from-emerald-400 via-green-500 to-teal-600',
      bgGradient: 'from-emerald-500/20 to-teal-600/20'
    },
    {
      value: '10M+',
      label: 'Active Users',
      gradient: 'from-blue-400 via-cyan-500 to-sky-600',
      bgGradient: 'from-blue-500/20 to-sky-600/20'
    },
    {
      value: '80M',
      label: 'Potential Users in US',
      gradient: 'from-purple-400 via-violet-500 to-indigo-600',
      bgGradient: 'from-purple-500/20 to-indigo-600/20'
    },
    {
      value: '74%',
      label: 'Employee Participation',
      gradient: 'from-pink-400 via-rose-500 to-red-600',
      bgGradient: 'from-pink-500/20 to-red-600/20'
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-2xl">
            The Opportunity is Massive
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 font-medium drop-shadow-lg">
            Millions of workers are waiting for payday. Help them access their earned wages now.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Animated Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse`} />

              {/* Card */}
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
                {/* Decorative corner element */}
                <div className={`absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br ${stat.gradient} rounded-full blur-xl opacity-60 group-hover:opacity-100 animate-pulse`} />

                <div className="relative text-center">
                  <div className={`text-4xl md:text-5xl lg:text-6xl font-black mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent drop-shadow-2xl tracking-tight`}>
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-blue-100 font-semibold leading-tight">
                    {stat.label}
                  </div>
                </div>

                {/* Animated bottom accent */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r ${stat.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
