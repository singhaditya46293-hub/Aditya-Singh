/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Wrench, 
  Car, 
  Battery, 
  Truck, 
  MapPin, 
  Phone, 
  User, 
  Shield, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ArrowLeft,
  Settings,
  CreditCard,
  Wallet,
  History,
  Star,
  Camera,
  CloudRain,
  Moon,
  TrendingUp,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Fuel,
  Key,
  Anchor,
  Droplets,
  Sparkles,
  Ticket,
  Plus,
  MessageSquare,
  AlertTriangle,
  Bell,
  Search,
  Bike,
  ShieldCheck,
  UserCheck,
  Hash,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from './utils';
import { User as UserType, Job, Vehicle, DEFAULT_PRICING, UserRole, PromoCode } from './types';

// --- Components ---

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  isLoading, 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger', isLoading?: boolean }) => {
  const variants = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200',
    secondary: 'bg-zinc-900 text-white hover:bg-zinc-800',
    outline: 'border border-zinc-200 text-zinc-700 hover:bg-zinc-50',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  return (
    <button 
      className={cn(
        'w-full py-4 px-6 rounded-2xl font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2',
        variants[variant],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : children}
    </button>
  );
};

const Input = ({ label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string, error?: string }) => (
  <div className="space-y-1.5 w-full">
    <label className="text-sm font-medium text-zinc-500 ml-1">{label}</label>
    <input 
      className={cn(
        "w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all",
        error && "border-red-500 focus:ring-red-500/20 focus:border-red-500"
      )}
      {...props}
    />
    {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
  </div>
);

const Card = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div 
    className={cn("bg-white rounded-3xl p-6 shadow-sm border border-zinc-100", className)}
    {...props}
  >
    {children}
  </div>
);

// --- App Logic ---

export default function App() {
  const [view, setView] = useState<'role_selection' | 'auth' | 'customer_dashboard' | 'customer_wallet' | 'customer_history' | 'customer_profile' | 'booking' | 'tracking' | 'partner_dashboard'>('role_selection');
  const [selectedRole, setSelectedRole] = useState<'customer' | 'partner'>('customer');
  const [user, setUser] = useState<UserType | null>(null);
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [isMonsoonActive, setIsMonsoonActive] = useState(false);
  const [transactions, setTransactions] = useState<{id: string, type: 'credit' | 'debit', amount: number, title: string, date: number}[]>([
    { id: 't1', type: 'credit', amount: 500, title: 'Welcome Bonus', date: Date.now() - 86400000 },
  ]);
  const [jobHistory, setJobHistory] = useState<Job[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    { code: 'WELCOME100', discountType: 'fixed', value: 100, minOrderValue: 500 },
    { code: 'SAVE20', discountType: 'percentage', value: 20, minOrderValue: 1000 },
  ]);
  
  // Mock data for mechanics
  const mechanics = [
    { id: 'm1', name: 'Rajesh Kumar', rating: 4.8, reviewCount: 124, distance: '1.2 km', phone: '+91 9876543210' },
    { id: 'm2', name: 'Amit Singh', rating: 4.9, reviewCount: 89, distance: '2.5 km', phone: '+91 9876543211' },
  ];

  // --- Role Selection View ---
  const RoleSelectionView = () => {
    const roles = [
      { id: 'customer', title: 'Customer Login', desc: 'I need roadside assistance', icon: User, color: 'bg-indigo-50 text-indigo-600', activeColor: 'bg-indigo-600 text-white' },
      { id: 'partner', title: 'Partner Login', desc: 'I am a mechanic/service provider', icon: Wrench, color: 'bg-slate-100 text-slate-600', activeColor: 'bg-slate-900 text-white' },
    ];

    const quotes = [
      "Reliability is the key to every journey.",
      "Help is just a tap away.",
      "Your safety, our priority."
    ];

    return (
      <div className="min-h-screen bg-white flex flex-col p-6 justify-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-60" />
        
        <div className="max-w-md mx-auto w-full space-y-10 relative z-10">
          <div className="text-center space-y-4">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-indigo-soft rotate-6"
            >
              <Shield className="text-white w-10 h-10 -rotate-6" />
            </motion.div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight font-display">Vroomy <span className="text-indigo-600">Swift</span></h1>
            <p className="text-slate-500 font-medium">Ultra-fast roadside assistance at your fingertips</p>
          </div>

          <div className="relative h-56 rounded-[2.5rem] overflow-hidden shadow-premium border-4 border-white group">
            <img 
              src="https://picsum.photos/seed/roadassist_pro/800/600" 
              alt="Vroomy Swift Assistance" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-8">
              <div className="space-y-1">
                <p className="text-white text-lg font-bold font-display">Always by your side</p>
                <p className="text-indigo-200 text-sm font-medium">24/7 Professional Support</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] text-center mb-6">Select your login</p>
            {roles.map((role, i) => (
              <motion.button
                key={role.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  setSelectedRole(role.id as any);
                  setView('auth');
                }}
                className="w-full bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all flex items-center gap-5 text-left active:scale-[0.98] group"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110", role.color, "group-hover:" + role.activeColor)}>
                  <role.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 font-display">{role.title}</h3>
                  <p className="text-sm text-slate-500">{role.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </motion.button>
            ))}
          </div>

          <div className="text-center pt-4">
            <p className="text-slate-400 italic text-sm font-medium">"{quotes[Math.floor(Date.now() / 86400000) % quotes.length]}"</p>
          </div>
        </div>
      </div>
    );
  };

  // --- Auth View ---
  const AuthView = () => {
    const [isSignUp, setIsSignUp] = useState(true);
    const [authStep, setAuthStep] = useState<'input' | 'otp'>('input');
    const [formData, setFormData] = useState({ email: '', mobile: '', password: '', name: '' });
    const [otp, setOtp] = useState(['', '', '', '']);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const roleConfig = {
      customer: { title: 'Customer', theme: 'bg-indigo-600', text: 'text-indigo-600', hover: 'hover:bg-indigo-700', light: 'bg-indigo-50' },
      partner: { title: 'Partner', theme: 'bg-slate-900', text: 'text-slate-900', hover: 'hover:bg-slate-800', light: 'bg-slate-100' },
    }[selectedRole as 'customer' | 'partner'];

    const validate = () => {
      const newErrors: Record<string, string> = {};
      
      if (isSignUp && !formData.name) newErrors.name = 'Full name is required';
      
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';

      if (!formData.mobile) newErrors.mobile = 'Mobile number is required';
      else if (!/^[6-9]\d{9}$/.test(formData.mobile)) newErrors.mobile = 'Invalid 10-digit mobile number';

      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters required';

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleInitialSubmit = () => {
      if (!validate()) return;
      setAuthStep('otp');
    };

    const handleOtpChange = (index: number, value: string) => {
      if (value.length > 1) return;
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    };

    const handleVerifyOtp = () => {
      if (otp.some(digit => !digit)) {
        alert('Please enter complete OTP');
        return;
      }
      
      const newUser: UserType = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        mobile: formData.mobile,
        name: formData.name || formData.email.split('@')[0],
        role: selectedRole,
        walletBalance: selectedRole === 'customer' ? 500 : 0,
        rating: 5.0,
        reviewCount: 0,
      };
      setUser(newUser);
      
      if (selectedRole === 'customer') setView('customer_dashboard');
      else if (selectedRole === 'partner') setView('partner_dashboard');
    };

    return (
      <div className="min-h-screen bg-white flex flex-col p-6">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full space-y-8">
          <button 
            onClick={() => authStep === 'otp' ? setAuthStep('input') : setView('role_selection')}
            className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-[0.15em] hover:text-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {authStep === 'otp' ? 'Back to details' : 'Back to roles'}
          </button>

          <div className="text-center space-y-3">
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-premium", roleConfig.theme)}>
              <Shield className="text-white w-10 h-10" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 font-display">{roleConfig.title}</h1>
            <p className="text-slate-500 font-medium">
              {authStep === 'input' 
                ? (isSignUp ? 'Join our professional network' : 'Welcome back to your dashboard')
                : `Verify your mobile number ending in ${formData.mobile.slice(-4)}`
              }
            </p>
          </div>

          <AnimatePresence mode="wait">
            {authStep === 'input' ? (
              <motion.div 
                key="input"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="space-y-6"
              >
                <Card className="space-y-5 border-slate-100 shadow-premium">
                  <h2 className="text-xl font-bold text-slate-900 font-display">{isSignUp ? 'Create Account' : 'Sign In'}</h2>
                  
                  {isSignUp && (
                    <Input 
                      label="Full Name" 
                      placeholder="Enter your full name" 
                      value={formData.name}
                      error={errors.name}
                      onChange={e => {
                        setFormData({...formData, name: e.target.value});
                        if (errors.name) setErrors({...errors, name: ''});
                      }}
                    />
                  )}

                  <Input 
                    label="Email Address" 
                    placeholder="name@company.com" 
                    value={formData.email}
                    error={errors.email}
                    onChange={e => {
                      setFormData({...formData, email: e.target.value});
                      if (errors.email) setErrors({...errors, email: ''});
                    }}
                  />
                  
                  <Input 
                    label="Mobile Number" 
                    placeholder="10-digit mobile number" 
                    value={formData.mobile}
                    error={errors.mobile}
                    onChange={e => {
                      setFormData({...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10)});
                      if (errors.mobile) setErrors({...errors, mobile: ''});
                    }}
                  />

                  <Input 
                    label="Password" 
                    type="password" 
                    placeholder="Create a strong password" 
                    value={formData.password}
                    error={errors.password}
                    onChange={e => {
                      setFormData({...formData, password: e.target.value});
                      if (errors.password) setErrors({...errors, password: ''});
                    }}
                  />
                  <Button onClick={handleInitialSubmit} className={cn("mt-4 h-14 text-lg", roleConfig.theme)}>
                    {isSignUp ? 'Continue' : 'Sign In'}
                  </Button>
                </Card>

                <p className="text-center text-sm text-slate-500 font-medium">
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button 
                    onClick={() => setIsSignUp(!isSignUp)}
                    className={cn("font-bold hover:underline", roleConfig.text)}
                  >
                    {isSignUp ? 'Sign In' : 'Sign Up'}
                  </button>
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="otp"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-8"
              >
                <Card className="space-y-8 border-slate-100 shadow-premium py-10">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900 font-display">Verify OTP</h2>
                    <p className="text-sm text-slate-500">We've sent a 4-digit code to your mobile</p>
                  </div>

                  <div className="flex justify-center gap-4">
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="number"
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        className="w-14 h-16 text-center text-2xl font-bold bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    <Button onClick={handleVerifyOtp} className={cn("h-14 text-lg", roleConfig.theme)}>
                      Verify & {isSignUp ? 'Register' : 'Login'}
                    </Button>
                    <button 
                      onClick={() => alert('OTP resent successfully!')}
                      className="w-full text-center text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                      Resend Code in 00:45
                    </button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  // --- Customer Components ---
  const CustomerNavigation = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 flex justify-around items-center z-20">
      {[
        { id: 'customer_dashboard', icon: Car, label: 'Home' },
        { id: 'customer_history', icon: History, label: 'History' },
        { id: 'customer_wallet', icon: Wallet, label: 'Wallet' },
        { id: 'customer_profile', icon: User, label: 'Profile' },
      ].map(item => (
        <button 
          key={item.id}
          onClick={() => setView(item.id as any)}
          className={cn("flex flex-col items-center gap-1 transition-all duration-300", view === item.id ? "text-indigo-600 scale-110" : "text-slate-400")}
        >
          <item.icon className={cn("w-6 h-6", view === item.id ? "fill-indigo-600/10" : "")} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          {view === item.id && <motion.div layoutId="nav-dot" className="w-1 h-1 bg-indigo-600 rounded-full mt-0.5" />}
        </button>
      ))}
    </nav>
  );

  const CustomerHeader = ({ title, showBack = false }: { title: string, showBack?: boolean }) => (
    <header className="bg-white p-6 sticky top-0 z-10 border-b border-slate-100 flex items-center gap-4">
      {showBack && (
        <button onClick={() => setView('customer_dashboard')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
      )}
      <h1 className="text-xl font-bold text-slate-900 flex-1 font-display">{title}</h1>
      <button className="p-2 hover:bg-slate-100 rounded-full relative transition-colors">
        <Bell className="w-5 h-5 text-slate-600" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white" />
      </button>
    </header>
  );

  // --- Customer Dashboard ---
  const CustomerDashboard = () => {
    const services = [
      { id: 'repair', name: 'Repairing', icon: Wrench, color: 'bg-blue-50 text-blue-600' },
      { id: 'tire', name: 'Flat Tire', icon: Car, color: 'bg-orange-50 text-orange-600' },
      { id: 'battery', name: 'Battery Jump', icon: Battery, color: 'bg-amber-50 text-amber-600' },
      { id: 'towing', name: 'Towing', icon: Truck, color: 'bg-purple-50 text-purple-600' },
      { id: 'fuel', name: 'Fuel Delivery', icon: Fuel, color: 'bg-red-50 text-red-600' },
      { id: 'lockout', name: 'Lockout', icon: Key, color: 'bg-slate-100 text-slate-600' },
      { id: 'winching', name: 'Winching', icon: Anchor, color: 'bg-indigo-50 text-indigo-600' },
      { id: 'wash', name: 'Car Wash', icon: Droplets, color: 'bg-cyan-50 text-cyan-600' },
      { id: 'detailing', name: 'Detailing', icon: Sparkles, color: 'bg-pink-50 text-pink-600' },
    ];

    return (
      <div className="min-h-screen bg-slate-50/50 pb-24">
        <header className="bg-white p-6 sticky top-0 z-10 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-indigo-soft">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em]">Live Location</p>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span className="text-sm font-bold text-slate-900">Connaught Place, Delhi</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setView('customer_profile')} className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </header>

        <main className="p-6 space-y-8">
          {/* Hero Wallet Card */}
          <section>
            <Card className="bg-slate-900 text-white p-8 relative overflow-hidden border-none shadow-premium group">
              <div className="relative z-10 space-y-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-2">Available Credits</p>
                  <h3 className="text-4xl font-black font-display tracking-tight">{formatCurrency(user?.walletBalance || 0)}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setView('customer_wallet')} 
                    className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-900/20"
                  >
                    <Plus className="w-4 h-4" /> Add Funds
                  </button>
                  <button 
                    onClick={() => setView('customer_wallet')} 
                    className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl text-sm font-bold backdrop-blur-md transition-all"
                  >
                    History
                  </button>
                </div>
              </div>
              <Wallet className="absolute -right-6 -bottom-6 w-40 h-40 text-white/5 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
            </Card>
          </section>

          {/* Active Job Card */}
          {activeJob && activeJob.status !== 'completed' && (
            <motion.section initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <Card className="flex items-center justify-between p-6 border-indigo-100 bg-indigo-50/30 shadow-premium group">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm group-hover:scale-110 transition-transform">
                    <Clock className="w-7 h-7 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-0.5">Active Request</p>
                    <p className="font-bold text-slate-900 font-display capitalize">{activeJob.serviceType} Service</p>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      <p className="text-xs text-slate-500 font-medium capitalize">{activeJob.status.replace('_', ' ')}</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setView('tracking')} 
                  className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 active:scale-95 transition-all"
                >
                  Track Live
                </button>
              </Card>
            </motion.section>
          )}

          {/* Quick Services */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 font-display">Premium Services</h2>
              <button 
                onClick={() => alert('SOS Emergency Alert Sent!')}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-2xl text-[10px] font-black flex items-center gap-2 border border-red-100 animate-pulse"
              >
                <AlertTriangle className="w-3 h-3" /> SOS EMERGENCY
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {services.map(service => (
                <button 
                  key={service.id}
                  onClick={() => {
                    setActiveJob({
                      id: Math.random().toString(36).substr(2, 9),
                      customerId: user?.id || '',
                      status: 'searching',
                      serviceType: service.id as any,
                      location: 'Connaught Place, Delhi',
                      vehicle: { type: '', number: '', model: '' },
                      issueDescription: '',
                      visitFee: DEFAULT_PRICING.visitFee,
                      laborFee: ['repair', 'winching', 'detailing'].includes(service.id) ? DEFAULT_PRICING.laborTiers.tier2 : DEFAULT_PRICING.laborTiers.tier1,
                      partsCost: 0,
                      platformFee: DEFAULT_PRICING.basePlatformFee,
                      nightFee: 0,
                      surgeMultiplier: isMonsoonActive ? DEFAULT_PRICING.monsoonMultiplier : 1,
                      isApprovedByCustomer: false,
                      isNightShift: false,
                      isMonsoonSurge: isMonsoonActive,
                      createdAt: Date.now()
                    });
                    setView('booking');
                  }}
                  className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-premium transition-all flex flex-col items-center text-center gap-3 active:scale-95 group"
                >
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", service.color)}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">{service.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Promotional Banner */}
          <section className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-indigo-soft group">
            <div className="relative z-10 space-y-4 max-w-[70%]">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                <Sparkles className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Limited Offer</span>
              </div>
              <h3 className="text-2xl font-bold font-display leading-tight">Monsoon Safety Package</h3>
              <p className="text-indigo-100 text-sm font-medium opacity-90">Comprehensive 24-point checkup for your vehicle.</p>
              <button 
                className="bg-white text-indigo-600 px-6 py-3 rounded-2xl text-sm font-bold transition-all hover:shadow-lg active:scale-95" 
                onClick={() => alert('Offer claimed!')}
              >
                Claim 20% Discount
              </button>
            </div>
            <CloudRain className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
          </section>

          {/* Pro Tips */}
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xl font-bold text-slate-900 font-display">Pro Safety Tips</h2>
              <button className="text-xs font-bold text-indigo-600">See All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
              {[
                { title: 'Tire Pressure', desc: 'Check weekly for optimal fuel efficiency.', icon: Car, color: 'bg-blue-600' },
                { title: 'Battery Care', desc: 'Avoid short trips to keep battery charged.', icon: Battery, color: 'bg-amber-500' },
                { title: 'Night Safety', desc: 'Clean windshields for better visibility.', icon: Moon, color: 'bg-slate-900' },
              ].map((tip, i) => (
                <Card key={i} className="min-w-[260px] p-6 space-y-4 border-slate-100 shadow-premium">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg", tip.color)}>
                    <tip.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 font-display">{tip.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{tip.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="py-10 text-center space-y-3">
            <div className="w-12 h-1 bg-slate-200 mx-auto rounded-full" />
            <p className="text-slate-400 italic text-sm font-medium px-8">"Excellence is not a skill, it's an attitude towards safety."</p>
          </section>
        </main>
        <CustomerNavigation />
      </div>
    );
  };

  const WalletView = () => {
    const [isAddingFunds, setIsAddingFunds] = useState(false);
    const [amount, setAmount] = useState('');

    const handleAddFunds = () => {
      const val = parseFloat(amount);
      if (isNaN(val) || val <= 0) return;
      
      setUser(prev => prev ? { ...prev, walletBalance: prev.walletBalance + val } : null);
      setTransactions(prev => [
        { id: Math.random().toString(36).substr(2, 9), type: 'credit', amount: val, title: 'Added Funds', date: Date.now() },
        ...prev
      ]);
      setIsAddingFunds(false);
      setAmount('');
    };

    return (
      <div className="min-h-screen bg-zinc-50 pb-24">
        <CustomerHeader title="My Wallet" />
        <main className="p-6 space-y-6">
          <Card className="bg-zinc-900 text-white p-8 space-y-6 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Available Balance</p>
              <h2 className="text-4xl font-bold">{formatCurrency(user?.walletBalance || 0)}</h2>
              <div className="flex gap-3 mt-8">
                <button 
                  onClick={() => setIsAddingFunds(true)}
                  className="flex-1 bg-emerald-600 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add Funds
                </button>
                <button className="flex-1 bg-white/10 py-3 rounded-2xl font-bold text-sm">Withdraw</button>
              </div>
            </div>
            <Wallet className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5" />
          </Card>

          <section className="space-y-4">
            <h3 className="font-bold text-zinc-900">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.map(t => (
                <Card key={t.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", t.type === 'credit' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600")}>
                      {t.type === 'credit' ? <Plus className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5 rotate-180" />}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-zinc-900">{t.title}</p>
                      <p className="text-[10px] text-zinc-500">{new Date(t.date).toLocaleDateString()} • {new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <p className={cn("font-bold", t.type === 'credit' ? "text-emerald-600" : "text-red-600")}>
                    {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        </main>

        <AnimatePresence>
          {isAddingFunds && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
              <motion.div 
                initial={{ y: 100, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                exit={{ y: 100, opacity: 0 }}
                className="w-full max-w-md"
              >
                <Card className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold">Add Funds</h3>
                    <button onClick={() => setIsAddingFunds(false)} className="p-2 hover:bg-zinc-100 rounded-full"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="space-y-4">
                    <Input 
                      label="Amount (INR)" 
                      type="number" 
                      placeholder="Enter amount" 
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                    />
                    <div className="grid grid-cols-3 gap-2">
                      {[500, 1000, 2000].map(v => (
                        <button 
                          key={v} 
                          onClick={() => setAmount(v.toString())}
                          className="py-2 border border-zinc-200 rounded-xl text-xs font-bold hover:bg-zinc-50"
                        >
                          +{v}
                        </button>
                      ))}
                    </div>
                    <Button onClick={handleAddFunds}>Proceed to Pay</Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <CustomerNavigation />
      </div>
    );
  };

  const HistoryView = () => {
    return (
      <div className="min-h-screen bg-zinc-50 pb-24">
        <CustomerHeader title="Service History" />
        <main className="p-6 space-y-4">
          {jobHistory.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto">
                <History className="w-10 h-10 text-zinc-300" />
              </div>
              <p className="text-zinc-500">No past services yet.</p>
              <Button variant="outline" onClick={() => setView('customer_dashboard')}>Book Your First Service</Button>
            </div>
          ) : (
            jobHistory.map(job => (
              <Card key={job.id} className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center">
                      <Wrench className="w-6 h-6 text-zinc-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 capitalize">{job.serviceType}</h4>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{new Date(job.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded uppercase">Completed</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                  <span className="font-bold text-zinc-900">{formatCurrency(job.visitFee + job.laborFee + job.platformFee + job.partsCost)}</span>
                </div>
              </Card>
            ))
          )}
        </main>
        <CustomerNavigation />
      </div>
    );
  };

  const ProfileView = () => {
    const sections = [
      {
        title: 'Account Settings',
        items: [
          { icon: User, label: 'Personal Information', value: user?.name, color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: Car, label: 'My Vehicles', value: '2 Saved', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { icon: MapPin, label: 'Saved Addresses', value: '3 Locations', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ]
      },
      {
        title: 'Payments & Security',
        items: [
          { icon: CreditCard, label: 'Payment Methods', value: 'Visa •••• 4242', color: 'text-purple-600', bg: 'bg-purple-50' },
          { icon: Shield, label: 'Security & Privacy', value: 'Strong', color: 'text-amber-600', bg: 'bg-amber-50' },
        ]
      },
      {
        title: 'Support',
        items: [
          { icon: Phone, label: 'Help Center', value: '', color: 'text-slate-600', bg: 'bg-slate-100' },
          { icon: AlertCircle, label: 'Report an Issue', value: '', color: 'text-red-600', bg: 'bg-red-50' },
        ]
      }
    ];

    return (
      <div className="min-h-screen bg-slate-50/50 pb-24">
        <header className="bg-white p-6 border-b border-slate-100 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-extrabold text-slate-900 font-display">Profile</h1>
            <button className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        <main className="p-6 space-y-8">
          {/* Profile Header */}
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white shadow-premium">
                <img src={`https://picsum.photos/seed/${user?.id}/200/200`} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <button className="absolute -bottom-1 -right-1 p-2 bg-indigo-600 text-white rounded-xl shadow-lg border-2 border-white">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900 font-display">{user?.name}</h2>
              <p className="text-slate-500 text-sm font-medium">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-amber-700">{user?.rating.toFixed(1)}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.reviewCount} Reviews</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 bg-indigo-600 text-white border-none shadow-indigo-soft space-y-1">
              <p className="text-[10px] font-bold text-indigo-100 uppercase tracking-widest">Wallet Balance</p>
              <p className="text-xl font-black font-display">{formatCurrency(user?.walletBalance || 0)}</p>
            </Card>
            <Card className="p-4 bg-white border-slate-100 shadow-premium space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Services</p>
              <p className="text-xl font-black text-slate-900 font-display">{jobHistory.length}</p>
            </Card>
          </div>

          {/* Menu Sections */}
          <div className="space-y-8">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">{section.title}</h3>
                <div className="space-y-3">
                  {section.items.map((item, i) => (
                    <button 
                      key={i} 
                      onClick={() => alert(`${item.label} feature coming soon!`)}
                      className="w-full bg-white p-4 rounded-3xl border border-slate-100 flex items-center gap-4 hover:bg-slate-50 transition-all active:scale-[0.99] group shadow-sm hover:shadow-premium"
                    >
                      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", item.bg, item.color)}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold text-slate-900 font-display">{item.label}</p>
                        {item.value && <p className="text-xs text-slate-500 font-medium">{item.value}</p>}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Button 
            variant="outline" 
            onClick={() => setView('role_selection')} 
            className="w-full text-red-600 border-red-100 hover:bg-red-50 h-14 rounded-3xl font-bold"
          >
            <LogOut className="w-5 h-5" /> Sign Out
          </Button>

          <p className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em] pb-8">Version 2.4.0 (Pro)</p>
        </main>
        <CustomerNavigation />
      </div>
    );
  };

  // --- Booking Flow ---
  const BookingView = () => {
    const [step, setStep] = useState(1);
    const [vehicleInfo, setVehicleInfo] = useState<Vehicle>({ type: 'Car', number: '', model: '' });
    const [issue, setIssue] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
      const newErrors: Record<string, string> = {};
      
      if (!vehicleInfo.model) newErrors.model = 'Vehicle model is required';
      
      // Indian Vehicle Number Format: DL 01 AB 1234
      const vehicleNumRegex = /^[A-Z]{2}\s\d{2}\s[A-Z]{1,2}\s\d{4}$/;
      if (!vehicleInfo.number) newErrors.number = 'Vehicle number is required';
      else if (!vehicleNumRegex.test(vehicleInfo.number.toUpperCase())) {
        newErrors.number = 'Format: DL 01 AB 1234';
      }

      if (!issue) newErrors.issue = 'Issue description is required';

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleBooking = () => {
      if (!validate()) return;
      setIsSearching(true);
      setTimeout(() => {
        setIsSearching(false);
        if (activeJob) {
          const now = new Date();
          const hour = now.getHours();
          const isNight = hour >= 23 || hour < 5;
          
          setActiveJob({
            ...activeJob,
            vehicle: { ...vehicleInfo, number: vehicleInfo.number.toUpperCase() },
            issueDescription: issue,
            status: 'assigned',
            mechanicId: 'm1',
            isNightShift: isNight,
            nightFee: isNight ? DEFAULT_PRICING.nightFee : 0,
            platformFee: DEFAULT_PRICING.basePlatformFee + (activeJob.laborFee * DEFAULT_PRICING.platformLaborPercent)
          });
          setView('tracking');
        }
      }, 2500);
    };

    if (isSearching) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center space-y-12">
          <div className="relative">
            <div className="w-40 h-40 border-4 border-indigo-50 rounded-[3rem]" />
            <motion.div 
              className="absolute inset-0 border-4 border-indigo-600 rounded-[3rem] border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center text-indigo-600 shadow-indigo-soft">
                <Shield className="w-10 h-10" />
              </div>
            </div>
            
            {/* Pulse effect */}
            <motion.div 
              className="absolute inset-0 bg-indigo-600/10 rounded-[3rem]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-slate-900 font-display tracking-tight">Finding Your Expert</h2>
            <p className="text-slate-500 font-medium max-w-[240px] mx-auto">Connecting with the highest-rated mechanics near your location...</p>
          </div>

          <div className="w-full max-w-xs space-y-4">
            {['Scanning nearby zones...', 'Analyzing provider ratings...', 'Securing best labor rates...'].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.8 }}
                className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">{text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col">
        <header className="bg-white p-6 border-b border-slate-100 flex items-center gap-4 sticky top-0 z-10">
          <button onClick={() => setView('customer_dashboard')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <h1 className="text-xl font-bold text-slate-900 font-display">Vehicle Details</h1>
        </header>

        <main className="p-6 flex-1 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 font-display tracking-tight">Register Vehicle</h2>
            <p className="text-sm text-slate-500 font-medium">Please provide accurate information for faster service.</p>
          </div>

          <Card className="p-6 space-y-6 border-slate-100 shadow-premium">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Vehicle Category</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'Car', icon: Car },
                  { id: 'Bike', icon: Bike }
                ].map(type => (
                  <button 
                    key={type.id}
                    onClick={() => setVehicleInfo({...vehicleInfo, type: type.id as any})}
                    className={cn(
                      "flex items-center justify-center gap-3 py-4 rounded-2xl border-2 font-bold transition-all active:scale-95",
                      vehicleInfo.type === type.id 
                        ? "border-indigo-600 bg-indigo-50 text-indigo-600 shadow-indigo-soft" 
                        : "border-slate-100 text-slate-400 bg-slate-50/50"
                    )}
                  >
                    <type.icon className="w-5 h-5" />
                    {type.id}
                  </button>
                ))}
              </div>
            </div>

            <Input 
              label="Vehicle Model" 
              placeholder="e.g. Maruti Swift VXI" 
              value={vehicleInfo.model}
              error={errors.model}
              onChange={e => {
                setVehicleInfo({...vehicleInfo, model: e.target.value});
                if (errors.model) setErrors({...errors, model: ''});
              }}
            />

            <Input 
              label="Registration Number" 
              placeholder="DL 01 AB 1234" 
              value={vehicleInfo.number}
              error={errors.number}
              className="uppercase font-mono tracking-widest"
              onChange={e => {
                setVehicleInfo({...vehicleInfo, number: e.target.value.toUpperCase()});
                if (errors.number) setErrors({...errors, number: ''});
              }}
            />

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Describe the Issue</label>
              <textarea 
                className={cn(
                  "w-full px-4 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all min-h-[120px] text-sm font-medium",
                  errors.issue && "border-red-500 focus:ring-red-500/10 focus:border-red-500"
                )}
                placeholder="Tell us what happened (e.g. engine overheating, flat tire)..."
                value={issue}
                onChange={e => {
                  setIssue(e.target.value);
                  if (errors.issue) setErrors({...errors, issue: ''});
                }}
              />
              {errors.issue && <p className="text-[10px] font-bold text-red-500 ml-1 uppercase tracking-wider">{errors.issue}</p>}
            </div>
          </Card>

          <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-amber-900 font-display">Safe & Secure</h4>
              <p className="text-xs text-amber-700 font-medium leading-relaxed">All our partners are background-verified and carry professional-grade equipment.</p>
            </div>
          </div>
        </main>

        <div className="p-6 bg-white border-t border-slate-100 sticky bottom-0">
          <Button onClick={handleBooking} className="h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold text-lg">
            Find Nearby Expert
          </Button>
        </div>
      </div>
    );
  };

  // --- Tracking View ---
  const TrackingView = () => {
    if (!activeJob) return null;

    const mechanic = mechanics[0];
    
    const [promoInput, setPromoInput] = useState('');
    const [promoError, setPromoError] = useState('');
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');
    const [isRated, setIsRated] = useState(false);

    const calculateTotal = () => {
      const { visitFee, laborFee, platformFee, partsCost, nightFee, surgeMultiplier, appliedPromo } = activeJob;
      let total = visitFee + (laborFee * surgeMultiplier) + platformFee + partsCost + nightFee;
      
      if (appliedPromo) {
        if (appliedPromo.discountType === 'fixed') {
          total = Math.max(0, total - appliedPromo.value);
        } else {
          total = Math.max(0, total * (1 - appliedPromo.value / 100));
        }
      }
      return total;
    };

    const handleApplyPromo = () => {
      const promo = promoCodes.find(p => p.code === promoInput.toUpperCase());
      if (!promo) {
        setPromoError('Invalid promo code');
        return;
      }
      const currentTotal = calculateTotal();
      if (currentTotal < promo.minOrderValue) {
        setPromoError(`Min order value ${formatCurrency(promo.minOrderValue)} required`);
        return;
      }
      setActiveJob({ ...activeJob, appliedPromo: promo });
      setPromoInput('');
      setPromoError('');
    };

    const handleWalletPayment = () => {
      const total = calculateTotal();
      if (!user || user.walletBalance < total) {
        alert('Insufficient wallet balance. Please add funds.');
        return;
      }
      
      setUser({ ...user, walletBalance: user.walletBalance - total });
      setTransactions(prev => [
        { id: Math.random().toString(36).substr(2, 9), type: 'debit', amount: total, title: `${activeJob.serviceType.charAt(0).toUpperCase() + activeJob.serviceType.slice(1)} Service`, date: Date.now() },
        ...prev
      ]);
      setJobHistory(prev => [{ ...activeJob, status: 'completed', paymentMethod: 'wallet' }, ...prev]);
      setActiveJob({ ...activeJob, status: 'completed', paymentMethod: 'wallet' });
    };

    const handleApprove = () => {
      setActiveJob({ ...activeJob, isApprovedByCustomer: true, status: 'in_progress' });
    };

    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col">
        <header className="bg-white p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
          <button onClick={() => setView('customer_dashboard')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <h1 className="text-xl font-bold text-slate-900 font-display">Service Tracking</h1>
          <div className="w-10" />
        </header>

        <main className="p-6 flex-1 space-y-8 overflow-y-auto pb-32">
          {/* Mechanic Card */}
          <Card className="p-6 flex items-center gap-5 border-slate-100 shadow-premium">
            <div className="relative">
              <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden border-2 border-white shadow-lg">
                <img src={`https://picsum.photos/seed/${mechanic.id}/200/200`} alt="Mechanic" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-lg font-bold text-slate-900 font-display">{mechanic.name}</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-amber-700">{mechanic.rating}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{mechanic.distance} away</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => alert('Chat feature coming soon!')}
                className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white hover:bg-slate-800 transition-colors">
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </Card>

          {/* Status Timeline */}
          <div className="space-y-6">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Service Progress</h2>
            <div className="space-y-8 relative ml-4">
              <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-100" />
              {[
                { label: 'Request Received', status: 'completed', icon: CheckCircle2 },
                { label: 'Expert Assigned', status: 'completed', icon: UserCheck },
                { label: 'Expert on the way', status: activeJob.status === 'assigned' ? 'active' : 'completed', icon: Truck },
                { label: 'Work in Progress', status: activeJob.status === 'in_progress' ? 'active' : activeJob.status === 'completed' ? 'completed' : 'pending', icon: Wrench },
                { label: 'Service Completed', status: activeJob.status === 'completed' ? 'completed' : 'pending', icon: Sparkles },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-5 relative">
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center z-10 transition-all duration-500 shadow-sm",
                    step.status === 'completed' ? "bg-indigo-600 text-white" : 
                    step.status === 'active' ? "bg-indigo-50 text-indigo-600 ring-4 ring-indigo-50 animate-pulse" : 
                    "bg-white border border-slate-100 text-slate-300"
                  )}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className={cn(
                      "text-sm font-bold font-display",
                      step.status === 'completed' ? "text-slate-900" : 
                      step.status === 'active' ? "text-indigo-600" : 
                      "text-slate-400"
                    )}>{step.label}</span>
                    {step.status === 'active' && <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">In Progress</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approval Card */}
          {activeJob.status === 'pending_approval' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-2 border-indigo-500 bg-indigo-50/50 space-y-6 p-6 shadow-indigo-soft">
                <div className="flex items-center gap-3 text-indigo-700">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-display tracking-tight">Approval Required</h3>
                </div>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">The expert has added spare parts cost. Please review the updated invoice to proceed with the service.</p>
                <div className="bg-white p-5 rounded-3xl border border-indigo-100 space-y-3 shadow-sm">
                  <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span>Parts Cost</span>
                    <span className="text-slate-900">{formatCurrency(activeJob.partsCost)}</span>
                  </div>
                  <div className="h-px bg-slate-50" />
                  <div className="flex justify-between font-black text-xl text-slate-900 font-display">
                    <span>New Total</span>
                    <span>{formatCurrency(calculateTotal())}</span>
                  </div>
                </div>
                <Button onClick={handleApprove} className="h-14 rounded-2xl bg-indigo-600 shadow-lg">Approve & Continue</Button>
              </Card>
            </motion.div>
          )}

          {/* Invoice Card */}
          <Card className="p-8 space-y-6 border-slate-100 shadow-premium">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Invoice Breakdown</h3>
            <div className="space-y-4">
              <div className="space-y-3">
                {[
                  { label: 'Visit Fee', value: activeJob.visitFee },
                  { label: 'Labor Fee', value: activeJob.laborFee },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm font-medium">
                    <span className="text-slate-500">{item.label}</span>
                    <span className="text-slate-900 font-bold">{formatCurrency(item.value)}</span>
                  </div>
                ))}
                
                {activeJob.isMonsoonSurge && (
                  <div className="flex justify-between text-indigo-600 text-sm font-bold bg-indigo-50/50 p-2 rounded-lg">
                    <span className="flex items-center gap-2"><CloudRain className="w-4 h-4" /> Monsoon Surge (1.2x)</span>
                    <span>+{formatCurrency(activeJob.laborFee * 0.2)}</span>
                  </div>
                )}
                
                {activeJob.isNightShift && (
                  <div className="flex justify-between text-slate-900 text-sm font-bold bg-slate-100 p-2 rounded-lg">
                    <span className="flex items-center gap-2"><Moon className="w-4 h-4" /> Night Safety Fee</span>
                    <span>+{formatCurrency(activeJob.nightFee)}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-500">Platform Fee</span>
                  <span className="text-slate-900 font-bold">{formatCurrency(activeJob.platformFee)}</span>
                </div>

                {activeJob.partsCost > 0 && (
                  <div className="flex justify-between text-sm font-bold text-indigo-600">
                    <span>Parts Cost</span>
                    <span>{formatCurrency(activeJob.partsCost)}</span>
                  </div>
                )}
              </div>

              <div className="h-px bg-slate-100" />
              
              {activeJob.appliedPromo && (
                <div className="flex justify-between text-emerald-600 font-black text-sm uppercase tracking-widest bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <span className="flex items-center gap-2"><Ticket className="w-4 h-4" /> Promo ({activeJob.appliedPromo.code})</span>
                  <span>-{activeJob.appliedPromo.discountType === 'fixed' ? formatCurrency(activeJob.appliedPromo.value) : `${activeJob.appliedPromo.value}%`}</span>
                </div>
              )}

              <div className="flex justify-between items-end">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Total Payable</p>
                <p className="text-3xl font-black text-slate-900 font-display tracking-tight">{formatCurrency(calculateTotal())}</p>
              </div>
            </div>
          </Card>

          {/* Promo Section */}
          {!activeJob.appliedPromo && activeJob.status !== 'completed' && (
            <Card className="p-6 space-y-4 border-slate-100 shadow-premium bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 font-display">Apply Promo Code</h3>
              </div>
              <div className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="Enter code"
                  className="flex-1 px-5 py-4 rounded-2xl bg-slate-50 border-none text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all uppercase tracking-widest"
                  value={promoInput}
                  onChange={e => setPromoInput(e.target.value)}
                />
                <button 
                  onClick={handleApplyPromo}
                  className="bg-slate-900 text-white px-8 rounded-2xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[10px] text-red-500 font-black uppercase tracking-wider ml-1">{promoError}</p>}
            </Card>
          )}
        </main>

        {/* Payment Footer */}
        <AnimatePresence>
          {activeJob.status === 'in_progress' && activeJob.isApprovedByCustomer && (
            <motion.div 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]"
            >
              <Button onClick={handleWalletPayment} className="w-full h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold text-lg flex items-center justify-center gap-3">
                <Wallet className="w-6 h-6" /> Pay {formatCurrency(calculateTotal())} via Wallet
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion Modal */}
        <AnimatePresence>
          {activeJob.status === 'completed' && (
            <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex items-center justify-center p-8">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                className="w-full max-w-md"
              >
                <Card className="text-center space-y-8 p-10 border-none shadow-2xl">
                  {!isRated ? (
                    <>
                      <div className="w-24 h-24 bg-amber-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-amber-500 shadow-lg shadow-amber-500/10">
                        <Star className="w-12 h-12 fill-amber-500" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-3xl font-black text-slate-900 font-display tracking-tight">Rate Your Experience</h3>
                        <p className="text-sm text-slate-500 font-medium">How was the service provided by {mechanic.name}?</p>
                      </div>
                      <div className="flex justify-center gap-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star} 
                            onClick={() => setRating(star)}
                            className="transition-all active:scale-90"
                          >
                            <Star className={cn("w-10 h-10 transition-all", rating >= star ? "text-amber-400 fill-amber-400 scale-110 drop-shadow-md" : "text-slate-200")} />
                          </button>
                        ))}
                      </div>
                      <textarea 
                        placeholder="Share your feedback (optional)..."
                        className="w-full p-5 bg-slate-50 border-none rounded-3xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/10 min-h-[120px]"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                      />
                      <Button 
                        disabled={rating === 0}
                        onClick={() => setIsRated(true)}
                        className="h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold"
                      >
                        Submit Feedback
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-indigo-600 shadow-indigo-soft">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-3xl font-black text-slate-900 font-display tracking-tight">Thank You!</h3>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">Your rating helps us maintain the highest standards of service quality.</p>
                      </div>
                      <Button 
                        onClick={() => { setActiveJob(null); setView('customer_dashboard'); }}
                        className="h-14 rounded-2xl bg-slate-900 font-bold"
                      >
                        Return to Dashboard
                      </Button>
                    </>
                  )}
                </Card>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // --- Partner Dashboard ---
  const PartnerDashboard = () => {
    const [isOnline, setIsOnline] = useState(true);
    const [partsInput, setPartsInput] = useState('');
    const [partnerSubView, setPartnerSubView] = useState<'dashboard' | 'jobs' | 'earnings' | 'profile'>('dashboard');
    const [showCompletionSuccess, setShowCompletionSuccess] = useState(false);
    const [customerRating, setCustomerRating] = useState(0);
    const [customerReview, setCustomerReview] = useState('');
    const [isCustomerRated, setIsCustomerRated] = useState(false);

    const completionMessages = [
      "Great job, Rajesh! You've just helped another customer get back on the road.",
      "Excellent work! Your high rating is well-deserved.",
      "Fantastic! You're making a real difference today.",
      "Job well done! Your earnings have been updated.",
      "Success! Another happy customer thanks to your expertise."
    ];

    const earningMessages = [
      "You're on fire! Your earnings are up 12% this week.",
      "Keep it up! You're one of our top-performing partners.",
      "Great consistency! Your hard work is paying off.",
      "Awesome! You've reached 80% of your weekly goal.",
      "Impressive! Your dedication is reflected in your growth."
    ];

    const [randomCompletionMsg] = useState(() => completionMessages[Math.floor(Math.random() * completionMessages.length)]);
    const [randomEarningMsg] = useState(() => earningMessages[Math.floor(Math.random() * earningMessages.length)]);

    const handleAddParts = () => {
      if (!activeJob) return;
      setActiveJob({
        ...activeJob,
        partsCost: parseInt(partsInput),
        status: 'pending_approval'
      });
      setPartsInput('');
    };

    const handleComplete = () => {
      if (!activeJob) return;
      setActiveJob({ ...activeJob, status: 'completed' });
      setShowCompletionSuccess(true);
    };

    const mechanicEarnings = useMemo(() => {
      if (!activeJob) return { total: 0, mechanic: 0, platform: 0 };
      const { visitFee, laborFee, partsCost, nightFee, surgeMultiplier } = activeJob;
      const totalLabor = laborFee * surgeMultiplier;
      const mechanicShare = visitFee + (totalLabor * 0.8) + partsCost + nightFee;
      const platformShare = (totalLabor * 0.2) + activeJob.platformFee;
      return {
        total: mechanicShare + platformShare,
        mechanic: mechanicShare,
        platform: platformShare
      };
    }, [activeJob]);

    const DashboardContent = () => (
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-6 space-y-2 cursor-pointer border-slate-100 shadow-premium hover:shadow-lg transition-all" onClick={() => setPartnerSubView('earnings')}>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Today's Payout</p>
            <p className="text-2xl font-black text-slate-900 font-display">{formatCurrency(1250)}</p>
            <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-black uppercase tracking-wider">
              <TrendingUp className="w-3 h-3" /> +12% Growth
            </div>
          </Card>
          <Card className="p-6 space-y-2 cursor-pointer border-slate-100 shadow-premium hover:shadow-lg transition-all" onClick={() => setPartnerSubView('jobs')}>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jobs Completed</p>
            <p className="text-2xl font-black text-slate-900 font-display">08</p>
            <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-black uppercase tracking-wider">
              <CheckCircle2 className="w-3 h-3" /> 100% Score
            </div>
          </Card>
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Active Assignment</h2>
            {activeJob && activeJob.status !== 'completed' && (
              <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded-lg">
                <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse" />
                Live Now
              </span>
            )}
          </div>

          {!activeJob || activeJob.status === 'completed' ? (
            <Card className="text-center py-20 space-y-6 border-dashed border-2 border-slate-200 bg-slate-50/50">
              <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto shadow-sm">
                <Clock className="w-10 h-10 text-slate-300" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-bold text-slate-900 font-display">No Active Tasks</p>
                <p className="text-sm text-slate-500 font-medium max-w-[200px] mx-auto">Stay online to receive high-priority service requests near you.</p>
              </div>
            </Card>
          ) : (
            <div className="space-y-6">
              <Card className="p-8 space-y-8 border-slate-100 shadow-premium relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -mr-16 -mt-16 blur-3xl" />
                
                <div className="flex justify-between items-start relative">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">
                        {activeJob.serviceType}
                      </span>
                      {activeJob.isNightShift && (
                        <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest flex items-center gap-1">
                          <Moon className="w-3 h-3" /> Night
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 font-display tracking-tight">Amit Sharma</h3>
                    <div className="flex items-center gap-2 text-slate-500">
                      <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold">{activeJob.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm hover:bg-emerald-100 transition-all active:scale-95">
                      <Phone className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-[2rem] space-y-4 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vehicle Details</p>
                    <div className="flex items-center gap-1 text-indigo-600">
                      <Car className="w-3 h-3" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="font-black text-slate-900 font-display">{activeJob.vehicle.model}</p>
                    <p className="text-xs font-mono font-bold text-slate-500 tracking-[0.2em]">{activeJob.vehicle.number}</p>
                  </div>
                  <div className="h-px bg-slate-200/50" />
                  <p className="text-sm text-slate-600 font-medium italic leading-relaxed">"{activeJob.issueDescription || 'No description provided'}"</p>
                </div>
                
                {activeJob.status === 'assigned' && (
                  <Button onClick={() => setActiveJob({...activeJob, status: 'in_progress'})} className="h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold text-lg">
                    Confirm Arrival
                  </Button>
                )}

                {activeJob.status === 'in_progress' && (
                  <div className="space-y-8">
                    <div className="h-px bg-slate-100" />
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Spare Parts Cost (INR)</label>
                      <div className="flex gap-3">
                        <input 
                          type="number" 
                          className="flex-1 px-6 py-4 rounded-2xl bg-slate-50 border-none text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all"
                          placeholder="e.g. 500"
                          value={partsInput}
                          onChange={e => setPartsInput(e.target.value)}
                        />
                        <button 
                          onClick={handleAddParts}
                          className="bg-slate-900 text-white px-8 rounded-2xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg"
                        >
                          Add Parts
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <button className="flex flex-col items-center gap-3 p-6 bg-white border border-slate-100 rounded-[2rem] text-slate-400 hover:border-indigo-200 hover:text-indigo-600 transition-all group">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                          <Camera className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest">Old Part Photo</span>
                      </button>
                      <button className="flex flex-col items-center gap-3 p-6 bg-white border border-slate-100 rounded-[2rem] text-slate-400 hover:border-indigo-200 hover:text-indigo-600 transition-all group">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                          <Camera className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest">Bill Receipt</span>
                      </button>
                    </div>
                    <Button onClick={handleComplete} className="h-14 rounded-2xl bg-emerald-600 shadow-lg font-bold text-lg">Complete Assignment</Button>
                  </div>
                )}

                {activeJob.status === 'pending_approval' && (
                  <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-center gap-4 text-amber-800 shadow-sm">
                    <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                      <Clock className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold font-display">Awaiting Approval</p>
                      <p className="text-xs font-medium text-amber-700">Customer is reviewing the parts cost update.</p>
                    </div>
                  </div>
                )}
              </Card>

              <Card className="bg-slate-900 text-white p-8 space-y-8 border-none shadow-2xl rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                
                <div className="space-y-2 relative">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Payout Estimate</h3>
                  <p className="text-[10px] font-medium text-slate-400">Calculated based on 80/20 labor split</p>
                </div>

                <div className="space-y-4 relative">
                  <div className="space-y-3">
                    {[
                      { label: 'Visit Fee (100% yours)', value: activeJob.visitFee },
                      { label: 'Labor Share (80% yours)', value: activeJob.laborFee * activeJob.surgeMultiplier * 0.8 },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between text-sm font-medium">
                        <span className="text-slate-400">{item.label}</span>
                        <span className="text-white font-bold">{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                    
                    {activeJob.partsCost > 0 && (
                      <div className="flex justify-between text-sm font-bold text-indigo-400">
                        <span>Parts Reimbursement</span>
                        <span>{formatCurrency(activeJob.partsCost)}</span>
                      </div>
                    )}
                    
                    {activeJob.isNightShift && (
                      <div className="flex justify-between text-sm font-bold text-emerald-400">
                        <span>Night Shift Bonus</span>
                        <span>{formatCurrency(activeJob.nightFee)}</span>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-white/10" />
                  
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Net Payout</p>
                      <p className="text-3xl font-black text-emerald-400 font-display tracking-tight">{formatCurrency(mechanicEarnings.mechanic)}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Platform Fee</p>
                      <p className="text-sm font-bold text-slate-300">{formatCurrency(mechanicEarnings.platform)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </section>
      </div>
    );

    const JobsContent = () => (
      <div className="space-y-8">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Assignment History</h2>
          <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1.5 rounded-lg">
            Download Report
          </button>
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map(i => (
            <Card key={i} className="p-6 space-y-4 border-slate-100 shadow-premium hover:border-indigo-100 transition-all group">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Hash className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">RD-{1000 + i}</span>
                </div>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg uppercase tracking-widest">Completed</span>
              </div>
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-lg font-black text-slate-900 font-display">Flat Tire Repair</p>
                  <p className="text-xs font-bold text-slate-400">24 Feb 2026 • 02:30 PM</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payout</p>
                  <p className="text-xl font-black text-emerald-600 font-display">{formatCurrency(650 + i * 50)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );

    const EarningsContent = () => (
      <div className="space-y-8">
        <Card className="bg-slate-900 text-white p-10 space-y-8 border-none shadow-2xl rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          
          <div className="flex items-center gap-6 relative">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-[2rem] flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
              <TrendingUp className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Total Revenue</p>
              <p className="text-4xl font-black text-white font-display tracking-tight">{formatCurrency(12450)}</p>
            </div>
          </div>
          
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex items-center gap-4 relative backdrop-blur-sm">
            <div className="w-10 h-10 bg-amber-400/20 rounded-xl flex items-center justify-center text-amber-400">
              <Star className="w-6 h-6 fill-amber-400" />
            </div>
            <p className="text-sm font-medium text-slate-300 leading-relaxed">{randomEarningMsg}</p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-6 space-y-2 border-slate-100 shadow-premium">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">This Week</p>
            <p className="text-2xl font-black text-slate-900 font-display">{formatCurrency(4200)}</p>
          </Card>
          <Card className="p-6 space-y-2 border-slate-100 shadow-premium">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">This Month</p>
            <p className="text-2xl font-black text-slate-900 font-display">{formatCurrency(18500)}</p>
          </Card>
        </div>

        <Button onClick={() => alert('Payout request submitted!')} className="h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold text-lg">
          Request Instant Payout
        </Button>

        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Payout History</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-6 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:border-indigo-100 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                    <History className="w-6 h-6" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-black text-slate-900 font-display">Bank Transfer</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Feb {20 + i}, 2026</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-emerald-600 font-display">+{formatCurrency(1500 + i * 100)}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Success</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );

    const ProfileContent = () => {
      const sections = [
        {
          title: 'Partner Account',
          items: [
            { icon: User, label: 'Professional Profile', value: user?.name, color: 'text-blue-600', bg: 'bg-blue-50' },
            { icon: Shield, label: 'Certifications', value: 'Verified Expert', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { icon: MapPin, label: 'Service Area', value: '15 km Radius', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          ]
        },
        {
          title: 'Business Settings',
          items: [
            { icon: CreditCard, label: 'Bank Details', value: 'HDFC •••• 8829', color: 'text-purple-600', bg: 'bg-purple-50' },
            { icon: TrendingUp, label: 'Performance Stats', value: 'Top 5%', color: 'text-amber-600', bg: 'bg-amber-50' },
          ]
        },
        {
          title: 'Support & Legal',
          items: [
            { icon: Phone, label: 'Partner Support', value: 'Priority Line', color: 'text-slate-600', bg: 'bg-slate-100' },
            { icon: AlertCircle, label: 'Terms of Service', value: '', color: 'text-slate-600', bg: 'bg-slate-100' },
          ]
        }
      ];

      return (
        <div className="space-y-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white shadow-premium">
                <img src={`https://picsum.photos/seed/${user?.id}/200/200`} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <button className="absolute -bottom-1 -right-1 p-2 bg-indigo-600 text-white rounded-xl shadow-lg border-2 border-white">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900 font-display">{user?.name}</h2>
              <p className="text-slate-500 text-sm font-medium">Partner ID: RA-P-9921</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-amber-700">{user?.rating.toFixed(1)}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Elite Partner</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 bg-slate-900 text-white border-none shadow-2xl space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Earnings</p>
              <p className="text-xl font-black font-display">{formatCurrency(12450)}</p>
            </Card>
            <Card className="p-4 bg-white border-slate-100 shadow-premium space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jobs Done</p>
              <p className="text-xl font-black text-slate-900 font-display">142</p>
            </Card>
          </div>

          <div className="space-y-8">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">{section.title}</h3>
                <div className="space-y-3">
                  {section.items.map((item, i) => (
                    <button 
                      key={i} 
                      onClick={() => alert(`${item.label} feature coming soon!`)}
                      className="w-full bg-white p-4 rounded-3xl border border-slate-100 flex items-center gap-4 hover:bg-slate-50 transition-all active:scale-[0.99] group shadow-sm hover:shadow-premium"
                    >
                      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", item.bg, item.color)}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold text-slate-900 font-display">{item.label}</p>
                        {item.value && <p className="text-xs text-slate-500 font-medium">{item.value}</p>}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Button 
            variant="outline" 
            onClick={() => setView('role_selection')} 
            className="w-full text-red-600 border-red-100 hover:bg-red-50 h-14 rounded-3xl font-bold"
          >
            <LogOut className="w-5 h-5" /> Sign Out
          </Button>
        </div>
      );
    };

    return (
      <div className="min-h-screen bg-slate-50/50 pb-32">
        <header className="bg-white p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative" onClick={() => setPartnerSubView('profile')}>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl overflow-hidden border-2 border-white shadow-sm cursor-pointer">
                <img src={`https://picsum.photos/seed/${user?.id || 'm1'}/100/100`} alt="Partner" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            <div className="space-y-0.5" onClick={() => setPartnerSubView('profile')}>
              <h2 className="text-lg font-black text-slate-900 font-display tracking-tight cursor-pointer">{user?.name || 'Partner'}</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded-md">
                  <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                  <span className="text-[10px] font-black text-amber-700">{user?.rating?.toFixed(1) || '5.0'}</span>
                </div>
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Elite Partner</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setIsOnline(true)}
              className={cn("px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", isOnline ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" : "text-slate-500")}
            >
              Online
            </button>
            <button 
              onClick={() => setIsOnline(false)}
              className={cn("px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", !isOnline ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20" : "text-slate-500")}
            >
              Offline
            </button>
          </div>
        </header>

        <main className="p-6 max-w-lg mx-auto">
          {partnerSubView === 'dashboard' && <DashboardContent />}
          {partnerSubView === 'jobs' && <JobsContent />}
          {partnerSubView === 'earnings' && <EarningsContent />}
          {partnerSubView === 'profile' && <ProfileContent />}
        </main>

        {/* Partner Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-8 py-4 z-30">
          <div className="max-w-lg mx-auto flex justify-between items-center">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
              { id: 'jobs', icon: Briefcase, label: 'Jobs' },
              { id: 'earnings', icon: Wallet, label: 'Payouts' },
              { id: 'profile', icon: User, label: 'Account' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setPartnerSubView(item.id as any)}
                className={cn(
                  "flex flex-col items-center gap-1.5 transition-all duration-300",
                  partnerSubView === item.id ? "text-indigo-600 scale-110" : "text-slate-400 hover:text-slate-600"
                )}
              >
                <div className={cn(
                  "p-2 rounded-xl transition-all",
                  partnerSubView === item.id ? "bg-indigo-50 shadow-sm" : "bg-transparent"
                )}>
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <AnimatePresence>
          {showCompletionSuccess && (
            <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex items-center justify-center p-8">
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="w-full max-w-md">
                <Card className="text-center space-y-8 p-10 border-none shadow-2xl">
                  {!isCustomerRated ? (
                    <>
                      <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-indigo-600 shadow-indigo-soft">
                        <User className="w-12 h-12" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-3xl font-black text-slate-900 font-display tracking-tight">Rate Customer</h3>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">How was your interaction with Amit Sharma?</p>
                      </div>
                      <div className="flex justify-center gap-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star} 
                            onClick={() => setCustomerRating(star)}
                            className="transition-all active:scale-90"
                          >
                            <Star className={cn("w-10 h-10 transition-all", customerRating >= star ? "text-amber-400 fill-amber-400 scale-110 drop-shadow-md" : "text-slate-200")} />
                          </button>
                        ))}
                      </div>
                      <textarea 
                        placeholder="Write a quick note (optional)..."
                        className="w-full p-5 bg-slate-50 border-none rounded-3xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/10 min-h-[120px]"
                        value={customerReview}
                        onChange={(e) => setCustomerReview(e.target.value)}
                      />
                      <Button 
                        disabled={customerRating === 0}
                        onClick={() => setIsCustomerRated(true)}
                        className="h-14 rounded-2xl bg-indigo-600 shadow-indigo-soft font-bold"
                      >
                        Submit & Continue
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="w-24 h-24 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-emerald-600 shadow-lg shadow-emerald-600/10">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-3xl font-black text-slate-900 font-display tracking-tight">Job Finalized</h3>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{randomCompletionMsg}</p>
                      </div>
                      <Button 
                        onClick={() => { setShowCompletionSuccess(false); setIsCustomerRated(false); setCustomerRating(0); }}
                        className="h-14 rounded-2xl bg-slate-900 font-bold"
                      >
                        Back to Dashboard
                      </Button>
                    </>
                  )}
                </Card>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative font-sans">
      <AnimatePresence mode="wait">
        {view === 'role_selection' && <motion.div key="roles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><RoleSelectionView /></motion.div>}
        {view === 'auth' && <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><AuthView /></motion.div>}
        {view === 'customer_dashboard' && <motion.div key="customer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><CustomerDashboard /></motion.div>}
        {view === 'customer_wallet' && <motion.div key="wallet" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}><WalletView /></motion.div>}
        {view === 'customer_history' && <motion.div key="history" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}><HistoryView /></motion.div>}
        {view === 'customer_profile' && <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}><ProfileView /></motion.div>}
        {view === 'booking' && <motion.div key="booking" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}><BookingView /></motion.div>}
        {view === 'tracking' && <motion.div key="tracking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><TrackingView /></motion.div>}
        {view === 'partner_dashboard' && <motion.div key="partner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><PartnerDashboard /></motion.div>}
      </AnimatePresence>
    </div>
  );
}
