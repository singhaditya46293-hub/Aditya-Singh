import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  TrendingUp, 
  Clock, 
  Wrench, 
  User, 
  Car, 
  MapPin, 
  Star, 
  ChevronRight, 
  CloudRain, 
  Moon,
  Ticket, 
  Plus, 
  X, 
  LogOut,
  Settings,
  ArrowLeft,
  Search,
  DollarSign,
  Percent,
  Edit2,
  Trash2,
  Mail,
  Phone,
  History,
  Zap,
  Sun,
  Calendar,
  AlertTriangle,
  ArrowUpRight,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn, formatCurrency } from './utils';

const Card = ({ children, className, key }: { children: React.ReactNode; className?: string; key?: React.Key }) => (
  <div key={key} className={cn("bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm", className)}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className }: any) => {
  const variants = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-800',
    outline: 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50',
  };
  return (
    <button 
      onClick={onClick}
      className={cn("w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2", variants[variant as keyof typeof variants], className)}
    >
      {children}
    </button>
  );
};

interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'customer' | 'partner';
  walletBalance: number;
  rating: number;
  reviewCount: number;
  status: 'active' | 'suspended';
}

interface Surge {
  id: string;
  name: string;
  multiplier: number;
  isActive: boolean;
  icon: any;
  description: string;
  color: string;
}

export default function AdminApp() {
  const [adminSubView, setAdminSubView] = useState<'overview' | 'jobs' | 'users' | 'pricing' | 'settings'>('overview');
  const [surges, setSurges] = useState<Surge[]>([
    { id: '1', name: 'Monsoon Surge', multiplier: 1.5, isActive: true, icon: CloudRain, description: 'Applied during heavy rainfall', color: 'text-blue-600' },
    { id: '2', name: 'Night Shift', multiplier: 1.2, isActive: false, icon: Moon, description: 'Applied between 10 PM - 6 AM', color: 'text-indigo-600' },
    { id: '3', name: 'Holiday Surge', multiplier: 1.8, isActive: false, icon: Calendar, description: 'Applied on public holidays', color: 'text-rose-600' },
    { id: '4', name: 'High Demand', multiplier: 1.3, isActive: true, icon: Zap, description: 'Applied when request volume is high', color: 'text-amber-600' },
  ]);
  const [isSurgeModalOpen, setIsSurgeModalOpen] = useState(false);
  const [editingSurge, setEditingSurge] = useState<Surge | null>(null);
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Amit Sharma', email: 'amit@example.com', mobile: '9876543210', role: 'customer', walletBalance: 1250, rating: 4.8, reviewCount: 12, status: 'active' },
    { id: '2', name: 'Rajesh Kumar', email: 'rajesh@mechanic.com', mobile: '9876543211', role: 'partner', walletBalance: 4500, rating: 4.9, reviewCount: 124, status: 'active' },
    { id: '3', name: 'Suresh Raina', email: 'suresh@example.com', mobile: '9876543212', role: 'customer', walletBalance: 50, rating: 4.2, reviewCount: 5, status: 'suspended' },
    { id: '4', name: 'Vikram Singh', email: 'vikram@mechanic.com', mobile: '9876543213', role: 'partner', walletBalance: 2100, rating: 4.7, reviewCount: 89, status: 'active' },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'customer' | 'partner'>('all');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [pricing, setPricing] = useState({
    visitFee: 250,
    laborTier1: 400,
    laborTier2: 800,
    platformFee: 50,
    monsoonMultiplier: 1.2,
    nightFee: 150
  });

  const stats = [
    { label: 'Total Revenue', value: 145200, icon: TrendingUp, color: 'text-emerald-600' },
    { label: 'Active Jobs', value: 12, icon: Clock, color: 'text-blue-600' },
    { label: 'Total Partners', value: 48, icon: Wrench, color: 'text-orange-600' },
    { label: 'Total Customers', value: 1250, icon: User, color: 'text-purple-600' },
  ];

  const UsersContent = () => {
    const filteredUsers = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           user.mobile.includes(searchQuery);
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });

    const handleDeleteUser = (id: string) => {
      if (window.confirm('Are you sure you want to delete this user?')) {
        setUsers(users.filter(u => u.id !== id));
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900">User Management</h2>
          <button 
            onClick={() => {
              setEditingUser(null);
              setIsUserModalOpen(true);
            }}
            className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search by name, email or mobile..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'customer', 'partner'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={cn(
                  "flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all",
                  roleFilter === role ? "bg-zinc-900 text-white" : "bg-white border border-zinc-200 text-zinc-500"
                )}
              >
                {role}s
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center",
                    user.role === 'customer' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                  )}>
                    {user.role === 'customer' ? <User className="w-6 h-6" /> : <Wrench className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">{user.name}</h4>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{user.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setEditingUser(user);
                      setIsUserModalOpen(true);
                    }}
                    className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteUser(user.id)}
                    className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-zinc-50">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-bold uppercase">
                    <Mail className="w-3 h-3" /> Email
                  </div>
                  <p className="text-xs font-medium text-zinc-600 truncate">{user.email}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-bold uppercase">
                    <Phone className="w-3 h-3" /> Mobile
                  </div>
                  <p className="text-xs font-medium text-zinc-600">{user.mobile}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "w-2 h-2 rounded-full",
                    user.status === 'active' ? "bg-emerald-500" : "bg-red-500"
                  )} />
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{user.status}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-zinc-900">{user.rating.toFixed(1)}</span>
                  <span className="text-[10px] text-zinc-400">({user.reviewCount})</span>
                </div>
              </div>
            </Card>
          ))}
          {filteredUsers.length === 0 && (
            <div className="text-center py-12 space-y-2">
              <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto text-zinc-400">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm text-zinc-500 font-medium">No users found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const UserModal = () => {
    const [formData, setFormData] = useState<Partial<User>>(
      editingUser || {
        name: '',
        email: '',
        mobile: '',
        role: 'customer',
        status: 'active',
        walletBalance: 0,
        rating: 5.0,
        reviewCount: 0
      }
    );

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name || !formData.email || !formData.mobile) {
        alert('Please fill in all required fields');
        return;
      }

      if (editingUser) {
        setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } as User : u));
      } else {
        const newUser: User = {
          ...formData,
          id: Math.random().toString(36).substr(2, 9),
        } as User;
        setUsers([newUser, ...users]);
      }
      setIsUserModalOpen(false);
    };

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-md"
        >
          <Card className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-zinc-900">{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <button onClick={() => setIsUserModalOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Enter full name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Mobile</label>
                  <input 
                    type="tel" 
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="10-digit mobile"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Role</label>
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                    className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="customer">Customer</option>
                    <option value="partner">Partner</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Status</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit">{editingUser ? 'Save Changes' : 'Create User'}</Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    );
  };

  const revenueData = [
    { name: 'Mon', value: 4000 },
    { name: 'Tue', value: 3000 },
    { name: 'Wed', value: 2000 },
    { name: 'Thu', value: 2780 },
    { name: 'Fri', value: 1890 },
    { name: 'Sat', value: 2390 },
    { name: 'Sun', value: 3490 },
  ];

  const SurgeModal = () => {
    const [formData, setFormData] = useState<Partial<Surge>>(
      editingSurge || {
        name: '',
        multiplier: 1.0,
        isActive: false,
        icon: Zap,
        description: '',
        color: 'text-amber-600'
      }
    );

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name || !formData.multiplier) {
        alert('Please fill in all required fields');
        return;
      }

      if (editingSurge) {
        setSurges(surges.map(s => s.id === editingSurge.id ? { ...s, ...formData } as Surge : s));
      } else {
        const newSurge: Surge = {
          ...formData,
          id: Math.random().toString(36).substr(2, 9),
          icon: Zap,
          color: 'text-amber-600'
        } as Surge;
        setSurges([newSurge, ...surges]);
      }
      setIsSurgeModalOpen(false);
    };

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-md">
          <Card className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-zinc-900">{editingSurge ? 'Edit Surge Rule' : 'Add New Surge'}</h3>
              <button onClick={() => setIsSurgeModalOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Surge Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="e.g. Weekend Rush"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Multiplier (x)</label>
                <input 
                  type="number" 
                  step="0.1"
                  min="1"
                  max="5"
                  value={formData.multiplier}
                  onChange={(e) => setFormData({...formData, multiplier: parseFloat(e.target.value)})}
                  className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 h-24 resize-none"
                  placeholder="Describe when this surge applies..."
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl">
                <span className="text-sm font-bold text-zinc-700">Active Status</span>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, isActive: !formData.isActive})}
                  className={cn("w-12 h-7 rounded-full relative transition-all", formData.isActive ? "bg-emerald-600" : "bg-zinc-200")}
                >
                  <div className={cn("absolute top-1 w-5 h-5 bg-white rounded-full transition-all", formData.isActive ? "right-1" : "left-1")} />
                </button>
              </div>

              <div className="pt-4">
                <Button type="submit">{editingSurge ? 'Save Changes' : 'Create Surge Rule'}</Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    );
  };

  const OverviewContent = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="p-4 space-y-2 relative overflow-hidden group hover:shadow-lg transition-all border-none bg-white">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-zinc-50 mb-2 transition-transform group-hover:scale-110", stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-black text-zinc-900 font-display">
                  {typeof stat.value === 'number' && stat.label.includes('Revenue') ? formatCurrency(stat.value) : stat.value}
                </p>
                <span className="text-[10px] font-bold text-emerald-600 mb-1 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" /> 12%
                </span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-zinc-50 rounded-full opacity-50 group-hover:scale-125 transition-transform" />
          </Card>
        ))}
      </div>

      <Card className="p-6 space-y-6 border-none shadow-premium">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 font-display">Revenue Growth</h3>
            <p className="text-xs text-zinc-500 font-medium">Weekly performance overview</p>
          </div>
          <div className="flex items-center gap-2 bg-zinc-50 p-1 rounded-lg">
            <button className="px-3 py-1 text-[10px] font-bold bg-white shadow-sm rounded-md text-zinc-900">7D</button>
            <button className="px-3 py-1 text-[10px] font-bold text-zinc-400">30D</button>
          </div>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 600, fill: '#94a3b8'}} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#10b981' }}
              />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden border-none shadow-premium">
        <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-zinc-900 font-display">Live Operations</h3>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:underline">View Map</button>
        </div>
        <div className="divide-y divide-zinc-50 bg-white">
          {[
            { type: 'New Job', loc: 'Connaught Place', time: '2 mins ago', status: 'Searching', color: 'bg-blue-50 text-blue-600' },
            { type: 'Job Started', loc: 'South Ext', time: '5 mins ago', status: 'In Progress', color: 'bg-amber-50 text-amber-600' },
            { type: 'Job Completed', loc: 'Dwarka', time: '12 mins ago', status: 'Success', color: 'bg-emerald-50 text-emerald-600' },
          ].map((activity, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-zinc-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center">
                  <Car className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">{activity.type}</p>
                  <p className="text-[10px] text-zinc-500 font-medium">{activity.time} • {activity.loc}</p>
                </div>
              </div>
              <span className={cn("text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-wider", activity.color)}>{activity.status}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const PricingContent = () => (
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Active Surge Rules</h3>
          <button 
            onClick={() => {
              setEditingSurge(null);
              setIsSurgeModalOpen(true);
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-xl transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Add Rule
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {surges.map((surge) => (
            <Card key={surge.id} className={cn(
              "p-5 space-y-4 border-2 transition-all",
              surge.isActive ? "border-emerald-100 bg-emerald-50/20" : "border-zinc-100 bg-white opacity-70"
            )}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm bg-white", surge.color)}>
                    <surge.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 font-display">{surge.name}</h4>
                    <p className="text-[10px] text-zinc-500 font-medium">{surge.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setEditingSurge(surge);
                      setIsSurgeModalOpen(true);
                    }}
                    className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-white rounded-xl transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => {
                      if(window.confirm('Delete this surge rule?')) {
                        setSurges(surges.filter(s => s.id !== surge.id));
                      }
                    }}
                    className="p-2 text-zinc-400 hover:text-red-600 hover:bg-white rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Multiplier</p>
                    <p className="text-lg font-black text-emerald-600">{surge.multiplier}x</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSurges(surges.map(s => s.id === surge.id ? { ...s, isActive: !s.isActive } : s))}
                  className={cn(
                    "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    surge.isActive ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" : "bg-zinc-200 text-zinc-500"
                  )}
                >
                  {surge.isActive ? 'Active' : 'Disabled'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Base Fees</h3>
        <Card className="space-y-4">
          {[
            { label: 'Visit Fee', key: 'visitFee', icon: MapPin },
            { label: 'Tier 1 Labor', key: 'laborTier1', icon: Wrench },
            { label: 'Tier 2 Labor', key: 'laborTier2', icon: Wrench },
            { label: 'Platform Fee', key: 'platformFee', icon: Shield },
            { label: 'Night Fee', key: 'nightFee', icon: Clock },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <item.icon className="w-4 h-4 text-zinc-400" />
                <span className="text-sm font-medium text-zinc-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 text-xs">₹</span>
                <input 
                  type="number" 
                  value={pricing[item.key as keyof typeof pricing]}
                  onChange={(e) => setPricing({...pricing, [item.key]: parseInt(e.target.value)})}
                  className="w-20 text-right font-bold text-zinc-900 bg-zinc-50 border-none rounded-lg p-1 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          ))}
          <Button className="mt-4" onClick={() => alert('Pricing updated successfully!')}>Save Changes</Button>
        </Card>
      </section>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-zinc-50 min-h-screen shadow-2xl relative font-sans">
      <header className="bg-white p-6 border-b border-zinc-100 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Vroomy Control Center</p>
        </div>
        <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white font-bold">
          AD
        </div>
      </header>

      <main className="p-6 pb-24">
        {adminSubView === 'overview' && <OverviewContent />}
        {adminSubView === 'pricing' && <PricingContent />}
        {adminSubView === 'users' && <UsersContent />}
        {adminSubView === 'jobs' && <div className="text-center py-20 text-zinc-400">Job Management coming soon...</div>}
        {adminSubView === 'settings' && <div className="text-center py-20 text-zinc-400">Settings coming soon...</div>}
      </main>

      <AnimatePresence>
        {isUserModalOpen && <UserModal />}
        {isSurgeModalOpen && <SurgeModal />}
      </AnimatePresence>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-zinc-100 p-4 flex justify-around items-center z-20">
        {[
          { id: 'overview', icon: TrendingUp, label: 'Stats' },
          { id: 'pricing', icon: DollarSign, label: 'Pricing' },
          { id: 'users', icon: User, label: 'Users' },
          { id: 'jobs', icon: History, label: 'Jobs' },
          { id: 'settings', icon: Settings, label: 'Config' },
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setAdminSubView(item.id as any)}
            className={cn("flex flex-col items-center gap-1", adminSubView === item.id ? "text-emerald-600" : "text-zinc-400")}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
