import React, { createContext, useState, useContext, useEffect } from 'react';

const StoreContext = createContext(null);

// ========== DONNÉES SÉNÉGALAISES ==========

// Produits (Boubou, Kaftan, Tissus wax, etc.)
const demoProducts = [
  { id: 1, name: 'Boubou Homme - Wax', category: 'boubou', size: 'L', price: 25000, quantity: 15, supplier: 'Tissus d\'Afrique SARL' },
  { id: 2, name: 'Kaftan Femme - Bazin', category: 'kaftan', size: 'M', price: 35000, quantity: 8, supplier: 'Mode Bazin Sénégal' },
  { id: 3, name: 'Grand Boubou Mariage', category: 'boubou', size: 'XL', price: 55000, quantity: 5, supplier: 'Couture Prestige Dakar' },
  { id: 4, name: 'Tissu Wax 6m', category: 'tissu', size: 'Unique', price: 12000, quantity: 30, supplier: 'Vlisco Sénégal' },
  { id: 5, name: 'Robe Cérémonie - Fancy', category: 'robe', size: 'M', price: 45000, quantity: 7, supplier: 'Mode Bazin Sénégal' },
  { id: 6, name: 'Complet Homme - Dentelle', category: 'complet', size: 'L', price: 65000, quantity: 4, supplier: 'Couture Prestige Dakar' },
  { id: 7, name: 'Foulard Wax', category: 'accessoire', size: 'Unique', price: 5000, quantity: 45, supplier: 'Tissus d\'Afrique SARL' },
  { id: 8, name: 'Chaussures Saoudiennes', category: 'chaussures', size: '40', price: 18000, quantity: 12, supplier: 'Chaussures Touba' },
  { id: 9, name: 'Boubou Enfant - Tabaski', category: 'enfant', size: 'S', price: 15000, quantity: 20, supplier: 'Couture Pour Tous' },
  { id: 10, name: 'Kaftan Homme - Soie', category: 'kaftan', size: 'XL', price: 48000, quantity: 6, supplier: 'Mode Bazin Sénégal' },
];

// Ventes
const demoSales = [
  { id: 1, productId: 1, productName: 'Boubou Homme - Wax', quantity: 2, total: 50000, client: 'Mamadou Diop', date: new Date('2026-04-28T10:00:00').toISOString(), paymentMethod: 'wave' },
  { id: 2, productId: 5, productName: 'Robe Cérémonie - Fancy', quantity: 1, total: 45000, client: 'Aïssatou Ndiaye', date: new Date('2026-04-28T14:30:00').toISOString(), paymentMethod: 'orange_money' },
  { id: 3, productId: 3, productName: 'Grand Boubou Mariage', quantity: 1, total: 55000, client: 'Cheikh Mbaye', date: new Date('2026-04-29T11:00:00').toISOString(), paymentMethod: 'cash' },
  { id: 4, productId: 4, productName: 'Tissu Wax 6m', quantity: 3, total: 36000, client: 'Fatou Sall', date: new Date('2026-04-29T16:20:00').toISOString(), paymentMethod: 'wave' },
  { id: 5, productId: 7, productName: 'Foulard Wax', quantity: 5, total: 25000, client: 'Mariama Ba', date: new Date('2026-04-30T09:45:00').toISOString(), paymentMethod: 'orange_money' },
];

// Fournisseurs sénégalais
const demoSuppliers = [
  { id: 1, name: 'Tissus d\'Afrique SARL', contact: 'Ousmane Sow', email: 'contact@tissusdafrique.sn', phone: '77 123 45 67', address: 'Rue 10, Sandaga, Dakar' },
  { id: 2, name: 'Mode Bazin Sénégal', contact: 'Awa Diop', email: 'awadiop@modebazin.sn', phone: '78 234 56 78', address: 'Marché HLM, Dakar' },
  { id: 3, name: 'Couture Prestige Dakar', contact: 'Moustapha Fall', email: 'mfall@coutureprestige.sn', phone: '76 345 67 89', address: 'Sacré Cœur 3, Dakar' },
  { id: 4, name: 'Vlisco Sénégal', contact: 'Jean Mendy', email: 'jmendy@vlisco.sn', phone: '70 456 78 90', address: 'Zone industrielle, Thiès' },
  { id: 5, name: 'Chaussures Touba', contact: 'Mame Diarra', email: 'mdiarra@chaussurestouba.sn', phone: '77 567 89 01', address: 'Touba, Diourbel' },
  { id: 6, name: 'Couture Pour Tous', contact: 'Abdoulaye Niang', email: 'aniang@couturepourtous.sn', phone: '78 678 90 12', address: 'Pikine, Dakar' },
];

// Clients sénégalais
const demoClients = [
  { id: 1, name: 'Mamadou Diop', email: 'mamadou.diop@gmail.com', phone: '77 111 22 33', totalSpent: 50000, address: 'Dakar, Mermoz' },
  { id: 2, name: 'Aïssatou Ndiaye', email: 'aissatou.ndiaye@yahoo.fr', phone: '78 222 33 44', totalSpent: 45000, address: 'Rufisque' },
  { id: 3, name: 'Cheikh Mbaye', email: 'cheikh.mbaye@outlook.com', phone: '76 333 44 55', totalSpent: 55000, address: 'Guédiawaye' },
  { id: 4, name: 'Fatou Sall', email: 'fatou.sall@gmail.com', phone: '77 444 55 66', totalSpent: 36000, address: 'Pikine' },
  { id: 5, name: 'Mariama Ba', email: 'mariama.ba@orange.sn', phone: '78 555 66 77', totalSpent: 25000, address: 'Thiès' },
  { id: 6, name: 'Oumar Gueye', email: 'oumar.gueye@live.fr', phone: '76 666 77 88', totalSpent: 0, address: 'Saint-Louis' },
  { id: 7, name: 'Ndeye Sy', email: 'ndeye.sy@gmail.com', phone: '77 777 88 99', totalSpent: 0, address: 'Touba' },
  { id: 8, name: 'Ibrahima Fall', email: 'ibrahima.fall@yahoo.com', phone: '78 888 99 00', totalSpent: 0, address: 'Kaolack' },
];

// Export pour le StoreProvider
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [clients, setClients] = useState([]);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    const storedProducts = localStorage.getItem('mode_products');
    const storedSales = localStorage.getItem('mode_sales');
    const storedSuppliers = localStorage.getItem('mode_suppliers');
    const storedClients = localStorage.getItem('mode_clients');
    
    setProducts(storedProducts ? JSON.parse(storedProducts) : demoProducts);
    setSales(storedSales ? JSON.parse(storedSales) : demoSales);
    setSuppliers(storedSuppliers ? JSON.parse(storedSuppliers) : demoSuppliers);
    setClients(storedClients ? JSON.parse(storedClients) : demoClients);
  }, []);

  // Sauvegarde automatique
  useEffect(() => {
    if (products.length) localStorage.setItem('mode_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mode_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('mode_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('mode_clients', JSON.stringify(clients));
  }, [clients]);

  // Produits
  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...updatedProduct, id } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Ventes
  const addSale = (sale) => {
    const product = products.find(p => p.id === sale.productId);
    if (product && product.quantity >= sale.quantity) {
      updateProduct(product.id, { ...product, quantity: product.quantity - sale.quantity });
      const newSale = {
        ...sale,
        id: Date.now(),
        date: new Date().toISOString(),
        total: product.price * sale.quantity,
        productName: product.name
      };
      setSales([newSale, ...sales]);
      
      // Mettre à jour le total dépensé du client
      if (sale.client) {
        setClients(clients.map(c => 
          c.name === sale.client 
            ? { ...c, totalSpent: (c.totalSpent || 0) + (product.price * sale.quantity) }
            : c
        ));
      }
      return true;
    }
    return false;
  };

  const deleteSale = (id) => {
    setSales(sales.filter(s => s.id !== id));
  };

  // Fournisseurs
  const addSupplier = (supplier) => {
    setSuppliers([...suppliers, { ...supplier, id: Date.now() }]);
  };

  const updateSupplier = (id, updatedSupplier) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...updatedSupplier, id } : s));
  };

  const deleteSupplier = (id) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
  };

  // Clients
  const addClient = (client) => {
    setClients([...clients, { ...client, id: Date.now(), totalSpent: 0 }]);
  };

  const updateClient = (id, updatedClient) => {
    setClients(clients.map(c => c.id === id ? { ...updatedClient, id } : c));
  };

  const deleteClient = (id) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const value = {
    products, sales, suppliers, clients, currentPage, setCurrentPage,
    addProduct, updateProduct, deleteProduct, addSale, deleteSale,
    addSupplier, updateSupplier, deleteSupplier, addClient, updateClient, deleteClient
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};