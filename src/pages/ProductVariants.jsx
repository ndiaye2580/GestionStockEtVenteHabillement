import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Shirt, Plus, Edit, Trash2, Search, Palette, Ruler, Upload, X } from 'lucide-react';
import Notification from '../components/Notification';
import ProductImage from '../components/ProductImage';

const ProductVariantsPage = () => {
  const { products, productVariants, addVariant, updateVariant, deleteVariant } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);
  const [notification, setNotification] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [formData, setFormData] = useState({
    productId: '', size: 'M', color: '', quantity: '', sku: '', imageUrl: ''
  });

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'];
  const colors = ['Bleu', 'Noir', 'Blanc', 'Rouge', 'Vert', 'Jaune', 'Or', 'Argent', 'Marron', 'Beige', 'Violet', 'Rose'];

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
        const base64String = reader.result;
        setImagePreview(base64String);
        setFormData({ ...formData, imageUrl: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url) => {
    setImagePreview(url);
    setFormData({ ...formData, imageUrl: url });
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
      sku: formData.sku || `${formData.productId}-${formData.size}-${formData.color}`,
      imageUrl: formData.imageUrl || null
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
    setFormData({ productId: '', size: 'M', color: '', quantity: '', sku: '', imageUrl: '' });
    setImagePreview('');
  };

  const handleEdit = (variant) => {
    setEditingVariant(variant);
    setFormData({
      productId: variant.productId.toString(),
      size: variant.size,
      color: variant.color,
      quantity: variant.quantity.toString(),
      sku: variant.sku,
      imageUrl: variant.imageUrl || ''
    });
    setImagePreview(variant.imageUrl || '');
    setShowModal(true);
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.id === productId);
    return product ? product.name : 'Produit inconnu';
  };

  const filteredVariants = productVariants?.filter(v =>
    getProductName(v.productId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.color.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const totalStock = productVariants?.reduce((sum, v) => sum + v.quantity, 0) || 0;

  if (!productVariants) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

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
          onClick={() => { setEditingVariant(null); setFormData({ productId: '', size: 'M', color: '', quantity: '', sku: '', imageUrl: '' }); setImagePreview(''); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          <Plus size={18} /> Ajouter variante
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input type="text" placeholder="Rechercher par produit, taille ou couleur..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVariants.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-gray-500">Aucune variante trouvée</div>
        ) : (
          filteredVariants.map((variant) => (
            <div key={variant.id} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">
              <div className="flex gap-3">
                <ProductImage src={variant.imageUrl} alt={getProductName(variant.productId)} category="product" size="lg" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{getProductName(variant.productId)}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-2"><Ruler size={14} /> {variant.size} · <Palette size={14} /> {variant.color}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(variant)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                      <button onClick={() => { if (confirm('Supprimer ?')) deleteVariant(variant.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className={`font-bold ${variant.quantity < 3 ? 'text-red-600' : 'text-green-600'}`}>Stock: {variant.quantity}</span>
                    <p className="text-xs text-gray-400 mt-1">SKU: {variant.sku}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold">{editingVariant ? 'Modifier' : 'Ajouter'} une variante</h2><button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div>
            
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-2">Image de la variante</label><div className="flex items-start gap-4"><div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border">{imagePreview ? <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" /> : <Upload className="w-6 h-6 text-gray-400" />}</div><div className="flex-1 space-y-2"><input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-amber-50 file:text-amber-700" /><input type="text" placeholder="Ou URL d'image" value={formData.imageUrl} onChange={(e) => handleImageUrlChange(e.target.value)} className="w-full text-sm border rounded-lg p-2" /></div></div></div>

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
            <div className="flex gap-3 mt-6"><button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg">{editingVariant ? 'Modifier' : 'Ajouter'}</button><button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductVariantsPage;