import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Scissors, Plus, Search, Edit, Trash2, Phone, Calendar, X } from 'lucide-react';
import Notification from '../components/Notification';

const CustomOrdersPage = () => {
  const { customOrders, models, fabricStock, addCustomOrder, updateCustomOrder, deleteCustomOrder } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({
    modelId: '', clientName: '', clientPhone: '', fabricChosen: '',
    chest: '', waist: '', hips: '', sleeve: '', length: '',
    deposit: '', totalPrice: '', status: 'en_attente', deliveryDate: ''
  });

  const statuses = [
    { value: 'en_attente', label: 'En attente', color: 'bg-gray-100 text-gray-700' },
    { value: 'en_coupe', label: 'En coupe', color: 'bg-blue-100 text-blue-700' },
    { value: 'en_couture', label: 'En couture', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'pret', label: 'Prêt', color: 'bg-green-100 text-green-700' },
    { value: 'livre', label: 'Livré', color: 'bg-emerald-100 text-emerald-700' }
  ];

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (!formData.clientName || !formData.modelId) {
      showNotification('Champs obligatoires', 'error');
      return;
    }

    const selectedModel = models?.find(m => m.id === parseInt(formData.modelId));
    
    const order = {
      modelId: parseInt(formData.modelId),
      modelName: selectedModel?.name || 'Modèle inconnu',
      clientName: formData.clientName,
      clientPhone: formData.clientPhone,
      measurements: {
        chest: parseFloat(formData.chest) || 0,
        waist: parseFloat(formData.waist) || 0,
        hips: parseFloat(formData.hips) || 0,
        sleeve: parseFloat(formData.sleeve) || 0,
        length: parseFloat(formData.length) || 0
      },
      fabricChosen: formData.fabricChosen,
      deposit: parseFloat(formData.deposit) || 0,
      totalPrice: parseFloat(formData.totalPrice) || (selectedModel?.basePrice || 0),
      status: formData.status,
      deliveryDate: formData.deliveryDate,
      orderDate: new Date().toISOString().split('T')[0]
    };

    if (editingOrder) {
      updateCustomOrder(editingOrder.id, order);
      showNotification('Commande modifiée', 'success');
    } else {
      addCustomOrder(order);
      showNotification('Commande ajoutée', 'success');
    }

    setShowModal(false);
    setEditingOrder(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      modelId: '', clientName: '', clientPhone: '', fabricChosen: '',
      chest: '', waist: '', hips: '', sleeve: '', length: '',
      deposit: '', totalPrice: '', status: 'en_attente', deliveryDate: ''
    });
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setFormData({
      modelId: order.modelId.toString(),
      clientName: order.clientName,
      clientPhone: order.clientPhone || '',
      fabricChosen: order.fabricChosen || '',
      chest: order.measurements?.chest?.toString() || '',
      waist: order.measurements?.waist?.toString() || '',
      hips: order.measurements?.hips?.toString() || '',
      sleeve: order.measurements?.sleeve?.toString() || '',
      length: order.measurements?.length?.toString() || '',
      deposit: order.deposit?.toString() || '',
      totalPrice: order.totalPrice?.toString() || '',
      status: order.status,
      deliveryDate: order.deliveryDate || ''
    });
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    const s = statuses.find(s => s.value === status);
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${s?.color || 'bg-gray-100'}`}>{s?.label || status}</span>;
  };

  const filteredOrders = customOrders?.filter(o =>
    o.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (o.modelName && o.modelName.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  if (!customOrders) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold flex items-center gap-2"><Scissors className="text-purple-600" /> Commandes sur mesure</h1><p className="text-gray-500">Suivi des commandes personnalisées</p></div>
        <button onClick={() => { setEditingOrder(null); resetForm(); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg"><Plus size={18} /> Nouvelle commande</button>
      </div>

      <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Rechercher par client..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>

      <div className="grid grid-cols-1 gap-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">Aucune commande trouvée</div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div><h3 className="font-semibold text-lg">{order.clientName}</h3><p className="text-sm text-gray-500 flex items-center gap-2"><Phone size={14} /> {order.clientPhone || 'Non renseigné'} · Modèle: {order.modelName}</p></div>
                <div className="flex gap-2">{getStatusBadge(order.status)}<button onClick={() => handleEdit(order)} className="p-1.5 text-blue-600"><Edit size={16} /></button><button onClick={() => deleteCustomOrder(order.id)} className="p-1.5 text-red-600"><Trash2 size={16} /></button></div>
              </div>
              <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div><span className="text-gray-500">Mensurations:</span><br />P: {order.measurements?.chest || '-'} | T: {order.measurements?.waist || '-'} | H: {order.measurements?.hips || '-'}</div>
                <div><span className="text-gray-500">Tissu:</span><br />{order.fabricChosen || 'Non spécifié'}</div>
                <div><span className="text-gray-500">Montant:</span><br /><span className="font-bold text-emerald-600">{order.totalPrice?.toLocaleString()} FCFA</span><br />Acompte: {order.deposit?.toLocaleString() || 0} FCFA</div>
                <div><span className="text-gray-500">Livraison:</span><br />{order.deliveryDate || 'Non définie'}</div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold">{editingOrder ? 'Modifier' : 'Nouvelle'} commande</h2><button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <select value={formData.modelId} onChange={e => setFormData({...formData, modelId: e.target.value})} className="border rounded-lg p-2"><option value="">Modèle *</option>{models?.map(m => <option key={m.id} value={m.id}>{m.name} - {m.basePrice.toLocaleString()} FCFA</option>)}</select>
              <input type="text" placeholder="Nom client *" value={formData.clientName} onChange={e => setFormData({...formData, clientName: e.target.value})} className="border rounded-lg p-2" />
              <input type="tel" placeholder="Téléphone" value={formData.clientPhone} onChange={e => setFormData({...formData, clientPhone: e.target.value})} className="border rounded-lg p-2" />
              <select value={formData.fabricChosen} onChange={e => setFormData({...formData, fabricChosen: e.target.value})} className="border rounded-lg p-2"><option value="">Tissu choisi</option>{fabricStock?.map(f => <option key={f.id} value={f.name}>{f.name} ({f.meters.toFixed(1)}m dispo)</option>)}</select>
              <input type="text" placeholder="Tour de poitrine (cm)" value={formData.chest} onChange={e => setFormData({...formData, chest: e.target.value})} className="border rounded-lg p-2" />
              <input type="text" placeholder="Tour de taille (cm)" value={formData.waist} onChange={e => setFormData({...formData, waist: e.target.value})} className="border rounded-lg p-2" />
              <input type="text" placeholder="Tour de hanches (cm)" value={formData.hips} onChange={e => setFormData({...formData, hips: e.target.value})} className="border rounded-lg p-2" />
              <input type="text" placeholder="Longueur manche (cm)" value={formData.sleeve} onChange={e => setFormData({...formData, sleeve: e.target.value})} className="border rounded-lg p-2" />
              <input type="text" placeholder="Longueur totale (cm)" value={formData.length} onChange={e => setFormData({...formData, length: e.target.value})} className="border rounded-lg p-2" />
              <input type="number" placeholder="Acompte (FCFA)" value={formData.deposit} onChange={e => setFormData({...formData, deposit: e.target.value})} className="border rounded-lg p-2" />
              <input type="number" placeholder="Prix total (FCFA)" value={formData.totalPrice} onChange={e => setFormData({...formData, totalPrice: e.target.value})} className="border rounded-lg p-2" />
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="border rounded-lg p-2">{statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
              <input type="date" placeholder="Date livraison" value={formData.deliveryDate} onChange={e => setFormData({...formData, deliveryDate: e.target.value})} className="border rounded-lg p-2" />
            </div>
            <div className="flex gap-3 mt-6"><button onClick={handleSubmit} className="flex-1 bg-purple-600 text-white py-2 rounded-lg">{editingOrder ? 'Modifier' : 'Ajouter'}</button><button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomOrdersPage;