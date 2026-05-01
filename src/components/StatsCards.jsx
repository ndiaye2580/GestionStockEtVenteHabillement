import React from 'react';
import { useStore } from '../contexts/StoreContext';
import { Package, ShoppingBag, TrendingUp, AlertCircle } from 'lucide-react';

const StatsCards = () => {
  const { products, sales } = useStore();
  
  const totalProducts = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const lowStock = products.filter(p => p.quantity < 5).length;

  const cards = [
    { 
      label: 'Stock total', 
      value: totalProducts.toLocaleString(), 
      icon: Package, 
      borderColor: 'border-l-4 border-amber-500', 
      iconColor: 'text-amber-500',
      bgColor: 'bg-amber-50'
    },
    { 
      label: 'Chiffre d\'affaires', 
      value: `${totalSales.toLocaleString()} FCFA`, 
      icon: TrendingUp, 
      borderColor: 'border-l-4 border-emerald-500', 
      iconColor: 'text-emerald-500',
      bgColor: 'bg-emerald-50'
    },
    { 
      label: 'Alertes stock', 
      value: lowStock.toString(), 
      icon: AlertCircle, 
      borderColor: 'border-l-4 border-red-500', 
      iconColor: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    { 
      label: 'Ventes', 
      value: sales.length.toString(), 
      icon: ShoppingBag, 
      borderColor: 'border-l-4 border-purple-500', 
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <div 
          key={idx} 
          className={`bg-white rounded-xl shadow-sm p-4 ${card.borderColor} hover:shadow-md transition-all duration-200`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm">{card.label}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
            <div className={`${card.bgColor} p-2 rounded-lg`}>
              <card.icon className={`w-6 h-6 ${card.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;