import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { TrendingUp, PieChart as PieIcon, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Analytics() {
  const [invData, setInvData] = useState([]);
  const [reqData, setReqData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: inv } = await supabase.from('inventory').select('*');
    const { data: reqs } = await supabase.from('requests').select('*');
    
    if (inv) setInvData(inv);
    if (reqs) setReqData(reqs);
    setLoading(false);
  };

  // Process data for charts
  const categoryData = invData.reduce((acc, item) => {
    const existing = acc.find(a => a.name === item.category);
    if (existing) existing.value += 1;
    else acc.push({ name: item.category, value: 1 });
    return acc;
  }, []);

  const statusData = [
    { name: 'Pending', value: reqData.filter(r => r.status === 'Pending').length },
    { name: 'Approved', value: reqData.filter(r => r.status === 'Approved').length },
    { name: 'Fulfilled', value: reqData.filter(r => r.status === 'Fulfilled').length },
    { name: 'Rejected', value: reqData.filter(r => r.status === 'Rejected').length },
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  if (loading) {
    return <div className="flex items-center justify-center h-[60vh]"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-neutral-dark">System Analytics</h2>
          <p className="text-neutral-gray text-sm">Visual overview of inventory and operations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-neutral-gray text-sm font-medium">Stock Value Coverage</span>
            <div className="p-1 bg-success/10 text-success rounded-md"><ArrowUpRight size={16}/></div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-dark">94.2%</h3>
          <p className="text-xs text-neutral-gray mt-1">Across all categories</p>
        </div>
        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-neutral-gray text-sm font-medium">Request Throughput</span>
            <div className="p-1 bg-primary/10 text-primary rounded-md"><Activity size={16}/></div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-dark">12.5</h3>
          <p className="text-xs text-neutral-gray mt-1">Requests per day</p>
        </div>
        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-neutral-gray text-sm font-medium">Avg Fulfillment Time</span>
            <div className="p-1 bg-warning/10 text-warning rounded-md"><ArrowDownRight size={16}/></div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-dark">4.2h</h3>
          <p className="text-xs text-neutral-gray mt-1">-15% from last week</p>
        </div>
        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-neutral-gray text-sm font-medium">Utilization Rate</span>
            <div className="p-1 bg-success/10 text-success rounded-md"><ArrowUpRight size={16}/></div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-dark">88%</h3>
          <p className="text-xs text-neutral-gray mt-1">Optimized storage</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution Pie Chart */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieIcon size={20} className="text-primary" />
            <h3 className="font-bold text-neutral-dark">Inventory by Category</h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Request Status Bar Chart */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} className="text-primary" />
            <h3 className="font-bold text-neutral-dark">Request Status Breakdown</h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
