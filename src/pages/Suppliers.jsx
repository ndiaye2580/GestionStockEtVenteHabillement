import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Truck, Plus, Edit, Trash2, Phone, Mail, MapPin, User } from 'lucide-react';
import Notification from '../components/Notification';

const SuppliersPage = () => {
  const { suppliers, addSupplier, deleteSupplier } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({ name: '', contact: '', email: '', phone: '', address: '' });

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      showNotification('Veuillez entrer le nom du fournisseur', 'error');
      return;
    }
    addSupplier(formData);
    showNotification('Fournisseur ajouté avec succès', 'success');
    setShowModal(false);
    setEditingSupplier(null);
    setFormData({ name: '', contact: '', email: '', phone: '', address: '' });
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      contact: supplier.contact || '',
      email: supplier.email || '',
      phone: supplier.phone || '',
      address: supplier.address || ''
    });
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Truck className="text-amber-600" size={28} />
            Fournisseurs
          </h1>
          <p className="text-gray-500 mt-1">Gérez vos partenaires et fournisseurs</p>
        </div>
        <button
          onClick={() => {
            setEditingSupplier(null);
            setFormData({ name: '', contact: '', email: '', phone: '', address: '' });
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          <Plus size={18} /> Nouveau fournisseur
        </button>
      </div>

      {/* Liste des fournisseurs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.map((supplier) => (
          <div key={supplier.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Truck size={20} className="text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{supplier.name}</h3>
                  {supplier.contact && (
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <User size={12} /> {supplier.contact}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleEdit(supplier)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg">
                  <Edit size={16} />
                </button>
                <button onClick={() => deleteSupplier(supplier.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-gray-100">
              {supplier.email && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={14} className="text-gray-400" />
                  <span className="truncate">{supplier.email}</span>
                </div>
              )}
              {supplier.phone && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={14} className="text-gray-400" />
                  <span>{supplier.phone}</span>
                </div>
              )}
              {supplier.address && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={14} className="text-gray-400" />
                  <span className="truncate">{supplier.address}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Fournisseur */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingSupplier ? 'Modifier le fournisseur' : 'Nouveau fournisseur'}
            </h2>
            <div className="space-y-3">
              <input type="text" placeholder="Nom du fournisseur *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <input type="text" placeholder="Personne de contact" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <input type="tel" placeholder="Téléphone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <textarea placeholder="Adresse" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows="2" className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition">
                {editingSupplier ? 'Modifier' : 'Ajouter'}
              </button>
              <button onClick={() => { setShowModal(false); setEditingSupplier(null); }} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuppliersPage;