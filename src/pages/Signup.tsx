import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { WebGLBackground } from '@/components/WebGLBackground';
import { Mail, Lock, Shield, Zap, Globe, User, Building2, Eye, EyeOff, Check } from 'lucide-react';

const features = [
  {
    icon: Shield,
    text: 'Vetted professionals and secure payments',
  },
  {
    icon: Zap,
    text: 'Fast-track hiring with AI matching',
  },
  {
    icon: Globe,
    text: 'Join a community of 2M+ members',
  },
];

type UserType = 'freelancer' | 'company';

export function Signup() {
  const [userType, setUserType] = useState<UserType>('freelancer');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-white font-['Space_Grotesk',sans-serif] relative">
      {/* Fullscreen Background Layer */}
      <WebGLBackground />
      
      {/* Hero Left Section */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-12 lg:p-20">
        {/* Logo and Navigation */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <span className="text-slate-900 font-bold text-2xl tracking-tight">FreelanceHub</span>
        </div>

        {/* Content Area */}
        <div className="max-w-xl">
          <h1 className="text-6xl font-bold text-slate-800 leading-[1.1] mb-8 tracking-tighter">
            Scale your vision with elite talent.
          </h1>
          <p className="text-slate-500 text-xl mb-12 font-medium leading-relaxed">
            Connect with top-tier freelancers or find your next career-defining project in our global marketplace.
          </p>

          {/* Feature List */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-5">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 border border-blue-100">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-slate-700 font-semibold text-lg">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-sm font-medium text-slate-400">
          © 2024 FreelanceHub Inc. All rights reserved.
        </p>
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white/80 backdrop-blur-3xl lg:border-l border-slate-100 relative z-20">
        <div className="w-full max-w-md">
          {/* Welcome Text */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">Get started today</h2>
            <p className="text-slate-500 font-medium">Join the elite network of freelancers and companies.</p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-8">
            <button className="flex-1 py-3 text-sm font-bold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-400/50">
              Sign Up
            </button>
            <Link
              to="/login"
              className="flex-1 py-3 text-sm font-bold text-slate-500 text-center rounded-xl hover:text-slate-800 transition-all"
            >
              Log In
            </Link>
          </div>

          {/* User Type Selection Cards (As seen in the photo) */}
          <div className="mb-8">
            <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block ml-1">
              I want to join as a:
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setUserType('freelancer')}
                className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                  userType === 'freelancer'
                    ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-600/5'
                    : 'border-slate-100 bg-slate-50/30 hover:border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    userType === 'freelancer' ? 'bg-blue-600' : 'bg-slate-100'
                  }`}>
                    <User className={`w-6 h-6 ${userType === 'freelancer' ? 'text-white' : 'text-slate-600'}`} />
                  </div>
                  {userType === 'freelancer' && (
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <p className="font-bold text-slate-900 text-lg">Freelancer</p>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">Looking for work</p>
              </button>

              <button
                type="button"
                onClick={() => setUserType('company')}
                className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                  userType === 'company'
                    ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-600/5'
                    : 'border-slate-100 bg-slate-50/30 hover:border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    userType === 'company' ? 'bg-blue-600' : 'bg-slate-100'
                  }`}>
                    <Building2 className={`w-6 h-6 ${userType === 'company' ? 'text-white' : 'text-slate-600'}`} />
                  </div>
                  {userType === 'company' && (
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <p className="font-bold text-slate-900 text-lg">Company</p>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">Want to hire</p>
              </button>
            </div>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-600 ml-1">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 bg-slate-50/50 border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-blue-600/5 transition-all text-lg font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-600 ml-1">Password</Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-14 bg-slate-50/50 border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-blue-600/5 transition-all text-lg font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 p-1 ml-1">
              <Checkbox
                id="terms"
                checked={agreed}
                onCheckedChange={(checked) => setAgreed(checked as boolean)}
                className="mt-1 w-5 h-5 border-2"
              />
              <Label htmlFor="terms" className="text-sm font-medium text-slate-500 leading-relaxed cursor-pointer select-none">
                By signing up, I agree to the{' '}
                <Link to="#" className="text-blue-600 font-bold hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="#" className="text-blue-600 font-bold hover:underline">
                  Privacy Policy
                </Link>
                .
              </Label>
            </div>

            <Button
              type="submit"
              disabled={!agreed}
              className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-lg font-bold group shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
            >
              Create Account
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Button>
          </form>

          <p className="text-center mt-8 text-slate-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-bold hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
