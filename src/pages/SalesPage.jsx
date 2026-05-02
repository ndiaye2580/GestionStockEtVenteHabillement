import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Plus, Trash2, Receipt, Package } from 'lucide-react';
import Notification from '../components/Notification';

const SalesPage = () => {
  const { products, sales, addSale, deleteSale, availableSizes } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({ 
    productId: '', 
    size: '', 
    quantity: '', 
    client: '',
    paymentMethod: 'wave' 
  });

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const selectedProduct = products.find(p => p.id === parseInt(formData.productId));
  
  // Obtenir le stock disponible pour la taille sélectionnée
  const getAvailableStock = () => {
    if (!selectedProduct || !formData.size) return 0;
    return selectedProduct.stock?.[formData.size] || 0;
  };

  // Obtenir les tailles disponibles pour le produit sélectionné
  const getAvailableSizesForProduct = () => {
    if (!selectedProduct || !selectedProduct.stock) return [];
    return availableSizes.filter(size => (selectedProduct.stock[size] || 0) > 0);
  };

  const handleProductChange = (productId) => {
    setFormData({ ...formData, productId, size: '', quantity: '' });
  };

  const handleSubmit = () => {
    if (!formData.productId || !formData.size || !formData.quantity) {
      showNotification('Veuillez sélectionner un produit, une taille et une quantité', 'error');
      return;
    }

    const quantity = parseInt(formData.quantity);
    const availableStock = getAvailableStock();

    if (quantity > availableStock) {
      showNotification(`Stock insuffisant pour la taille ${formData.size}. Disponible: ${availableStock}`, 'error');
      return;
    }

    const success = addSale({
      productId: parseInt(formData.productId),
      size: formData.size,
      quantity: quantity,
      client: formData.client || 'Client anonyme',
      paymentMethod: formData.paymentMethod
    });

    if (success) {
      showNotification(`Vente enregistrée: ${quantity} x ${selectedProduct?.name} (Taille ${formData.size})`, 'success');
      setShowModal(false);
      setFormData({ productId: '', size: '', quantity: '', client: '', paymentMethod: 'wave' });
    } else {
      showNotification('Erreur lors de l\'enregistrement', 'error');
    }
  };

  const getPaymentLabel = (method) => {
    switch(method) {
      case 'wave': return 'Wave';
      case 'orange_money': return 'Orange Money';
      case 'cash': return 'Espèces';
      default: return method;
    }
  };

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Ventes</h1>
          <p className="text-gray-500 mt-1">Enregistrez vos ventes avec sélection de taille</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
        >
          <Plus size={18} /> Nouvelle vente
        </button>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-blue-50 rounded-xl p-3">
          <p className="text-xs text-gray-500">Ventes Wave</p>
          <p className="text-xl font-bold text-blue-600">{sales.filter(s => s.paymentMethod === 'wave').length}</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-3">
          <p className="text-xs text-gray-500">Orange Money</p>
          <p className="text-xl font-bold text-orange-600">{sales.filter(s => s.paymentMethod === 'orange_money').length}</p>
        </div>
        <div className="bg-green-50 rounded-xl p-3">
          <p className="text-xs text-gray-500">Espèces</p>
          <p className="text-xl font-bold text-green-600">{sales.filter(s => s.paymentMethod === 'cash').length}</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-3">
          <p className="text-xs text-gray-500">CA total</p>
          <p className="text-xl font-bold text-purple-600">{sales.reduce((sum, s) => sum + s.total, 0).toLocaleString()} FCFA</p>
        </div>
      </div>

      {/* Tableau des ventes */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Taille</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantité</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total (FCFA)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paiement</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm text-gray-600">{new Date(sale.date).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{sale.productName}</td>
                  <td className="px-6 py-4 text-sm"><span className="px-2 py-1 bg-gray-100 rounded-full text-xs">{sale.size}</span></td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.quantity}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-600">{sale.total.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.client}</td>
                  <td className="px-6 py-4 text-sm"><span className="px-2 py-1 rounded-full text-xs bg-gray-100">{getPaymentLabel(sale.paymentMethod)}</span></td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => deleteSale(sale.id)} className="text-red-600 hover:text-red-800 transition">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr><td colSpan="8" className="px-6 py-8 text-center text-gray-500">Aucune vente enregistrée</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Vente avec sélection taille */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-2 mb-4">
              <Receipt className="text-emerald-600" size={24} />
              <h2 className="text-xl font-semibold">Nouvelle vente</h2>
            </div>
            <div className="space-y-3">
              {/* Sélection produit */}
              <select
                value={formData.productId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Sélectionner un produit</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} - {p.price.toLocaleString()} FCFA
                  </option>
                ))}
              </select>

              {/* Sélection taille (uniquement les tailles avec stock) */}
              {selectedProduct && (
                <>
                  <select
                    value={formData.size}
                    onChange={(e) => setFormData({...formData, size: e.target.value, quantity: ''})}
                    className="w-full px-3 py-2 border rounded-lg"
                    disabled={getAvailableSizesForProduct().length === 0}
                  >
                    <option value="">Sélectionner une taille</option>
                    {getAvailableSizesForProduct().map(size => (
                      <option key={size} value={size}>
                        {size} - Stock: {selectedProduct.stock[size]} unités
                      </option>
                    ))}
                  </select>

                  {/* Affichage du stock disponible */}
                  {formData.size && (
                    <div className="bg-gray-50 p-3 rounded-lg text-sm">
                      <p>Prix unitaire: <strong>{selectedProduct.price.toLocaleString()} FCFA</strong></p>
                      <p>Stock disponible pour {formData.size}: <strong className="text-emerald-600">{getAvailableStock()}</strong> unités</p>
                    </div>
                  )}

                  <input
                    type="number"
                    placeholder="Quantité"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />

                  {formData.quantity && formData.size && (
                    <div className="bg-emerald-50 p-3 rounded-lg text-sm text-emerald-700">
                      Total: <strong>{(selectedProduct.price * parseInt(formData.quantity)).toLocaleString()} FCFA</strong>
                    </div>
                  )}
                </>
              )}

              <input
                type="text"
                placeholder="Nom du client (optionnel)"
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />

              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="wave">💰 Wave</option>
                <option value="orange_money">📱 Orange Money</option>
                <option value="cash">💵 Espèces</option>
              </select>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={handleSubmit} className="flex-1 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition">
                Enregistrer la vente
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesPage;