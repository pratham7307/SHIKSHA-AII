import React from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen, Shield, Activity, TrendingUp, AlertCircle, CheckCircle2, Settings, UserPlus, Database, Server } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { cn } from '../../lib/utils';

const SYSTEM_LOAD = [
  { time: '00:00', load: 20 },
  { time: '04:00', load: 15 },
  { time: '08:00', load: 45 },
  { time: '12:00', load: 85 },
  { time: '16:00', load: 70 },
  { time: '20:00', load: 55 },
  { time: '23:59', load: 30 },
];

export function AdminDashboard({ user }: { user: any }) {
  return (
    <div className="space-y-8">
      {/* Platform Overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Users', value: '14,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Courses', value: '156', icon: BookOpen, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'System Health', value: '99.9%', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'New Signups', value: '+124', icon: UserPlus, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
            <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", stat.bg, stat.color)}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* System Load Chart */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Platform Traffic</h2>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div className="h-3 w-3 rounded-full bg-blue-600"></div>
                Concurrent Users
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SYSTEM_LOAD}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorLoad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* User Management Table */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 overflow-hidden">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
              <button className="text-sm font-bold text-blue-600 hover:underline">View All Users</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <th className="pb-4">User</th>
                    <th className="pb-4">Role</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Joined</th>
                    <th className="pb-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'Rahul Sharma', email: 'rahul@example.com', role: 'Student', status: 'Active', joined: '2h ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul' },
                    { name: 'Dr. Anita Desai', email: 'anita@example.com', role: 'Teacher', status: 'Active', joined: '5h ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita' },
                    { name: 'Suresh Kumar', email: 'suresh@example.com', role: 'Parent', status: 'Pending', joined: '1d ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh' },
                    { name: 'Admin User', email: 'admin@shiksha.ai', role: 'Admin', status: 'Active', joined: '1y ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
                  ].map((user, i) => (
                    <tr key={i} className="group">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
                          <div>
                            <div className="font-bold text-gray-900">{user.name}</div>
                            <div className="text-[10px] text-gray-400">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600 uppercase tracking-wider">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={cn(
                          "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
                          user.status === 'Active' ? "text-green-600" : "text-yellow-600"
                        )}>
                          <div className={cn("h-1.5 w-1.5 rounded-full", user.status === 'Active' ? "bg-green-600" : "bg-yellow-600")}></div>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500 font-medium">{user.joined}</td>
                      <td className="py-4">
                        <button className="rounded-lg border border-gray-100 p-1.5 hover:bg-gray-50 transition-colors">
                          <Settings className="h-4 w-4 text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* System Alerts */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <h3 className="mb-6 text-xl font-bold text-gray-900">System Alerts</h3>
            <div className="space-y-4">
              {[
                { title: 'High Traffic Warning', desc: 'Platform traffic is 40% above average.', type: 'warning', icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-50' },
                { title: 'Database Backup', desc: 'Daily backup completed successfully.', type: 'success', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
                { title: 'New Teacher Request', desc: 'Dr. Kapoor applied for Physics.', type: 'info', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50' },
              ].map((alert, i) => (
                <div key={i} className={cn("flex gap-4 rounded-2xl p-4 border", alert.bg, alert.color.replace('text', 'border'))}>
                  <alert.icon className="h-5 w-5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold">{alert.title}</h4>
                    <p className="mt-1 text-xs opacity-80">{alert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Infrastructure Stats */}
          <div className="rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 text-white shadow-xl shadow-gray-900/20">
            <h3 className="mb-6 text-xl font-bold">Infrastructure</h3>
            <div className="space-y-6">
              {[
                { label: 'Server Load', value: '42%', icon: Server, color: 'bg-green-500' },
                { label: 'Storage Used', value: '68%', icon: Database, color: 'bg-blue-500' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                    <div className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </div>
                    <span className="text-white">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10">
                    <div className={cn("h-full rounded-full", item.color)} style={{ width: item.value }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full rounded-xl bg-white/10 py-3 text-sm font-bold text-white hover:bg-white/20 transition-all border border-white/10">
              Open Cloud Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
