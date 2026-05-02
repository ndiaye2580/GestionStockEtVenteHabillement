import React from 'react';
import { useStore } from '../contexts/StoreContext';
import StatsCards from '../components/StatsCards';

const DashboardPage = () => {
  const { products, sales } = useStore();
  const totalValue = products.reduce((sum, p) => sum + (p.price * Object.values(p.stock || {}).reduce((a, b) => a + (parseInt(b) || 0), 0)), 0);
  const recentSales = sales.slice(0, 5);
  
  // Calculer le stock total (toutes tailles confondues)
  const getTotalStock = (product) => {
    if (!product.stock) return 0;
    return Object.values(product.stock).reduce((sum, val) => sum + (parseInt(val) || 0), 0);
  };

  const lowStockProducts = products.filter(p => getTotalStock(p) < 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Bienvenue dans votre espace de gestion</p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Aperçu financier</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Valeur du stock</span>
              <span className="text-xl font-bold text-amber-600">{totalValue.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Nombre de produits</span>
              <span className="text-xl font-bold text-blue-600">{products.length}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Total ventes</span>
              <span className="text-xl font-bold text-emerald-600">{sales.length}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Alertes stock bas</h2>
          {lowStockProducts.length > 0 ? (
            <div className="space-y-2">
              {lowStockProducts.map(product => (
                <div key={product.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-gray-800">{product.name}</p>
                    <p className="text-sm text-red-600">Stock total: {getTotalStock(product)} unités</p>
                  </div>
                  <button className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition">
                    Commander
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">✅ Aucune alerte stock bas</div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">Dernières ventes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Taille</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qté</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm text-gray-600">{new Date(sale.date).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{sale.productName}</td>
                  <td className="px-6 py-4 text-sm"><span className="px-2 py-1 bg-gray-100 rounded-full text-xs">{sale.size}</span></td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.quantity}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-600">{sale.total.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.client}</td>
                </tr>
              ))}
              {recentSales.length === 0 && (
                <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">Aucune vente récente</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;