import React from 'react';
import { 
  LayoutDashboard, Package, ShoppingBag, Truck, Users, 
  Scissors, Layers, Shirt, X 
} from 'lucide-react';
import { useStore } from '../contexts/StoreContext';

const Sidebar = ({ mobile, onClose }) => {
  const { currentPage, setCurrentPage } = useStore();

  const navItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'variants', label: 'Tailles & couleurs', icon: Shirt },
    { id: 'fabric', label: 'Stock tissus', icon: Scissors },
    { id: 'custom-orders', label: 'Commandes sur mesure', icon: Scissors },
    { id: 'models', label: 'Modèles types', icon: Layers },
    { id: 'sales', label: 'Ventes', icon: ShoppingBag },
    { id: 'suppliers', label: 'Fournisseurs', icon: Truck },
    { id: 'clients', label: 'Clients', icon: Users },
  ];

  const handleNavigation = (id) => {
    setCurrentPage(id);
    if (mobile && onClose) onClose();
  };

  return (
    <div className="h-full bg-gradient-to-b from-amber-900 to-amber-800 text-white flex flex-col w-64">
      <div className="p-6 border-b border-amber-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scissors size={28} />
            <div>
              <h1 className="text-xl font-bold">Atelier Mode</h1>
              <p className="text-xs text-amber-200">Sénégal · Couture</p>
            </div>
          </div>
          {mobile && (
            <button onClick={onClose} className="p-1 hover:bg-amber-700 rounded-lg">
              <X size={24} />
            </button>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-all duration-200 ${
              currentPage === item.id
                ? 'bg-amber-700 shadow-lg'
                : 'hover:bg-amber-700/50'
            }`}
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-amber-700 text-xs text-amber-200">
        <p>© 2026 Atelier Mode</p>
        <p>Version 3.0.0</p>
      </div>
    </div>
  );
};

export default Sidebar;