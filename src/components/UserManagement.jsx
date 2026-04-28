import React, { useState, useEffect } from 'react';
import { UserPlus, Shield, Mail, Lock, User, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function UserManagement() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Department User');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  // Note: listing users requires admin privileges which standard client doesn't have.
  // For now, we will focus on creation. 

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      // Call our Edge Function
      const { data, error: funcError } = await supabase.functions.invoke('manage-users', {
        body: { email, password, name, role }
      });

      if (funcError) throw funcError;
      if (data.error) throw new Error(data.error);

      setSuccess(`User ${email} created successfully!`);
      setEmail('');
      setPassword('');
      setName('');
      setRole('Department User');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'Admin') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Shield size={64} className="text-danger mb-4 opacity-20" />
        <h2 className="text-2xl font-bold text-neutral-dark">Access Denied</h2>
        <p className="text-neutral-gray">Only the Super Admin can manage users.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
         <h2 className="text-2xl font-bold text-neutral-dark flex items-center gap-2">
           <UserPlus className="text-primary" /> User Management
         </h2>
         <p className="text-neutral-gray text-sm">Create and manage access for factory staff.</p>
      </div>

      <div className="card p-8">
         <h3 className="text-lg font-bold text-neutral-dark mb-6 border-b border-neutral-100 pb-3">Create New Account</h3>
         
         {success && (
            <div className="bg-success/10 border border-success/20 text-success p-3 rounded-lg text-sm mb-6 flex gap-2 items-center animate-in fade-in">
              <CheckCircle size={16} />
              {success}
            </div>
         )}

         {error && (
            <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-lg text-sm mb-6 flex gap-2 items-center animate-in fade-in">
              <AlertCircle size={16} />
              {error}
            </div>
         )}

         <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                  <div className="relative">
                     <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                     <input 
                       type="text" 
                       className="input-field pl-10" 
                       placeholder="John Doe"
                       value={name}
                       onChange={e => setName(e.target.value)}
                       required 
                     />
                  </div>
               </div>
               <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Role / Department</label>
                  <select 
                    className="input-field"
                    value={role}
                    onChange={e => setRole(e.target.value)}
                    required
                  >
                     <option value="Department User">Department User</option>
                     <option value="Store Manager">Store Manager</option>
                     <option value="Admin">Admin</option>
                  </select>
               </div>
            </div>

            <div>
               <label className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
               <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                  <input 
                    type="email" 
                    className="input-field pl-10" 
                    placeholder="staff@satruc.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required 
                  />
               </div>
            </div>

            <div>
               <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
               <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                  <input 
                    type="password" 
                    className="input-field pl-10" 
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
               </div>
               <p className="text-[10px] text-neutral-400 mt-1">Minimum 6 characters. Provide this to the employee.</p>
            </div>

            <div className="pt-4">
               <button 
                 type="submit" 
                 disabled={loading}
                 className="btn-primary w-full py-3 flex justify-center items-center gap-2"
               >
                  {loading ? 'Creating Account...' : 'Create Account'}
               </button>
            </div>
         </form>
      </div>

      <div className="bg-primary/5 border border-primary/10 p-4 rounded-xl">
         <p className="text-xs text-primary/80 leading-relaxed">
           <strong>Admin Note:</strong> After creating an account, the user can log in immediately. You can manage their specific permissions or update their data anytime from the Settings page after logging into their account.
         </p>
      </div>
    </div>
  );
}
