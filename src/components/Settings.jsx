import React, { useState } from 'react';
import { UserRound, ShieldCheck, BellRing, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function Settings() {
  const { user, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  
  // Profile Form States
  const meta = user?.user_metadata || {};
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [avatarColor, setAvatarColor] = useState('bg-primary/10 text-primary');
  
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Sync state when user changes
  React.useEffect(() => {
    if (user) {
      const meta = user.user_metadata || {};
      setName(user.name || '');
      setRole(meta.role || user.role || 'Department User');
      setEmployeeId(meta.employee_id || '');
      setAvatarColor(meta.avatar_color || 'bg-primary/10 text-primary');
      
      setNotifs({
        stockAlerts: meta.stockAlerts ?? true,
        requestApprovals: meta.requestApprovals ?? true,
        systemMaintenance: meta.systemMaintenance ?? false
      });
    }
  }, [user]);

  // Security Form States
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingSecurity, setSavingSecurity] = useState(false);
  const [securityMsg, setSecurityMsg] = useState(null);

  // Notifications State (Syncing from User Metadata)
  const [notifs, setNotifs] = useState({
     stockAlerts: true,
     requestApprovals: true,
     systemMaintenance: false
  });
  const [savingNotifs, setSavingNotifs] = useState(false);
  const [notifSuccess, setNotifSuccess] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSuccess(false);

    try {
      const { error } = await supabase.auth.updateUser({
        data: { 
           name,
           role,
           employee_id: employeeId,
           avatar_color: avatarColor
        }
      });
      if (error) throw error;
      await refreshUser();
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      alert("Error updating profile: " + err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdatePassword = async (e) => {
     e.preventDefault();
     if (!newPassword) return;
     
     setSavingSecurity(true);
     setSecurityMsg(null);
     
     try {
       // Note: Supabase just updates to the new password for logged in users
       const { error } = await supabase.auth.updateUser({
          password: newPassword
       });
       if (error) throw error;
       setSecurityMsg({ type: 'success', text: "Password successfully updated!" });
       setPassword('');
       setNewPassword('');
     } catch(err) {
       setSecurityMsg({ type: 'error', text: err.message });
     } finally {
       setSavingSecurity(false);
     }
  };

  const handleSaveNotifs = async () => {
      setSavingNotifs(true);
      setNotifSuccess(false);
      try {
         const { error } = await supabase.auth.updateUser({
            data: { 
               stockAlerts: notifs.stockAlerts, 
               requestApprovals: notifs.requestApprovals, 
               systemMaintenance: notifs.systemMaintenance 
            }
         });
         if (error) throw error;
         await refreshUser();
         setNotifSuccess(true);
         setTimeout(() => setNotifSuccess(false), 3000);
      } catch (err) {
         alert("Failed to save preferences.");
      } finally {
         setSavingNotifs(false);
      }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div>
         <h2 className="text-2xl font-bold text-neutral-dark">Profile & Settings</h2>
         <p className="text-neutral-gray text-sm">Manage your account settings and preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
         {/* Sidebar Tabs */}
         <div className="w-full md:w-64 space-y-1">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'profile' ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-gray hover:bg-neutral-light hover:text-neutral-dark'}`}
            >
               <UserRound size={18} /> Profile Information
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'security' ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-gray hover:bg-neutral-light hover:text-neutral-dark'}`}
            >
               <ShieldCheck size={18} /> Password & Security
            </button>
            <button 
              onClick={() => setActiveTab('notifications')}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'notifications' ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-gray hover:bg-neutral-light hover:text-neutral-dark'}`}
            >
               <BellRing size={18} /> Notification Preferences
            </button>
         </div>

         {/* Content Area */}
         <div className="flex-1 card py-8 px-6 md:px-10">
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="text-xl font-bold text-neutral-dark mb-4 border-b border-neutral-100 pb-2">Your Profile</h3>
                
                {profileSuccess && (
                  <div className="bg-success/10 border border-success/20 text-success p-3 rounded-lg text-sm mb-4 flex gap-2 items-center animate-in fade-in">
                    <CheckCircle size={16} />
                    Profile metadata updated successfully!
                  </div>
                )}

                <div className="flex items-center gap-6 mb-6">
                   <div className={`w-20 h-20 flex items-center justify-center font-bold text-3xl rounded-full shadow-inner transition-colors ${avatarColor}`}>
                     {(name || user?.name || 'U').charAt(0).toUpperCase()}
                   </div>
                   <div>
                     <button type="button" onClick={() => {
                        const colors = ['bg-primary/10 text-primary', 'bg-success/10 text-success', 'bg-warning/10 text-warning', 'bg-danger/10 text-danger', 'bg-neutral-800 text-white'];
                        const nextColor = colors[(colors.indexOf(avatarColor) + 1) % colors.length];
                        setAvatarColor(nextColor);
                     }} className="btn-primary py-2 px-4 shadow-none">Change Color</button>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      value={name} 
                      onChange={e => setName(e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Email Address</label>
                    <input type="email" className="input-field bg-neutral-50" defaultValue={user?.email || ''} disabled />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Role/Department</label>
                    <input type="text" className="input-field" value={role} onChange={e => setRole(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Employee ID</label>
                    <input type="text" className="input-field" value={employeeId} onChange={e => setEmployeeId(e.target.value)} />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                   <button type="submit" disabled={savingProfile} className="btn-primary">
                     {savingProfile ? 'Saving...' : 'Save Changes'}
                   </button>
                </div>
              </form>
            )}
            
            {activeTab === 'security' && (
               <form onSubmit={handleUpdatePassword} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-xl font-bold text-neutral-dark border-b border-neutral-100 pb-2">Security Settings</h3>
                  
                  {securityMsg && (
                    <div className={`border p-3 rounded-lg text-sm mb-4 flex gap-2 items-center animate-in fade-in ${securityMsg.type === 'success' ? 'bg-success/10 border-success/20 text-success' : 'bg-danger/10 border-danger/20 text-danger'}`}>
                      {securityMsg.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                      {securityMsg.text}
                    </div>
                  )}

                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">New Password Requirements</label>
                      <p className="text-xs text-neutral-400 mb-3">Password must be at least 6 characters.</p>
                      <input 
                        type="password" 
                        className="input-field" 
                        placeholder="New Password" 
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        required
                        minLength={6}
                      />
                    </div>
                    <div className="pt-2">
                       <button type="submit" disabled={savingSecurity} className="btn-primary">
                          {savingSecurity ? 'Updating...' : 'Update Password'}
                       </button>
                    </div>
                  </div>
               </form>
            )}

            {activeTab === 'notifications' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-xl font-bold text-neutral-dark border-b border-neutral-100 pb-2">Notifications</h3>
                  
                  {notifSuccess && (
                    <div className="bg-success/10 border border-success/20 text-success p-3 rounded-lg text-sm mb-4 flex gap-2 items-center animate-in fade-in max-w-sm">
                      <CheckCircle size={16} />
                      Preferences saved!
                    </div>
                  )}

                  <div className="space-y-4">
                     <div className="flex items-center justify-between">
                        <div>
                           <p className="font-medium text-neutral-dark">Stock Alerts</p>
                           <p className="text-sm text-neutral-gray">Get notified when items drop below minimum stock.</p>
                        </div>
                        <input type="checkbox" checked={notifs.stockAlerts} onChange={e => setNotifs({...notifs, stockAlerts: e.target.checked})} className="w-5 h-5 text-primary rounded focus:ring-primary accent-primary" />
                     </div>
                     <div className="flex items-center justify-between">
                        <div>
                           <p className="font-medium text-neutral-dark">Request Approvals</p>
                           <p className="text-sm text-neutral-gray">Get notified when a request is fulfilled or rejected.</p>
                        </div>
                        <input type="checkbox" checked={notifs.requestApprovals} onChange={e => setNotifs({...notifs, requestApprovals: e.target.checked})} className="w-5 h-5 text-primary rounded focus:ring-primary accent-primary" />
                     </div>
                     <div className="flex items-center justify-between">
                        <div>
                           <p className="font-medium text-neutral-dark">System Maintenance</p>
                           <p className="text-sm text-neutral-gray">Occasional alerts regarding system downtime.</p>
                        </div>
                        <input type="checkbox" checked={notifs.systemMaintenance} onChange={e => setNotifs({...notifs, systemMaintenance: e.target.checked})} className="w-5 h-5 text-primary rounded" />
                     </div>
                     <div className="pt-4 flex justify-end">
                       <button onClick={handleSaveNotifs} disabled={savingNotifs} className="btn-primary">
                          {savingNotifs ? 'Saving...' : 'Save Preferences'}
                       </button>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>
    </div>
  );
}
