import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorUi, setErrorUi] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorUi(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setErrorUi(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light px-4">
      <div className="max-w-md w-full card shadow-xl pt-10">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-white border border-neutral-100 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg p-2">
             <img src="/logo.png" alt="Satruc Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-dark mb-2">Satruc MMS</h2>
          <p className="text-neutral-gray text-sm">Sign in to your account</p>
        </div>

        {errorUi && (
           <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-lg text-sm mb-4 flex gap-2 items-center">
             <AlertCircle size={16} />
             {errorUi}
           </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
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

          <div>
             <div className="flex justify-between mb-2">
              <label className="block text-sm font-medium text-neutral-700" htmlFor="password">
                Password
              </label>
              <Link to="/reset-password" className="text-sm font-medium text-primary hover:text-primary-dark cursor-pointer">
                Forgot password?
              </Link>
             </div>
            <input 
              type="password" 
              id="password" 
              className="input-field" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <button type="submit" disabled={loading} className="btn-primary w-full flex justify-center items-center gap-2 text-lg shadow-primary/30 shadow-lg hover:shadow-none transition-shadow">
              <LogIn size={20} />
              {loading ? 'Processing...' : 'Sign In'}
            </button>
          </div>
        </form>
        
      </div>
    </div>
  );
}
