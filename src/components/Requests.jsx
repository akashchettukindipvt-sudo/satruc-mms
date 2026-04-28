import React, { useState, useEffect } from 'react';
import { Plus, Filter, Search, AlertCircle, X, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient';

export default function Requests() {
  const { user } = useAuth();
  
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newQty, setNewQty] = useState(1);
  const [creating, setCreating] = useState(false);
  const [inventoryItems, setInventoryItems] = useState([]);

  useEffect(() => {
    let result = requests;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(req => 
        req.item_name.toLowerCase().includes(term) || 
        req.requester_name?.toLowerCase().includes(term) ||
        req.department?.toLowerCase().includes(term)
      );
    }
    
    if (filterStatus !== 'All') {
      result = result.filter(req => req.status === filterStatus);
    }
    
    setFilteredRequests(result);
  }, [requests, searchTerm, filterStatus]);

  useEffect(() => {
    fetchRequests();
    fetchInventoryItems();

    const channel = supabase.channel('requests_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, fetchRequests)
      .subscribe();
      
    return () => { supabase.removeChannel(channel) };
  }, []);

  const fetchInventoryItems = async () => {
    const { data } = await supabase.from('inventory').select('name').order('name');
    if (data) setInventoryItems(data);
  };

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setRequests(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!newItemName || newQty < 1) return;
    
    setCreating(true);
    try {
      const { error } = await supabase.from('requests').insert([{
        item_name: newItemName,
        qty: parseInt(newQty, 10),
        requester_name: user?.name || 'Unknown User',
        requester_email: user?.email || '',
        employee_id: user?.user_metadata?.employee_id || '',
        department: user?.role || 'General',
        status: 'Pending'
      }]);
      
      if (error) throw error;
      setShowModal(false);
      setNewItemName('');
      setNewQty(1);
    } catch (err) {
      alert("Error creating request: " + err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    setUpdatingStatus(true);
    try {
      if (newStatus === 'Fulfilled') {
        const req = requests.find(r => r.id === id);
        if (req) {
          const { data: invData, error: invError } = await supabase
            .from('inventory')
            .select('stock')
            .eq('name', req.item_name)
            .single();
            
          if (invError) throw invError;
          
          if (invData.stock < req.qty) {
            alert(`Insufficient stock! Current stock: ${invData.stock}`);
            setUpdatingStatus(false);
            return;
          }

          const { error: updateError } = await supabase
            .from('inventory')
            .update({ stock: invData.stock - req.qty })
            .eq('name', req.item_name);
            
          if (updateError) throw updateError;
        }
      }

      const { error } = await supabase
        .from('requests')
        .update({ status: newStatus })
        .eq('id', id);
        
      if (error) throw error;
      setSelectedRequest(null);
    } catch (err) {
      alert("Error updating status: " + err.message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const downloadHistory = () => {
    if (requests.length === 0) {
      alert("No data available to download.");
      return;
    }

    const headers = ["Item Name", "Quantity", "Requester", "Email", "Employee ID", "Department", "Status", "Requested Date"];
    const csvRows = [
      headers.join(','),
      ...requests.map(req => [
        `"${req.item_name}"`,
        req.qty,
        `"${req.requester_name}"`,
        `"${req.requester_email || ''}"`,
        `"${req.employee_id || ''}"`,
        `"${req.department || ''}"`,
        req.status,
        new Date(req.created_at).toLocaleDateString()
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Satruc_MMS_History_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusColors = {
      'Pending': 'bg-warning/10 text-warning',
      'Approved': 'bg-success/10 text-success',
      'Fulfilled': 'bg-primary/10 text-primary',
      'Rejected': 'bg-danger/10 text-danger',
  };

  return (
    <div className="space-y-6 relative">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-neutral-dark">
             {(user?.role === 'Store Manager' || user?.role === 'Admin') ? 'Material Issuance' : 'Material Requests'}
           </h2>
           <p className="text-neutral-gray text-sm">
             {(user?.role === 'Store Manager' || user?.role === 'Admin') ? 'Manage and issue materials to departments.' : 'View and manage your requests.'}
           </p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
           <button 
             onClick={downloadHistory}
             className="py-2 px-4 rounded-lg bg-neutral-100 text-neutral-dark font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
           >
             <Download size={18} />
             Download History
           </button>
           <button 
             onClick={() => setShowModal(true)}
             className="btn-primary py-2 px-4 flex items-center justify-center gap-2 w-full md:w-auto"
           >
             <Plus size={18} />
             {(user?.role === 'Store Manager' || user?.role === 'Admin') ? 'Issue Material' : 'New Request'}
           </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
         <div className="relative flex-1">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
           <input 
             type="text" 
             placeholder="Search requests..." 
             className="input-field pl-10" 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
         </div>
         <div className="relative min-w-[150px]">
           <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
           <select 
             className="input-field pl-10 appearance-none"
             value={filterStatus}
             onChange={(e) => setFilterStatus(e.target.value)}
           >
             <option value="All">All Status</option>
             <option value="Pending">Pending</option>
             <option value="Approved">Approved</option>
             <option value="Fulfilled">Fulfilled</option>
             <option value="Rejected">Rejected</option>
           </select>
         </div>
      </div>

      {error && (
         <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-lg text-sm flex gap-2 items-center">
           <AlertCircle size={16} />
           Failed to load requests: {error}
         </div>
      )}

      {loading && (
         <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
         </div>
      )}

      {!loading && filteredRequests.length === 0 && !error && (
         <div className="text-center py-20 text-neutral-gray card">
            {searchTerm || filterStatus !== 'All' ? 'No requests match your filters.' : 'No material requests found. Click "New Request" to create one!'}
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         {filteredRequests.map((req) => (
           <div 
             key={req.id} 
             onClick={() => setSelectedRequest(req)}
             className="card hover:shadow-md transition-shadow relative overflow-hidden group cursor-pointer"
           >
             <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
             
             <div className="flex justify-between items-start mb-3">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[req.status] || 'bg-neutral-100 text-neutral-600'}`}>
                   {req.status}
                </span>
                <span className="text-xs text-neutral-400">{new Date(req.created_at).toLocaleDateString()}</span>
             </div>
             
             <h3 className="font-bold text-neutral-dark mb-1">{req.item_name}</h3>
             <p className="text-sm text-neutral-gray mb-4">QTY: <span className="font-semibold text-neutral-dark">{req.qty}</span></p>
             
             <div className="pt-3 border-t border-neutral-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <div className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center text-[10px] font-bold text-neutral-600">
                     {req.requester_name ? req.requester_name.charAt(0) : '?'}
                   </div>
                   <div className="text-xs">
                     <p className="font-medium text-neutral-dark">{req.requester_name || 'Unknown User'}</p>
                     <p className="text-neutral-400">{req.department || 'Unknown Dept'}</p>
                   </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary text-sm font-medium">View</button>
             </div>
           </div>
         ))}
      </div>

      {/* New Request Modal */}
      {showModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
               <button 
                 onClick={() => setShowModal(false)}
                 className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-dark transition-colors"
               >
                 <X size={20} />
               </button>
               
               <h3 className="text-xl font-bold text-neutral-dark mb-4">
                 {(user?.role === 'Store Manager' || user?.role === 'Admin') ? 'Issue Material' : 'Create Material Request'}
               </h3>
               
               <form onSubmit={handleCreateRequest} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Item Name</label>
                    <select 
                      className="input-field" 
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      required
                    >
                      <option value="">Select Material...</option>
                      {inventoryItems.map(item => (
                        <option key={item.name} value={item.name}>{item.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Quantity Required</label>
                    <input 
                      type="number" 
                      className="input-field" 
                      min="1"
                      value={newQty}
                      onChange={(e) => setNewQty(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="pt-4 flex gap-3">
                     <button 
                       type="button" 
                       onClick={() => setShowModal(false)}
                       className="flex-1 py-2 px-4 rounded-lg bg-neutral-100 text-neutral-dark font-medium hover:bg-neutral-200 transition-colors"
                     >
                        Cancel
                     </button>
                     <button 
                       type="submit" 
                       disabled={creating}
                       className="flex-1 btn-primary"
                     >
                        {creating ? 'Processing...' : (user?.role === 'Store Manager' || user?.role === 'Admin' ? 'Issue Material' : 'Submit Request')}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}

      {/* Request Detail Modal */}
      {selectedRequest && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
               <button 
                 onClick={() => setSelectedRequest(null)}
                 className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-dark transition-colors"
               >
                 <X size={20} />
               </button>
               
               <div className="mb-6">
                 <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[selectedRequest.status] || 'bg-neutral-100 text-neutral-600'}`}>
                    {selectedRequest.status}
                 </span>
                 <h3 className="text-xl font-bold text-neutral-dark mt-2">{selectedRequest.item_name}</h3>
                 <p className="text-neutral-gray text-sm">Requested on {new Date(selectedRequest.created_at).toLocaleString()}</p>
               </div>
               
               <div className="space-y-4 mb-8">
                  <div className="flex justify-between py-2 border-b border-neutral-50">
                     <span className="text-neutral-gray text-sm">Quantity</span>
                     <span className="font-semibold text-neutral-dark">{selectedRequest.qty}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-50">
                     <span className="text-neutral-gray text-sm">Requester</span>
                     <div className="text-right">
                       <p className="font-semibold text-neutral-dark">{selectedRequest.requester_name}</p>
                       <p className="text-xs text-neutral-400">ID: {selectedRequest.employee_id || 'N/A'}</p>
                     </div>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-50">
                     <span className="text-neutral-gray text-sm">Department</span>
                     <span className="font-semibold text-neutral-dark">{selectedRequest.department}</span>
                  </div>
               </div>
               
               {(user?.role === 'Store Manager' || user?.role === 'Admin') && selectedRequest.status === 'Pending' && (
                  <div className="flex gap-3">
                     <button 
                       onClick={() => handleStatusUpdate(selectedRequest.id, 'Rejected')}
                       disabled={updatingStatus}
                       className="flex-1 py-2 px-4 rounded-lg bg-danger/10 text-danger font-medium hover:bg-danger/20 transition-colors"
                     >
                        Reject
                     </button>
                     <button 
                       onClick={() => handleStatusUpdate(selectedRequest.id, 'Approved')}
                       disabled={updatingStatus}
                       className="flex-1 btn-primary"
                     >
                        {updatingStatus ? 'Processing...' : 'Approve & Issue'}
                     </button>
                  </div>
               )}
               
               {selectedRequest.status === 'Approved' && (user?.role === 'Store Manager' || user?.role === 'Admin') && (
                  <button 
                    onClick={() => handleStatusUpdate(selectedRequest.id, 'Fulfilled')}
                    disabled={updatingStatus}
                    className="w-full btn-primary"
                  >
                     {updatingStatus ? 'Processing...' : 'Mark as Fulfilled'}
                  </button>
               )}
               
               <button 
                 onClick={() => setSelectedRequest(null)}
                 className="w-full mt-3 py-2 px-4 rounded-lg bg-neutral-100 text-neutral-dark font-medium hover:bg-neutral-200 transition-colors"
               >
                  Close
               </button>
            </div>
         </div>
      )}
      
    </div>
  );
}
