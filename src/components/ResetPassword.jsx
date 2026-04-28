import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorUi, setErrorUi] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorUi(null);
    setLoading(true);
    try {
       const { error } = await supabase.auth.resetPasswordForEmail(email, {
         redirectTo: window.location.origin + '/reset-password',
       });
       if (error) throw error;
       setSubmitted(true);
    } catch(err) {
       setErrorUi(err.message);
    } finally {
       setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light px-4">
      <div className="max-w-md w-full card shadow-xl pt-10">
        
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-neutral-gray hover:text-primary transition-colors mb-6 font-medium">
           <ArrowLeft size={16} /> Back to login
        </Link>
        
        <div className="mb-4">
          <h2 className="text-3xl font-bold text-neutral-dark mb-2">Reset Password</h2>
          <p className="text-neutral-gray text-sm">Enter your email and we'll send you a link to reset your password.</p>
        </div>

        {errorUi && (
           <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-lg text-sm mb-4 flex gap-2 items-center">
             <AlertCircle size={16} />
             {errorUi}
           </div>
        )}

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2" htmlFor="email">
                Email Address
              </label>
              <input 
                type="email" 
                id="email" 
                className="input-field" 
                placeholder="you@satruc.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-lg mt-8 shadow-primary/30 shadow-lg hover:shadow-none transition-shadow">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        ) : (
          <div className="text-center py-6 animate-in zoom-in duration-300">
             <div className="w-16 h-16 bg-success/10 rounded-full mx-auto flex items-center justify-center text-success mb-4">
                <Mail size={32} />
             </div>
             <h3 className="text-xl font-bold text-neutral-dark mb-2">Check your email</h3>
             <p className="text-neutral-gray text-sm mb-6">If an account exists, we've sent instructions to reset your password.</p>
             <button onClick={() => setSubmitted(false)} className="text-primary font-medium text-sm">Send Another Link</button>
          </div>
        )}
        
      </div>
    </div>
  );
}
