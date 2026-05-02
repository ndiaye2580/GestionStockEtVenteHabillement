import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Plus, Search, Edit, Trash2, Upload, X, Package } from 'lucide-react';
import Notification from '../components/Notification';
import ProductImage from '../components/ProductImage';

const ProductsPage = () => {
  const { products, addProduct, updateProduct, deleteProduct, availableSizes } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [notification, setNotification] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  
  // Formulaire produit
  const [formData, setFormData] = useState({
    name: '', price: '', category: 'boubou', supplier: '', imageUrl: '',
    stock: {}
  });

  // Initialiser le stock pour chaque taille
  const initializeStock = () => {
    const stock = {};
    availableSizes.forEach(size => {
      stock[size] = '';
    });
    return stock;
  };

  const handleStockChange = (size, value) => {
    setFormData({
      ...formData,
      stock: { ...formData.stock, [size]: value }
    });
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showNotification('Image trop volumineuse (max 2MB)', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url) => {
    setImagePreview(url);
    setFormData({ ...formData, imageUrl: url });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.price) {
      showNotification('Veuillez remplir les champs obligatoires', 'error');
      return;
    }

    // Vérifier qu'au moins une taille a du stock
    const hasStock = Object.values(formData.stock).some(val => parseInt(val) > 0);
    if (!hasStock) {
      showNotification('Veuillez indiquer le stock pour au moins une taille', 'error');
      return;
    }

    const product = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      supplier: formData.supplier,
      imageUrl: formData.imageUrl || null,
      stock: {}
    };

    // Convertir les valeurs de stock en nombres
    availableSizes.forEach(size => {
      product.stock[size] = parseInt(formData.stock[size]) || 0;
    });

    if (editingProduct) {
      updateProduct(editingProduct.id, product);
      showNotification('Produit modifié avec succès', 'success');
    } else {
      addProduct(product);
      showNotification('Produit ajouté avec succès', 'success');
    }

    setShowModal(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', category: 'boubou', supplier: '', imageUrl: '', stock: initializeStock() });
    setImagePreview('');
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      supplier: product.supplier || '',
      imageUrl: product.imageUrl || '',
      stock: { ...product.stock }
    });
    setImagePreview(product.imageUrl || '');
    setShowModal(true);
  };

  // Calculer le stock total d'un produit
  const getTotalStock = (product) => {
    if (!product.stock) return 0;
    return Object.values(product.stock).reduce((sum, val) => sum + (parseInt(val) || 0), 0);
  };

  // Obtenir les tailles disponibles
  const getAvailableSizes = (product) => {
    if (!product.stock) return [];
    return availableSizes.filter(size => (product.stock[size] || 0) > 0);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Produits</h1>
          <p className="text-gray-500 mt-1">Gérez votre catalogue avec stock par taille</p>
        </div>
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({ name: '', price: '', category: 'boubou', supplier: '', imageUrl: '', stock: initializeStock() });
            setImagePreview('');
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
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500"
        />
      </div>

      {/* Liste produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => {
          const totalStock = getTotalStock(product);
          const availableSizesList = getAvailableSizes(product);
          
          return (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition p-4">
              <div className="flex gap-3">
                <ProductImage src={product.imageUrl} alt={product.name} category={product.category} size="lg" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{product.name}</h3>
                      <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(product)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => { if (window.confirm('Supprimer ce produit ?')) deleteProduct(product.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="text-amber-600 font-bold">{product.price.toLocaleString()} FCFA</span>
                    <span className="ml-2 text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <Package size={14} /> Stock total: {totalStock}
                    </span>
                  </div>
                  {availableSizesList.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {availableSizesList.map(size => (
                        <span key={size} className="px-2 py-0.5 bg-gray-100 text-xs rounded-full text-gray-600">
                          {size}: {product.stock[size]}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Produit avec saisie stock par taille */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{editingProduct ? 'Modifier' : 'Nouveau'} produit</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            {/* Image */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Image du produit</label>
              <div className="flex items-start gap-4">
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-amber-50 file:text-amber-700" />
                  <input type="text" placeholder="Ou URL d'image en ligne" value={formData.imageUrl} onChange={(e) => handleImageUrlChange(e.target.value)} className="w-full text-sm border rounded-lg p-2" />
                </div>
              </div>
            </div>

            {/* Infos générales */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <input type="text" placeholder="Nom du produit *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="border rounded-lg p-2" />
              <input type="number" step="0.01" placeholder="Prix (FCFA) *" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="border rounded-lg p-2" />
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="border rounded-lg p-2">
                <option value="boubou">Boubou</option><option value="kaftan">Kaftan</option><option value="robe">Robe</option><option value="complet">Complet</option>
              </select>
              <input type="text" placeholder="Fournisseur" value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} className="border rounded-lg p-2" />
            </div>

            {/* Stock par taille */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock par taille</label>
              <div className="grid grid-cols-5 gap-2">
                {availableSizes.map(size => (
                  <div key={size} className="flex flex-col items-center">
                    <span className="text-sm font-medium text-gray-600">{size}</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.stock[size] || ''}
                      onChange={(e) => handleStockChange(size, e.target.value)}
                      className="w-full text-center border rounded-lg p-1 text-sm"
                      placeholder="0"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">Remplissez les quantités pour chaque taille disponible</p>
            </div>

            <div className="flex gap-3 mt-4">
              <button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition">
                {editingProduct ? 'Modifier' : 'Ajouter'}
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

export default ProductsPage;