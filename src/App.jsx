import React from 'react';
import { StoreProvider, useStore } from './contexts/StoreContext';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import SalesPage from './pages/SalesPage';
import SuppliersPage from './pages/Suppliers';
import ClientsPage from './pages/ClientsPage';
import ProductVariantsPage from './pages/ProductVariants';
import FabricStockPage from './pages/FabricStock';
import CustomOrdersPage from './pages/CustomOrders';
import ModelLibraryPage from './pages/ModelLibrary';

// Composant qui affiche la page courante
const AppContent = () => {
  const { currentPage } = useStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'products': return <ProductsPage />;
      case 'variants': return <ProductVariantsPage />;
      case 'fabric': return <FabricStockPage />;
      case 'custom-orders': return <CustomOrdersPage />;
      case 'models': return <ModelLibraryPage />;
      case 'sales': return <SalesPage />;
      case 'suppliers': return <SuppliersPage />;
      case 'clients': return <ClientsPage />;
      default: return <DashboardPage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
};

// App principale avec le Provider
function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;