import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Package, CheckCheck, X } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();

    const channel = supabase.channel('notif_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, fetchNotifications)
      .subscribe();
      
    return () => { supabase.removeChannel(channel) };
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (!error && data) {
         setNotifications(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type) => {
     if (type === 'success') return CheckCircle2;
     if (type === 'warning') return AlertTriangle;
     return Package;
  };

  const formatTime = (ts) => {
     // Very naive relative time format for demo
     const diff = (new Date() - new Date(ts)) / 1000 / 60;
     if (diff < 60) return `${Math.floor(diff)} mins ago`;
     if (diff < 1440) return `${Math.floor(diff/60)} hrs ago`;
     return `${Math.floor(diff/1440)} days ago`;
  };

  const markAllRead = async () => {
     // For this generic demo, we'll just purge them all as "Mark Read" 
     const { error } = await supabase.from('notifications').delete().neq('id', '00000000-0000-0000-0000-000000000000');
     if (!error) {
        setNotifications([]);
     }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      <div className="flex justify-between items-center">
         <div>
            <h2 className="text-2xl font-bold text-neutral-dark">Notifications</h2>
            <p className="text-neutral-gray text-sm">Stay alerted with system events.</p>
         </div>
         <button onClick={markAllRead} className="text-sm font-medium flex items-center gap-2 text-primary hover:text-primary-dark transition-colors">
            <CheckCheck size={16} /> Mark all as read
         </button>
      </div>

      <div className="space-y-3">
         {notifications.map(note => {
            const IconComponent = getIcon(note.type);
            return (
               <div key={note.id} className="card p-4 hover:shadow-md transition-shadow flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${note.bg} ${note.color}`}>
                     <IconComponent size={20} />
                  </div>
                  <div className="flex-1">
                     <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-neutral-dark">{note.title}</h3>
                        <span className="text-xs font-medium text-neutral-400">{formatTime(note.created_at)}</span>
                     </div>
                     <p className="text-neutral-gray text-sm">{note.msg}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
               </div>
            );
         })}
      </div>
      
      {(!loading && notifications.length === 0) && (
         <div className="text-center py-20 text-neutral-gray flex flex-col items-center">
            <Bell size={48} className="opacity-20 mb-4" />
            <p>You're all caught up!</p>
         </div>
      )}

      {loading && (
         <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
         </div>
      )}

    </div>
  );
}
