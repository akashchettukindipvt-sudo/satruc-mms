import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PackageSearch, Filter, Plus, AlertCircle, X, Edit3, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function Inventory() {
  const { user } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialFilter = queryParams.get('filter');
  
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inserting, setInserting] = useState(false);
  const [newItem, setNewItem] = useState({ id: '', name: '', category: 'Hardware', stock: 1, min_stock: 5, unit: 'Units' });

  useEffect(() => {
    fetchInventory();

    const channel = supabase.channel('inventory_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'inventory' }, fetchInventory)
      .subscribe();
      
    return () => { supabase.removeChannel(channel) };
  }, []);

  useEffect(() => {
    let result = inventory;
    
    if (searchTerm) {
      result = result.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (initialFilter === 'low-stock') {
      result = result.filter(item => item.stock <= item.min_stock);
    }
    
    setFilteredInventory(result);
  }, [inventory, initialFilter, searchTerm]);

  const fetchInventory = async () => {
    try {
      const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .order('id', { ascending: true });
        
      if (error) throw error;
      setInventory(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.id) return;
    setInserting(true);
    
    try {
      const payload = {
        id: newItem.id,
        name: newItem.name,
        category: newItem.category,
        stock: parseInt(newItem.stock, 10),
        min_stock: parseInt(newItem.min_stock, 10),
        unit: newItem.unit
      };

      let error;
      if (isEditing) {
        ({ error } = await supabase.from('inventory').update(payload).eq('id', newItem.id));
      } else {
        ({ error } = await supabase.from('inventory').insert([payload]));
      }
      
      if (error) throw error;
      setShowModal(false);
      resetForm();
    } catch (err) {
      alert("Error saving item: " + err.message);
    } finally {
      setInserting(false);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setNewItem({ id: `ITM-${Math.floor(Math.random() * 1000)}`, name: '', category: 'Hardware', stock: 1, min_stock: 5, unit: 'Units' });
  };

  const handleEditClick = (item) => {
    setNewItem(item);
    setIsEditing(true);
    setShowModal(true);
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  const categories = ['Hardware', 'Lubricants', 'Packaging', 'PPE', 'Parts'];

  const downloadCSV = () => {
    const headers = ['ID', 'Name', 'Category', 'Stock', 'Min Stock', 'Unit'];
    const rows = filteredInventory.map(item => [
      item.id, item.name, item.category, item.stock, item.min_stock, item.unit
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `satruc_inventory_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 relative">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-neutral-dark">Inventory</h2>
           <p className="text-neutral-gray text-sm">Manage matching and locate materials.</p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
            {user?.role !== 'Department User' && (
              <button onClick={openAddModal} className="btn-primary py-2 px-4 flex items-center justify-center gap-2 w-full md:w-auto">
                <Plus size={18} />
                Add Item
              </button>
            )}
            <button 
               onClick={downloadCSV}
               className="bg-white border border-neutral-200 text-neutral-dark py-2 px-4 rounded-lg shadow-sm hover:bg-neutral-light transition-colors flex items-center justify-center gap-2 w-full md:w-auto text-sm font-medium"
            >
               Download CSV
            </button>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
               <input 
                  type="text" 
                  placeholder="Search materials..." 
                  className="input-field pl-9 py-2 text-sm w-full md:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
         </div>
      </div>

      {error && (
         <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-lg text-sm flex gap-2 items-center">
           <AlertCircle size={16} />
           Failed to load inventory: {error}
         </div>
      )}

      <div className="card p-0 overflow-hidden overflow-x-auto relative min-h-[300px]">
         {loading && (
            <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-10">
               <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
         )}
         
         <table className="w-full text-left border-collapse min-w-[700px]">
           <thead>
             <tr className="bg-neutral-light/50 border-b border-neutral-200">
               <th className="p-4 font-semibold text-sm text-neutral-gray">Item ID</th>
               <th className="p-4 font-semibold text-sm text-neutral-gray cursor-pointer hover:text-primary">Name</th>
               <th className="p-4 font-semibold text-sm text-neutral-gray">Category</th>
               <th className="p-4 font-semibold text-sm text-neutral-gray text-right">Stock Level</th>
               <th className="p-4 font-semibold text-sm text-neutral-gray">Status</th>
               {user?.role !== 'Department User' && <th className="p-4 font-semibold text-sm text-neutral-gray text-right">Actions</th>}
             </tr>
           </thead>
           <tbody className="divide-y divide-neutral-200">
             {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-50 transition-colors group">
                  <td className="p-4 text-sm font-medium text-neutral-dark">{item.id}</td>
                  <td className="p-4 text-sm font-medium text-neutral-dark group-hover:text-primary transition-colors cursor-pointer">{item.name}</td>
                  <td className="p-4 text-sm text-neutral-gray">{item.category}</td>
                  <td className="p-4 text-sm font-medium text-neutral-dark text-right">
                     {item.stock} <span className="text-xs font-normal text-neutral-gray">{item.unit}</span>
                  </td>
                  <td className="p-4">
                     <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                        item.stock <= item.min_stock && item.stock > 0 ? 'bg-warning/10 text-warning' :
                        item.stock === 0 ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'
                     }`}>
                        {item.stock <= item.min_stock && item.stock > 0 ? 'Low Stock' :
                         item.stock === 0 ? 'Out of Stock' : 'In Stock'}
                     </span>
                  </td>
                  {user?.role !== 'Department User' && (
                     <td className="p-4 text-right">
                       <button 
                         onClick={() => handleEditClick(item)}
                         className="p-2 text-neutral-400 hover:text-primary transition-colors hover:bg-primary/5 rounded-lg"
                         title="Edit Item"
                       >
                         <Edit3 size={18} />
                       </button>
                     </td>
                   )}
                </tr>
             ))}
           </tbody>
         </table>
         
         {!loading && filteredInventory.length === 0 && !error && (
            <div className="p-10 text-center text-neutral-gray">
               No inventory items found. Add items to see them here.
            </div>
         )}
      </div>

      {/* Add Item Modal */}
      {showModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl p-6 relative animate-in zoom-in-95 duration-200">
               <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-dark transition-colors">
                 <X size={20} />
               </button>
               <h3 className="text-xl font-bold text-neutral-dark mb-4">{isEditing ? 'Edit Inventory Item' : 'Add Inventory Item'}</h3>
               
               <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="col-span-2">
                       <label className="block text-sm font-medium text-neutral-700 mb-1">Item ID</label>
                       <input type="text" className="input-field bg-neutral-50" value={newItem.id} onChange={e => setNewItem({...newItem, id: e.target.value})} required disabled={isEditing} />
                     </div>
                     <div className="col-span-2">
                       <label className="block text-sm font-medium text-neutral-700 mb-1">Item Name</label>
                       <input type="text" className="input-field" placeholder="e.g. Safety Goggles" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} required autoFocus />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-neutral-700 mb-1">Category</label>
                       <select className="input-field" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})}>
                          {categories.map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-neutral-700 mb-1">Measurement Unit</label>
                       <input type="text" className="input-field" placeholder="e.g. Boxes, Pairs" value={newItem.unit} onChange={e => setNewItem({...newItem, unit: e.target.value})} required />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-neutral-700 mb-1">{isEditing ? 'Update Stock' : 'Initial Stock'}</label>
                       <input type="number" className="input-field" min="0" value={newItem.stock} onChange={e => setNewItem({...newItem, stock: e.target.value})} required />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-neutral-700 mb-1">Minimum Alert Level</label>
                       <input type="number" className="input-field" min="0" value={newItem.min_stock} onChange={e => setNewItem({...newItem, min_stock: e.target.value})} required />
                     </div>
                  </div>
                  
                  <div className="pt-4 flex gap-3">
                     <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 px-4 rounded-lg bg-neutral-100 text-neutral-dark font-medium hover:bg-neutral-200 transition-colors">
                        Cancel
                     </button>
                     <button type="submit" disabled={inserting} className="flex-1 btn-primary">
                        {inserting ? 'Saving...' : 'Save Item'}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}
      
    </div>
  );
}
