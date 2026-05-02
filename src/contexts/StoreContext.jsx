import React, { createContext, useState, useContext, useEffect } from 'react';

const StoreContext = createContext(null);

// ========== DONNÉES DÉMO ==========
const demoProducts = [
  { 
    id: 1, 
    name: 'Boubou Homme - Wax Bleu', 
    category: 'boubou', 
    price: 25000, 
    supplier: 'Tissus d\'Afrique SARL',
    // Stock par taille
    stock: {
      XS: 0, S: 5, M: 8, L: 3, XL: 2, XXL: 0,
      '38': 0, '40': 0, '42': 0, '44': 0
    },
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_300,h_300,c_fill,q_auto/fashion/man_1'
  },
  { 
    id: 2, 
    name: 'Kaftan Femme - Bazin Or', 
    category: 'kaftan', 
    price: 35000, 
    supplier: 'Mode Bazin Sénégal',
    stock: {
      XS: 2, S: 4, M: 6, L: 2, XL: 1, XXL: 0,
      '38': 0, '40': 0, '42': 0, '44': 0
    },
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_300,h_300,c_fill,q_auto/fashion/woman_1'
  },
  { 
    id: 3, 
    name: 'Robe Cérémonie - Fancy Rouge', 
    category: 'robe', 
    price: 45000, 
    supplier: 'Mode Bazin Sénégal',
    stock: {
      XS: 1, S: 3, M: 5, L: 2, XL: 0, XXL: 0,
      '38': 0, '40': 0, '42': 0, '44': 0
    },
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_300,h_300,c_fill,q_auto/fashion/dress_1'
  },
];

const demoSales = [
  { id: 1, productId: 1, productName: 'Boubou Homme - Wax Bleu', size: 'M', quantity: 2, total: 50000, client: 'Mamadou Diop', date: new Date('2026-04-28').toISOString(), paymentMethod: 'wave' },
  { id: 2, productId: 3, productName: 'Robe Cérémonie - Fancy Rouge', size: 'S', quantity: 1, total: 45000, client: 'Aïssatou Ndiaye', date: new Date('2026-04-29').toISOString(), paymentMethod: 'orange_money' },
];

const demoSuppliers = [
  { id: 1, name: 'Tissus d\'Afrique SARL', contact: 'Ousmane Sow', email: 'contact@tissusdafrique.sn', phone: '77 123 45 67', address: 'Rue 10, Sandaga, Dakar' },
  { id: 2, name: 'Mode Bazin Sénégal', contact: 'Awa Diop', email: 'awadiop@modebazin.sn', phone: '78 234 56 78', address: 'Marché HLM, Dakar' },
];

const demoClients = [
  { id: 1, name: 'Mamadou Diop', email: 'mamadou.diop@gmail.com', phone: '77 111 22 33', totalSpent: 50000, address: 'Dakar, Mermoz' },
  { id: 2, name: 'Aïssatou Ndiaye', email: 'aissatou.ndiaye@yahoo.fr', phone: '78 222 33 44', totalSpent: 45000, address: 'Rufisque' },
];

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

  useEffect(() => {
    if (products.length) localStorage.setItem('mode_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mode_sales', JSON.stringify(sales));
  }, [sales]);

  // Tailles disponibles
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'];

  // Ajouter un produit avec stock initial
  const addProduct = (product) => {
    // Initialiser le stock pour toutes les tailles
    const initialStock = {};
    availableSizes.forEach(size => {
      initialStock[size] = 0;
    });
    // Remplir avec les valeurs saisies
    if (product.stock) {
      Object.keys(product.stock).forEach(size => {
        if (initialStock[size] !== undefined) {
          initialStock[size] = parseInt(product.stock[size]) || 0;
        }
      });
    }
    
    setProducts([...products, { 
      ...product, 
      id: Date.now(),
      stock: initialStock,
      price: parseFloat(product.price)
    }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...updatedProduct, id, price: parseFloat(updatedProduct.price) } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Vente avec taille spécifique
  const addSale = (sale) => {
    const product = products.find(p => p.id === sale.productId);
    if (!product) return false;
    
    const currentStock = product.stock?.[sale.size] || 0;
    
    if (currentStock >= sale.quantity) {
      // Mettre à jour le stock de la taille spécifique
      const updatedStock = { ...product.stock };
      updatedStock[sale.size] = currentStock - sale.quantity;
      
      const updatedProducts = products.map(p =>
        p.id === product.id ? { ...p, stock: updatedStock } : p
      );
      setProducts(updatedProducts);
      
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

  // Gestion fournisseurs
  const addSupplier = (supplier) => {
    setSuppliers([...suppliers, { ...supplier, id: Date.now() }]);
  };

  const updateSupplier = (id, updatedSupplier) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...updatedSupplier, id } : s));
  };

  const deleteSupplier = (id) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
  };

  // Gestion clients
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
    addSupplier, updateSupplier, deleteSupplier, addClient, updateClient, deleteClient,
    availableSizes
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};