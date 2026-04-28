import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, AlertTriangle, ArrowRight, FileText, PackageSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [recentRequests, setRecentRequests] = useState([]);
  const [stats, setStats] = useState([
    { title: 'Pending Requests', value: '...', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
    { title: 'Low Stock Items', value: '...', icon: AlertTriangle, color: 'text-danger', bg: 'bg-danger/10' },
    { title: 'Completed Today', value: '...', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
    { title: 'Total Items', value: '...', icon: Package, color: 'text-primary', bg: 'bg-primary/10' },
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      // 1. Fetch recent requests
      const { data: reqs } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);
        
      if (reqs) setRecentRequests(reqs);

      // 2. Compute stats
      const { count: pendingCount } = await supabase.from('requests').select('*', { count: 'exact', head: true }).eq('status', 'Pending');
      const { count: completeCount } = await supabase.from('requests').select('*', { count: 'exact', head: true }).in('status', ['Approved', 'Fulfilled']);
      const { count: totalCount } = await supabase.from('inventory').select('*', { count: 'exact', head: true });
      
      const { data: allInv } = await supabase.from('inventory').select('stock, min_stock');
      const lowStockCount = allInv ? allInv.filter(i => i.stock <= i.min_stock).length : 0;

      setStats([
        { title: 'Pending Requests', value: pendingCount || '0', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
        { title: 'Low Stock Items', value: lowStockCount || '0', icon: AlertTriangle, color: 'text-danger', bg: 'bg-danger/10' },
        { title: 'Completed Requests', value: completeCount || '0', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
        { title: 'Total Items', value: totalCount || '0', icon: Package, color: 'text-primary', bg: 'bg-primary/10' },
      ]);
    };

    fetchDashboardData();

    // Listen to changes so dashboard auto-updates
    const channel = supabase.channel('dashboard_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, fetchDashboardData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'inventory' }, fetchDashboardData)
      .subscribe();
      
    return () => { supabase.removeChannel(channel) };
  }, []);

  const statusColors = {
      'Pending': 'bg-warning/10 text-warning',
      'Approved': 'bg-success/10 text-success',
      'Fulfilled': 'bg-primary/10 text-primary',
      'Rejected': 'bg-danger/10 text-danger',
  };

  return (
    <div className="space-y-6">
      
      <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 md:p-8 text-white shadow-lg shadow-primary/20">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, {user?.name || 'User'}!</h2>
        <p className="opacity-90 max-w-xl text-sm md:text-base">
          Here's what's happening with the factory inventory today. Make sure to check on pending requests.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            onClick={() => {
              if (stat.title === 'Low Stock Items') navigate('/inventory?filter=low-stock');
              else if (stat.title === 'Total Items') navigate('/inventory');
              else if (stat.title === 'Pending Requests') navigate('/requests');
              else if (stat.title === 'Completed Requests') navigate('/requests');
            }}
            className="card p-5 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-200 cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-neutral-gray text-xs md:text-sm font-medium">{stat.title}</p>
              <h3 className="text-2xl font-bold text-neutral-dark mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-0 overflow-hidden">
          <div className="p-5 border-b border-neutral-200 flex justify-between items-center bg-neutral-50/50">
            <h3 className="font-semibold text-neutral-dark text-lg">Recent Requests</h3>
            <button className="text-sm font-medium text-primary hover:text-primary-dark flex items-center gap-1 group">
              View All 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="divide-y divide-neutral-200">
            {recentRequests.map((req, idx) => (
              <div key={idx} className="p-5 hover:bg-neutral-light transition-colors flex items-center justify-between group cursor-pointer">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-neutral-dark">{req.item_name}</span>
                    <span className="text-xs text-neutral-gray">• {new Date(req.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-neutral-gray font-medium">QTY: {req.qty}</p>
                  <p className="text-xs text-neutral-gray mt-1">Requested By: {req.requester_name}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[req.status] || 'bg-neutral-100'}`}>
                     {req.status}
                   </span>
                   <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary text-xs font-medium">Review</button>
                </div>
              </div>
            ))}
            {recentRequests.length === 0 && (
               <div className="p-5 text-center text-sm text-neutral-gray">No recent requests found in your database.</div>
            )}
          </div>
        </div>

        <div className="card h-fit">
          <h3 className="font-semibold text-neutral-dark text-lg mb-4">Quick Actions</h3>
          <div className="flex flex-col gap-3">
             <button onClick={() => navigate('/requests')} className="w-full text-left p-4 rounded-xl border border-neutral-200 hover:border-primary hover:bg-primary/5 transition-all group flex items-center justify-between">
                <div>
                   <h4 className="font-medium text-neutral-dark group-hover:text-primary transition-colors">New Request</h4>
                   <p className="text-xs text-neutral-gray mt-1">Create a material request</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-100 group-hover:bg-primary/10 flex items-center justify-center text-neutral-400 group-hover:text-primary transition-colors">
                  <FileText size={16} />
                </div>
             </button>
             <button onClick={() => navigate('/inventory')} className="w-full text-left p-4 rounded-xl border border-neutral-200 hover:border-primary hover:bg-primary/5 transition-all group flex items-center justify-between">
                <div>
                   <h4 className="font-medium text-neutral-dark group-hover:text-primary transition-colors">Receive Stock</h4>
                   <p className="text-xs text-neutral-gray mt-1">Scan and add to inventory</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-100 group-hover:bg-primary/10 flex items-center justify-center text-neutral-400 group-hover:text-primary transition-colors">
                  <PackageSearch size={16} />
                </div>
             </button>
          </div>
        </div>

      </div>

    </div>
  );
}
