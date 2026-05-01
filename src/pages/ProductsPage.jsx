import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Plus, Search, Edit, Trash2, Shirt, Scissors } from 'lucide-react';
import Notification from '../components/Notification';

const ProductsPage = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({
    name: '', price: '', quantity: '', category: 'boubou', size: 'M', supplier: ''
  });

  const categories = [
    { value: 'boubou', label: 'Boubou', icon: Shirt },
    { value: 'kaftan', label: 'Kaftan', icon: Scissors },
    { value: 'robe', label: 'Robe', icon: Shirt },
    { value: 'complet', label: 'Complet Homme', icon: Shirt },
    { value: 'tissu', label: 'Tissu Wax', icon: Scissors },
    { value: 'accessoire', label: 'Accessoire', icon: Scissors },
    { value: 'enfant', label: 'Enfant', icon: Shirt },
    { value: 'chaussures', label: 'Chaussures', icon: Shirt }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44', 'Unique'];

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.price || !formData.quantity) {
      showNotification('Veuillez remplir tous les champs obligatoires', 'error');
      return;
    }

    const product = {
      name: formData.name,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
      category: formData.category,
      size: formData.size,
      supplier: formData.supplier
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, product);
      showNotification('Produit modifié avec succès', 'success');
    } else {
      addProduct(product);
      showNotification('Produit ajouté avec succès', 'success');
    }

    setShowModal(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', quantity: '', category: 'boubou', size: 'M', supplier: '' });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
      category: product.category,
      size: product.size,
      supplier: product.supplier || ''
    });
    setShowModal(true);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Produits</h1>
          <p className="text-gray-500 mt-1">Gérez votre catalogue d'articles - Valeur stock: {totalValue.toLocaleString()} FCFA</p>
        </div>
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({ name: '', price: '', quantity: '', category: 'boubou', size: 'M', supplier: '' });
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          <Plus size={18} /> Nouveau produit
        </button>
      </div>

      {/* Recherche */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>

      {/* Liste produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-500">
                  {categories.find(c => c.value === product.category)?.label || product.category} · {product.size}
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleEdit(product)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                  <Edit size={16} />
                </button>
                <button onClick={() => deleteProduct(product.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="mt-3 flex justify-between items-center">
              <span className="text-amber-600 font-bold">{product.price.toLocaleString()} FCFA</span>
              <span className={`text-sm ${product.quantity < 5 ? 'text-red-500 font-medium' : 'text-green-600'}`}>
                Stock: {product.quantity}
              </span>
            </div>
            {product.supplier && (
              <p className="mt-2 text-xs text-gray-400">Fournisseur: {product.supplier}</p>
            )}
          </div>
        ))}
      </div>

      {/* Modal Produit (inchangé mais avec FCFA) */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-semibold mb-4">{editingProduct ? 'Modifier le produit' : 'Nouveau produit'}</h2>
            <div className="space-y-3">
              <input type="text" placeholder="Nom du produit *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <input type="number" step="0.01" placeholder="Prix (FCFA) *" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <input type="number" placeholder="Quantité *" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                {categories.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
              </select>
              <select value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                {sizes.map(size => <option key={size} value={size}>{size}</option>)}
              </select>
              <input type="text" placeholder="Fournisseur" value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition">{editingProduct ? 'Modifier' : 'Ajouter'}</button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;