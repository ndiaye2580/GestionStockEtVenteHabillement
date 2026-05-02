import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Package, Plus, Edit, Trash2, Search, Shirt, Palette, Ruler } from 'lucide-react';
import Notification from '../components/Notification';

const ProductVariantsPage = () => {
  const { products, productVariants, addVariant, updateVariant, deleteVariant } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({
    productId: '', size: 'M', color: '', quantity: '', sku: ''
  });

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'];
  const colors = ['Bleu', 'Noir', 'Blanc', 'Rouge', 'Vert', 'Jaune', 'Or', 'Argent', 'Marron', 'Beige'];

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (!formData.productId || !formData.quantity) {
      showNotification('Veuillez remplir tous les champs', 'error');
      return;
    }

    const variant = {
      productId: parseInt(formData.productId),
      size: formData.size,
      color: formData.color,
      quantity: parseInt(formData.quantity),
      sku: formData.sku || `${formData.productId}-${formData.size}-${formData.color}`
    };

    if (editingVariant) {
      updateVariant(editingVariant.id, variant);
      showNotification('Variante modifiée', 'success');
    } else {
      addVariant(variant);
      showNotification('Variante ajoutée', 'success');
    }

    setShowModal(false);
    setEditingVariant(null);
    setFormData({ productId: '', size: 'M', color: '', quantity: '', sku: '' });
  };

  const handleEdit = (variant) => {
    setEditingVariant(variant);
    setFormData({
      productId: variant.productId.toString(),
      size: variant.size,
      color: variant.color,
      quantity: variant.quantity.toString(),
      sku: variant.sku
    });
    setShowModal(true);
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.id === productId);
    return product ? product.name : 'Produit inconnu';
  };

  const filteredVariants = productVariants.filter(v =>
    getProductName(v.productId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.color.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStock = productVariants.reduce((sum, v) => sum + v.quantity, 0);

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Shirt className="text-amber-600" size={28} />
            Gestion des tailles & couleurs
          </h1>
          <p className="text-gray-500 mt-1">Stock total : {totalStock} articles</p>
        </div>
        <button
          onClick={() => { setEditingVariant(null); setFormData({ productId: '', size: 'M', color: '', quantity: '', sku: '' }); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          <Plus size={18} /> Ajouter variante
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input type="text" placeholder="Rechercher par produit, taille ou couleur..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium">Produit</th>
              <th className="px-6 py-3 text-left text-xs font-medium">Taille</th>
              <th className="px-6 py-3 text-left text-xs font-medium">Couleur</th>
              <th className="px-6 py-3 text-left text-xs font-medium">Quantité</th>
              <th className="px-6 py-3 text-left text-xs font-medium">SKU</th>
              <th className="px-6 py-3 text-right text-xs font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredVariants.map((variant) => (
              <tr key={variant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium">{getProductName(variant.productId)}</td>
                <td className="px-6 py-4 text-sm"><span className="flex items-center gap-1"><Ruler size={14} /> {variant.size}</span></td>
                <td className="px-6 py-4 text-sm"><span className="flex items-center gap-1"><Palette size={14} /> {variant.color}</span></td>
                <td className="px-6 py-4 text-sm"><span className={`font-medium ${variant.quantity < 3 ? 'text-red-600' : 'text-green-600'}`}>{variant.quantity}</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">{variant.sku}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleEdit(variant)} className="text-blue-600 mr-2"><Edit size={16} /></button>
                  <button onClick={() => { if (confirm('Supprimer ?')) deleteVariant(variant.id); }} className="text-red-600"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold mb-4">{editingVariant ? 'Modifier' : 'Ajouter'} une variante</h2>
            <div className="space-y-3">
              <select value={formData.productId} onChange={e => setFormData({...formData, productId: e.target.value})} className="w-full border rounded-lg p-2">
                <option value="">Sélectionner un produit</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <select value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})} className="w-full border rounded-lg p-2">
                {sizes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <select value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-full border rounded-lg p-2">
                <option value="">Sélectionner une couleur</option>
                {colors.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input type="number" placeholder="Quantité" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} className="w-full border rounded-lg p-2" />
              <input type="text" placeholder="SKU (optionnel)" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full border rounded-lg p-2" />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg">{editingVariant ? 'Modifier' : 'Ajouter'}</button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductVariantsPage;