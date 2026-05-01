import React from 'react';
import { useStore } from '../contexts/StoreContext';
import StatsCards from '../components/StatsCards';

const DashboardPage = () => {
  const { products, sales } = useStore();
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const recentSales = sales.slice(0, 5);
  const lowStockProducts = products.filter(p => p.quantity < 5);

  // Top produits par ventes
  const topProducts = products
    .map(p => ({
      ...p,
      sold: sales.filter(s => s.productName === p.name).reduce((sum, s) => sum + s.quantity, 0),
      revenue: sales.filter(s => s.productName === p.name).reduce((sum, s) => sum + s.total, 0)
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Bienvenue dans votre espace de gestion - Sénégal</p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Aperçu */}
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

        {/* Top produits */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top produits</h2>
          {topProducts.length > 0 ? (
            <div className="space-y-3">
              {topProducts.map((product, idx) => (
                <div key={product.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">
                      {idx + 1}. {product.name}
                    </p>
                    <p className="text-xs text-gray-500">Vendu: {product.sold} unités</p>
                  </div>
                  <p className="font-bold text-emerald-600">{product.revenue.toLocaleString()} FCFA</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">Aucune vente enregistrée</div>
          )}
        </div>
      </div>

      {/* Dernières ventes */}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantité</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total (FCFA)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm text-gray-600">{new Date(sale.date).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{sale.productName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.quantity}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-600">{sale.total.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.client}</td>
                </tr>
              ))}
              {recentSales.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                    Aucune vente récente
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alertes stock bas */}
      {lowStockProducts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            Produits en stock bas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {lowStockProducts.map(product => (
              <div key={product.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <p className="font-medium text-gray-800">{product.name}</p>
                  <p className="text-sm text-red-600">Stock: {product.quantity} unités</p>
                </div>
                <button className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition">
                  Commander
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;