import { useNavigate } from 'react-router-dom';
import { ArrowRight, DollarSign, Clock, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';
import { Button } from '../shared/Button';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="animate-slide-up space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Financial Freedom, Instantly
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Access Your Earned Wages,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-pulse">
                Anytime
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              No more waiting for payday. Get <span className="font-bold text-green-600">instant access</span> to the money you've already earned.
              <span className="block mt-2 text-lg text-gray-600">No loans, no interest, no hidden fees.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => navigate('/employee')}
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                See Employee Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/employer')}
              >
                See Employer Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="group p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
                <div className="text-3xl font-bold text-white drop-shadow-lg">$250</div>
                <div className="text-xs text-green-50">Avg. saved vs payday loans</div>
              </div>
              <div className="group p-4 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
                <div className="text-3xl font-bold text-white drop-shadow-lg">30min</div>
                <div className="text-xs text-blue-50">Instant transfer</div>
              </div>
              <div className="group p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
                <div className="text-3xl font-bold text-white drop-shadow-lg">10M+</div>
                <div className="text-xs text-purple-50">Active users</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative lg:h-[600px] flex items-center justify-center animate-fade-in">
            <div className="relative">
              {/* Main Card with animated gradient border */}
              <div className="relative p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl animate-pulse">
                <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg animate-bounce">
                      <DollarSign className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 font-medium">Available Balance</div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        $800.00
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hours worked</span>
                      <span className="font-bold text-purple-600">64 / 80</span>
                    </div>
                    <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="absolute h-full w-[80%] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse shadow-lg" />
                    </div>
                  </div>

                  <Button className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all" size="lg">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Get Cash Now
                  </Button>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-5 py-3 rounded-2xl text-sm font-bold shadow-2xl animate-bounce">
                <Clock className="w-5 h-5 inline mr-2" />
                Instant Access!
              </div>

              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-blue-400 to-cyan-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xl animate-pulse">
                <Shield className="w-4 h-4 inline mr-1" />
                100% Secure
              </div>

              <div className="absolute top-1/2 -right-8 bg-gradient-to-r from-purple-400 to-pink-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xl animate-bounce delay-300">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                $0 fees ACH
              </div>

              <div className="absolute -top-2 left-1/4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg animate-pulse delay-700">
                <Zap className="w-3 h-3 inline mr-1" />
                No credit check
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
