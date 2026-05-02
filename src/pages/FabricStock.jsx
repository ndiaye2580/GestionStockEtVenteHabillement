import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { Scissors, Plus, Edit, Trash2, Search, AlertCircle, Ruler, Upload, X } from 'lucide-react';
import Notification from '../components/Notification';
import ProductImage from '../components/ProductImage';

const FabricStockPage = () => {
  const { fabricStock, addFabric, updateFabric, deleteFabric, consumeFabric } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showConsumeModal, setShowConsumeModal] = useState(false);
  const [selectedFabric, setSelectedFabric] = useState(null);
  const [consumeMeters, setConsumeMeters] = useState('');
  const [editingFabric, setEditingFabric] = useState(null);
  const [notification, setNotification] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [formData, setFormData] = useState({
    name: '', type: 'wax', supplier: '', meters: '', pricePerMeter: '', reorderLevel: '', imageUrl: ''
  });

  const fabricTypes = ['wax', 'bazin', 'dentelle', 'pagne', 'soie', 'coton', 'autre'];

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
    if (!formData.name || !formData.meters || !formData.pricePerMeter) {
      showNotification('Champs obligatoires', 'error');
      return;
    }

    const fabric = {
      name: formData.name,
      type: formData.type,
      supplier: formData.supplier,
      meters: parseFloat(formData.meters),
      pricePerMeter: parseFloat(formData.pricePerMeter),
      reorderLevel: parseFloat(formData.reorderLevel) || 5,
      imageUrl: formData.imageUrl || null
    };

    if (editingFabric) {
      updateFabric(editingFabric.id, fabric);
      showNotification('Tissu modifié', 'success');
    } else {
      addFabric(fabric);
      showNotification('Tissu ajouté', 'success');
    }

    setShowModal(false);
    setEditingFabric(null);
    setFormData({ name: '', type: 'wax', supplier: '', meters: '', pricePerMeter: '', reorderLevel: '', imageUrl: '' });
    setImagePreview('');
  };

  const handleEdit = (fabric) => {
    setEditingFabric(fabric);
    setFormData({
      name: fabric.name,
      type: fabric.type,
      supplier: fabric.supplier || '',
      meters: fabric.meters.toString(),
      pricePerMeter: fabric.pricePerMeter.toString(),
      reorderLevel: fabric.reorderLevel.toString(),
      imageUrl: fabric.imageUrl || ''
    });
    setImagePreview(fabric.imageUrl || '');
    setShowModal(true);
  };

  const handleConsume = () => {
    if (!consumeMeters || consumeMeters <= 0) {
      showNotification('Quantité valide requise', 'error');
      return;
    }
    if (parseFloat(consumeMeters) > selectedFabric.meters) {
      showNotification('Stock insuffisant', 'error');
      return;
    }
    consumeFabric(selectedFabric.id, parseFloat(consumeMeters));
    showNotification(`${consumeMeters}m consommés`, 'success');
    setShowConsumeModal(false);
    setConsumeMeters('');
    setSelectedFabric(null);
  };

  const filteredFabrics = fabricStock?.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (f.supplier && f.supplier.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  const totalMeters = fabricStock?.reduce((sum, f) => sum + f.meters, 0) || 0;
  const totalValue = fabricStock?.reduce((sum, f) => sum + (f.meters * f.pricePerMeter), 0) || 0;
  const lowStockFabrics = fabricStock?.filter(f => f.meters < f.reorderLevel) || [];

  if (!fabricStock) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      {notification && <Notification {...notification} onClose={() => setNotification(null)} />}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Scissors className="text-emerald-600" size={28} />
            Stock de tissus
          </h1>
          <p className="text-gray-500 mt-1">Total: {totalMeters.toFixed(1)} mètres · Valeur: {totalValue.toLocaleString()} FCFA</p>
        </div>
        <button onClick={() => { setEditingFabric(null); setFormData({ name: '', type: 'wax', supplier: '', meters: '', pricePerMeter: '', reorderLevel: '', imageUrl: '' }); setImagePreview(''); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
          <Plus size={18} /> Ajouter tissu
        </button>
      </div>

      {lowStockFabrics.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-yellow-800"><AlertCircle size={20} /> Alertes stock bas</div>
          <div className="mt-2 flex flex-wrap gap-2">{lowStockFabrics.map(f => (<span key={f.id} className="bg-yellow-100 px-3 py-1 rounded-full text-sm">{f.name}: {f.meters.toFixed(1)}m restants</span>))}</div>
        </div>
      )}

      <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" /><input type="text" placeholder="Rechercher un tissu..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFabrics.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-gray-500">Aucun tissu trouvé</div>
        ) : (
          filteredFabrics.map((fabric) => (
            <div key={fabric.id} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">
              <div className="flex gap-3">
                <ProductImage src={fabric.imageUrl} alt={fabric.name} category="tissu" size="lg" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div><h3 className="font-semibold text-lg">{fabric.name}</h3><p className="text-sm text-gray-500 capitalize">{fabric.type} · {fabric.supplier}</p></div>
                    <div className="flex gap-1"><button onClick={() => handleEdit(fabric)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16} /></button><button onClick={() => deleteFabric(fabric.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button></div>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between items-center"><span className="text-gray-500">Stock</span><span className="font-bold text-emerald-600 flex items-center gap-1"><Ruler size={14} /> {fabric.meters.toFixed(1)} m</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500">Prix/m</span><span className="font-medium">{fabric.pricePerMeter.toLocaleString()} FCFA</span></div>
                  </div>
                  <button onClick={() => { setSelectedFabric(fabric); setShowConsumeModal(true); }} className="mt-2 w-full py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition">📉 Consommer du tissu</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold">{editingFabric ? 'Modifier' : 'Ajouter'} un tissu</h2><button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div>
            
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-2">Image du tissu</label><div className="flex items-start gap-4"><div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border">{imagePreview ? <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" /> : <Upload className="w-6 h-6 text-gray-400" />}</div><div className="flex-1 space-y-2"><input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-emerald-50 file:text-emerald-700" /><input type="text" placeholder="Ou URL d'image" value={formData.imageUrl} onChange={(e) => handleImageUrlChange(e.target.value)} className="w-full text-sm border rounded-lg p-2" /></div></div></div>

            <div className="space-y-3">
              <input type="text" placeholder="Nom du tissu *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-2" />
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full border rounded-lg p-2">{fabricTypes.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}</select>
              <input type="text" placeholder="Fournisseur" value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} className="w-full border rounded-lg p-2" />
              <input type="number" step="0.1" placeholder="Mètres disponibles *" value={formData.meters} onChange={e => setFormData({...formData, meters: e.target.value})} className="w-full border rounded-lg p-2" />
              <input type="number" step="1" placeholder="Prix au mètre (FCFA) *" value={formData.pricePerMeter} onChange={e => setFormData({...formData, pricePerMeter: e.target.value})} className="w-full border rounded-lg p-2" />
              <input type="number" step="0.1" placeholder="Seuil alerte (m)" value={formData.reorderLevel} onChange={e => setFormData({...formData, reorderLevel: e.target.value})} className="w-full border rounded-lg p-2" />
            </div>
            <div className="flex gap-3 mt-6"><button onClick={handleSubmit} className="flex-1 bg-emerald-600 text-white py-2 rounded-lg">{editingFabric ? 'Modifier' : 'Ajouter'}</button><button onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button></div>
          </div>
        </div>
      )}

      {showConsumeModal && selectedFabric && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold mb-4">Consommer du tissu</h2>
            <p className="mb-3">Tissu: <strong>{selectedFabric.name}</strong><br />Stock actuel: <strong>{selectedFabric.meters.toFixed(1)} m</strong></p>
            <input type="number" step="0.1" placeholder="Mètres à consommer" value={consumeMeters} onChange={e => setConsumeMeters(e.target.value)} className="w-full border rounded-lg p-2 mb-4" />
            <div className="flex gap-3"><button onClick={handleConsume} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Consommer</button><button onClick={() => { setShowConsumeModal(false); setConsumeMeters(''); }} className="flex-1 bg-gray-200 py-2 rounded-lg">Annuler</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FabricStockPage;