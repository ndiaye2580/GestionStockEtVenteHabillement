import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Layers, Plus, Edit, Trash2, Search, Clock, Ruler, DollarSign, Upload, X } from 'lucide-react';
import Notification from '../components/Notification';
import ProductImage from '../components/ProductImage';

const ModelLibraryPage = () => {
  const { models, addModel, updateModel, deleteModel } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingModel, setEditingModel] = useState(null);
  const [notification, setNotification] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [formData, setFormData] = useState({
    name: '', category: 'boubou', basePrice: '', fabricRequired: '', laborHours: '', description: '', imageUrl: ''
  });

  const categories = ['boubou', 'kaftan', 'robe', 'complet', 'accessoire', 'enfant'];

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
    if (!formData.name || !formData.basePrice) {
      showNotification('Champs obligatoires', 'error');
      return;
    }

    const model = {
      name: formData.name,
      category: formData.category,
      basePrice: parseFloat(formData.basePrice),
      fabricRequired: parseFloat(formData.fabricRequired) || 0,
      laborHours: parseFloat(formData.laborHours) || 0,
      description: formData.description,
      imageUrl: formData.imageUrl || null
    };

    if (editingModel) {
      updateModel(editingModel.id, model);
      showNotification('Modèle modifié', 'success');
    } else {
      addModel(model);
      showNotification('Modèle ajouté', 'success');
    }

    setShowModal(false);
    setEditingModel(null);
    setFormData({ name: '', category: 'boubou', basePrice: '', fabricRequired: '', laborHours: '', description: '', imageUrl: '' });
    setImagePreview('');
  };

  const handleEdit = (model) => {
    setEditingModel(model);
    setFormData({
      name: model.name,
      category: model.category,
      basePrice: model.basePrice.toString(),
      fabricRequired: model.fabricRequired?.toString() || '',
      laborHours: model.laborHours?.toString() || '',
      description: model.description || '',
      imageUrl: model.imageUrl || ''
    });
    setImagePreview(model.imageUrl || '');
    setShowModal(true);
  };

  const filteredModels = models?.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (!models) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold flex items-center gap-2"><Layers className="text-amber-600" /> Bibliothèque de modèles</h1><p className="text-gray-500">Modèles types pour les commandes sur mesure</p></div>
        <button onClick={() => { setEditingModel(null); setFormData({ name: '', category: 'boubou', basePrice: '', fabricRequired: '', laborHours: '', description: '', imageUrl: '' }); setImagePreview(''); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg"><Plus size={18} /> Nouveau modèle</button>
      </div>

      <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Rechercher un modèle..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredModels.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-gray-500">Aucun modèle trouvé</div>
        ) : (
          filteredModels.map((model) => (
            <div key={model.id} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">
              <div className="flex gap-3">
                <ProductImage src={model.imageUrl} alt={model.name} category={model.category} size="lg" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div><h3 className="font-semibold text-lg">{model.name}</h3><p className="text-sm text-gray-500 capitalize">{model.category}</p></div>
                    <div className="flex gap-1"><button onClick={() => handleEdit(model)} className="p-1.5 text-blue-600"><Edit size={16} /></button><button onClick={() => deleteModel(model.id)} className="p-1.5 text-red-600"><Trash2 size={16} /></button></div>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between"><span className="text-gray-500 flex items-center gap-1"><DollarSign size={14} /> Prix</span><span className="font-bold text-emerald-600">{model.basePrice.toLocaleString()} FCFA</span></div>
                    {model.fabricRequired > 0 && <div className="flex justify-between"><span className="text-gray-500 flex items-center gap-1"><Ruler size={14} /> Tissu</span><span>{model.fabricRequired} m</span></div>}
                    {model.laborHours > 0 && <div className="flex justify-between"><span className="text-gray-500 flex items-center gap-1"><Clock size={14} /> Temps</span><span>{model.laborHours} h</span></div>}
                  </div>
                  {model.description && <p className="text-xs text-gray-400 mt-2">{model.description}</p>}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold">{editingModel ? 'Modifier' : 'Ajouter'} un modèle</h2><button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div>
            
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-2">Image du modèle</label><div className="flex items-start gap-4"><div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border">{imagePreview ? <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" /> : <Upload className="w-6 h-6 text-gray-400" />}</div><div className="flex-1 space-y-2"><input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-amber-50 file:text-amber-700" /><input type="text" placeholder="Ou URL d'image" value={formData.imageUrl} onChange={(e) => handleImageUrlChange(e.target.value)} className="w-full text-sm border rounded-lg p-2" /></div></div></div>

            <div className="space-y-3"><input type="text" placeholder="Nom du modèle *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-2" /><select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border rounded-lg p-2">{categories.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}</select><input type="number" placeholder="Prix de base (FCFA) *" value={formData.basePrice} onChange={e => setFormData({...formData, basePrice: e.target.value})} className="w-full border rounded-lg p-2" /><input type="number" step="0.1" placeholder="Mètres de tissu requis" value={formData.fabricRequired} onChange={e => setFormData({...formData, fabricRequired: e.target.value})} className="w-full border rounded-lg p-2" /><input type="number" step="0.5" placeholder="Heures de travail" value={formData.laborHours} onChange={e => setFormData({...formData, laborHours: e.target.value})} className="w-full border rounded-lg p-2" /><textarea placeholder="Description / instructions" rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border rounded-lg p-2" /></div>
            <div className="flex gap-3 mt-6"><button onClick={handleSubmit} className="flex-1 bg-amber-600 text-white py-2 rounded-lg">{editingModel ? 'Modifier' : 'Ajouter'}</button><button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelLibraryPage;