import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, PackageSearch, Bell, Settings, LogOut, Menu, BarChart3, X, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { 
      name: (user?.role === 'Store Manager' || user?.role === 'Admin') ? 'Issue Material' : 'Request Material', 
      path: '/requests', 
      icon: FileText 
    },
    { name: 'Inventory', path: '/inventory', icon: PackageSearch },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    ...(user?.role === 'Admin' ? [{ name: 'User Management', path: '/users', icon: Users }] : []),
  ];

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-screen bg-neutral-light overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-300"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-neutral-200 flex flex-col transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white border border-neutral-100 rounded-lg flex items-center justify-center overflow-hidden p-1">
               <img src="/logo.png" alt="Satruc Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold text-primary-dark tracking-tight">Satruc MMS</span>
          </div>
          <button onClick={closeSidebar} className="md:hidden text-neutral-gray hover:text-neutral-dark p-1">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-neutral-gray hover:bg-neutral-light hover:text-neutral-dark'
                }`
              }
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-neutral-200">
          <NavLink 
            to="/settings"
            onClick={closeSidebar}
            className={({isActive}) => `flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-colors font-medium mb-1 ${isActive ? 'bg-primary/10 text-primary' : 'text-neutral-gray hover:bg-neutral-light hover:text-neutral-dark'}`}
          >
            <Settings size={20} />
            Settings
          </NavLink>
          <button 
            onClick={() => {
              handleLogout();
              closeSidebar();
            }}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-neutral-gray hover:bg-danger/10 hover:text-danger transition-colors font-medium cursor-pointer"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-neutral-200 p-4 flex items-center justify-between z-30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white border border-neutral-100 rounded-lg flex items-center justify-center overflow-hidden p-1 shadow-sm">
               <img src="/logo.png" alt="Satruc Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-lg font-bold text-primary-dark">Satruc</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(true)}
            className="text-neutral-dark p-2 hover:bg-neutral-light rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
        </header>
        
        {/* Top bar for Desktop */}
        <header className="hidden md:flex bg-white h-16 border-b border-neutral-200 items-center justify-between px-8 z-20">
            <h1 className="text-xl font-semibold text-neutral-dark">Overview</h1>
            <div className="flex items-center gap-4">
               <NavLink to="/notifications" className={({isActive}) => `p-2 transition-colors rounded-full relative ${isActive ? 'text-primary bg-primary/10' : 'text-neutral-gray hover:text-primary hover:bg-primary/5'}`}>
                 <Bell size={20} />
                 <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-white"></span>
               </NavLink>
               <NavLink to="/settings" className="flex items-center gap-2 group">
                 <div className="flex flex-col items-end hidden sm:flex">
                   <span className="text-sm font-medium text-neutral-dark leading-tight group-hover:text-primary transition-colors">{user?.name || 'User'}</span>
                   <span className="text-xs text-neutral-gray">{user?.role || 'Guest'}</span>
                 </div>
                 <div className="h-8 w-8 bg-primary-light/20 rounded-full flex items-center justify-center text-primary font-bold shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                   {user?.name?.charAt(0).toUpperCase() || 'U'}
                 </div>
               </NavLink>
            </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation (Optional fallback) */}
        <nav className="md:hidden bg-white border-t border-neutral-200 flex justify-around p-3 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                  isActive ? 'text-primary' : 'text-neutral-gray hover:text-neutral-dark'
                }`
              }
            >
              <item.icon size={24} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
