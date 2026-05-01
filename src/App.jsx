import React from 'react';
import { StoreProvider } from './contexts/StoreContext';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import SalesPage from './pages/SalesPage';
import SuppliersPage from './pages/Suppliers';
import ClientsPage from './pages/ClientsPage';
import { useStore } from './contexts/StoreContext';

// Composant qui affiche la page courante
const AppContent = () => {
  const { currentPage } = useStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'products': return <ProductsPage />;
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