import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Users, Plus, Edit, Trash2, Phone, Mail, MapPin, DollarSign, Calendar, Search } from 'lucide-react';
import Notification from '../components/Notification';

const ClientsPage = () => {
  const { clients, addClient, updateClient, deleteClient, sales } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    address: '' 
  });

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      showNotification('Veuillez entrer le nom du client', 'error');
      return;
    }
    
    if (editingClient) {
      updateClient(editingClient.id, formData);
      showNotification('Client modifié avec succès', 'success');
    } else {
      addClient(formData);
      showNotification('Client ajouté avec succès', 'success');
    }
    
    setShowModal(false);
    setEditingClient(null);
    setFormData({ name: '', email: '', phone: '', address: '' });
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      email: client.email || '',
      phone: client.phone || '',
      address: client.address || ''
    });
    setShowModal(true);
  };

  // Calculer le total dépensé par client
  const getClientTotalSpent = (clientName) => {
    return sales
      .filter(sale => sale.client === clientName)
      .reduce((sum, sale) => sum + sale.total, 0);
  };

  // Dernier achat
  const getLastPurchase = (clientName) => {
    const clientSales = sales.filter(sale => sale.client === clientName);
    if (clientSales.length === 0) return null;
    const latest = clientSales.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    return new Date(latest.date).toLocaleDateString('fr-FR');
  };

  // Nombre d'achats
  const getPurchaseCount = (clientName) => {
    return sales.filter(sale => sale.client === clientName).length;
  };

  // Filtrage des clients
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.phone && client.phone.includes(searchTerm))
  );

  // Statistiques globales
  const totalClients = clients.length;
  const totalSpentAll = clients.reduce((sum, client) => sum + getClientTotalSpent(client.name), 0);
  const activeClients = clients.filter(client => getPurchaseCount(client.name) > 0).length;

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      {/* En-tête */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Users className="text-purple-600" size={28} />
            Clients
          </h1>
          <p className="text-gray-500 mt-1">Gérez votre clientèle et suivez leurs achats</p>
        </div>
        <button
          onClick={() => {
            setEditingClient(null);
            setFormData({ name: '', email: '', phone: '', address: '' });
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-sm"
        >
          <Plus size={18} /> Nouveau client
        </button>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-r from-purple-50 to-white rounded-xl p-3 border border-purple-100">
          <p className="text-xs text-gray-500">Total clients</p>
          <p className="text-xl font-bold text-purple-700">{totalClients}</p>
        </div>
        <div className="bg-gradient-to-r from-emerald-50 to-white rounded-xl p-3 border border-emerald-100">
          <p className="text-xs text-gray-500">CA total</p>
          <p className="text-xl font-bold text-emerald-700">{totalSpentAll.toLocaleString()} FCFA</p>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-3 border border-blue-100">
          <p className="text-xs text-gray-500">Clients actifs</p>
          <p className="text-xl font-bold text-blue-700">{activeClients}</p>
        </div>
        <div className="bg-gradient-to-r from-amber-50 to-white rounded-xl p-3 border border-amber-100">
          <p className="text-xs text-gray-500">Panier moyen</p>
          <p className="text-xl font-bold text-amber-700">
            {sales.length ? (totalSpentAll / sales.length).toLocaleString() : 0} FCFA
          </p>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Rechercher par nom, email ou téléphone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Liste des clients */}
      {filteredClients.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Users size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">Aucun client trouvé</p>
          <button
            onClick={() => {
              setEditingClient(null);
              setFormData({ name: '', email: '', phone: '', address: '' });
              setShowModal(true);
            }}
            className="mt-3 text-purple-600 hover:text-purple-700"
          >
            + Ajouter un client
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => {
            const totalSpent = getClientTotalSpent(client.name);
            const lastPurchase = getLastPurchase(client.name);
            const purchaseCount = getPurchaseCount(client.name);
            
            return (
              <div 
                key={client.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
              >
                <div className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Users size={20} className="text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{client.name}</h3>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="flex items-center gap-1 text-emerald-600">
                            <DollarSign size={12} /> {totalSpent.toLocaleString()} FCFA
                          </span>
                          {purchaseCount > 0 && (
                            <span className="text-gray-400">
                              {purchaseCount} achat{s}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEdit(client)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Modifier"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Supprimer le client "${client.name}" ?`)) {
                            deleteClient(client.id);
                            showNotification('Client supprimé avec succès', 'success');
                          }
                        }}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Supprimer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    {client.email && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={14} className="text-gray-400" />
                        <span className="truncate">{client.email}</span>
                      </div>
                    )}
                    {client.phone && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={14} className="text-gray-400" />
                        <span>{client.phone}</span>
                      </div>
                    )}
                    {client.address && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={14} className="text-gray-400" />
                        <span className="truncate">{client.address}</span>
                      </div>
                    )}
                  </div>

                  {/* Dernier achat */}
                  {lastPurchase && (
                    <div className="mt-3 pt-2 border-t border-gray-50 flex items-center gap-2 text-xs text-gray-400">
                      <Calendar size={12} />
                      <span>Dernier achat : {lastPurchase}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Ajout/Modification Client */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                {editingClient ? 'Modifier le client' : 'Nouveau client'}
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Mamadou Diop"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="client@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    placeholder="77 123 45 67"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse
                  </label>
                  <textarea
                    placeholder="Dakar, Mermoz"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  {editingClient ? 'Modifier' : 'Ajouter'}
                </button>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingClient(null);
                  }}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientsPage;