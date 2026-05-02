import React, { createContext, useState, useContext, useEffect } from 'react';

const StoreContext = createContext(null);

// ========== DONNÉES DÉMO EXISTANTES ==========
const demoProducts = [
  { id: 1, name: 'Boubou Homme - Wax', category: 'boubou', price: 25000, supplier: 'Tissus d\'Afrique SARL' },
  { id: 2, name: 'Kaftan Femme - Bazin', category: 'kaftan', price: 35000, supplier: 'Mode Bazin Sénégal' },
  { id: 3, name: 'Robe Cérémonie - Fancy', category: 'robe', price: 45000, supplier: 'Mode Bazin Sénégal' },
  { id: 4, name: 'Grand Boubou Mariage', category: 'boubou', price: 55000, supplier: 'Couture Prestige Dakar' },
  { id: 5, name: 'Complet Homme - Dentelle', category: 'complet', price: 65000, supplier: 'Couture Prestige Dakar' },
];

const demoSales = [
  { id: 1, productId: 1, productName: 'Boubou Homme - Wax', quantity: 2, total: 50000, client: 'Mamadou Diop', date: new Date('2026-04-28').toISOString(), paymentMethod: 'wave' },
  { id: 2, productId: 3, productName: 'Robe Cérémonie - Fancy', quantity: 1, total: 45000, client: 'Aïssatou Ndiaye', date: new Date('2026-04-29').toISOString(), paymentMethod: 'orange_money' },
];

const demoSuppliers = [
  { id: 1, name: 'Tissus d\'Afrique SARL', contact: 'Ousmane Sow', email: 'contact@tissusdafrique.sn', phone: '77 123 45 67', address: 'Rue 10, Sandaga, Dakar' },
  { id: 2, name: 'Mode Bazin Sénégal', contact: 'Awa Diop', email: 'awadiop@modebazin.sn', phone: '78 234 56 78', address: 'Marché HLM, Dakar' },
];

const demoClients = [
  { id: 1, name: 'Mamadou Diop', email: 'mamadou.diop@gmail.com', phone: '77 111 22 33', totalSpent: 50000, address: 'Dakar, Mermoz' },
  { id: 2, name: 'Aïssatou Ndiaye', email: 'aissatou.ndiaye@yahoo.fr', phone: '78 222 33 44', totalSpent: 45000, address: 'Rufisque' },
];

// ========== NOUVELLES DONNÉES ==========
// Stock par taille et couleur
const demoProductVariants = [
  { id: 1, productId: 1, size: 'S', color: 'Bleu', quantity: 3, sku: 'BOU-S-BLEU' },
  { id: 2, productId: 1, size: 'M', color: 'Bleu', quantity: 5, sku: 'BOU-M-BLEU' },
  { id: 3, productId: 1, size: 'L', color: 'Bleu', quantity: 2, sku: 'BOU-L-BLEU' },
  { id: 4, productId: 1, size: 'M', color: 'Noir', quantity: 4, sku: 'BOU-M-NOIR' },
  { id: 5, productId: 2, size: 'S', color: 'Or', quantity: 2, sku: 'KAF-S-OR' },
  { id: 6, productId: 2, size: 'M', color: 'Or', quantity: 3, sku: 'KAF-M-OR' },
  { id: 7, productId: 3, size: 'L', color: 'Rouge', quantity: 1, sku: 'ROB-L-ROUGE' },
];

// Stock de tissus
const demoFabricStock = [
  { id: 1, name: 'Wax Vlisco', type: 'wax', supplier: 'Vlisco Sénégal', meters: 45.5, pricePerMeter: 3500, reorderLevel: 10 },
  { id: 2, name: 'Bazin Riche', type: 'bazin', supplier: 'Mode Bazin Sénégal', meters: 28.0, pricePerMeter: 5500, reorderLevel: 8 },
  { id: 3, name: 'Dentelle Fine', type: 'dentelle', supplier: 'Tissus d\'Afrique SARL', meters: 12.0, pricePerMeter: 8500, reorderLevel: 5 },
  { id: 4, name: 'Pagne Uni', type: 'pagne', supplier: 'Tissus d\'Afrique SARL', meters: 60.0, pricePerMeter: 2000, reorderLevel: 15 },
];

// Modèles types
const demoModels = [
  { id: 1, name: 'Boubou Classique', category: 'boubou', basePrice: 25000, fabricRequired: 4.5, laborHours: 6, description: 'Boubou traditionnel avec broderies' },
  { id: 2, name: 'Kaftan Moderne', category: 'kaftan', basePrice: 35000, fabricRequired: 3.5, laborHours: 8, description: 'Kaftan coupe moderne' },
  { id: 3, name: 'Robe Princesse', category: 'robe', basePrice: 45000, fabricRequired: 4.0, laborHours: 10, description: 'Robe de cérémonie' },
  { id: 4, name: 'Complet 3 pièces', category: 'complet', basePrice: 65000, fabricRequired: 6.0, laborHours: 12, description: 'Complet boubou + pantalon + chemise' },
];

// Commandes sur mesure
const demoCustomOrders = [
  { 
    id: 1, modelId: 1, modelName: 'Boubou Classique', clientName: 'Mamadou Diop', clientPhone: '77 123 45 67',
    measurements: { chest: 100, waist: 90, hips: 95, sleeve: 60, length: 120 },
    fabricChosen: 'Wax Vlisco Bleu', deposit: 15000, totalPrice: 45000,
    status: 'en_coupe', orderDate: '2026-04-20', deliveryDate: '2026-05-05'
  },
  { 
    id: 2, modelId: 2, modelName: 'Kaftan Moderne', clientName: 'Aïssatou Ndiaye', clientPhone: '78 234 56 78',
    measurements: { chest: 88, waist: 72, hips: 96, sleeve: 55, length: 110 },
    fabricChosen: 'Bazin Riche Or', deposit: 20000, totalPrice: 55000,
    status: 'en_couture', orderDate: '2026-04-25', deliveryDate: '2026-05-10'
  },
];

// Fiches de production
const demoProductionSheets = [
  {
    id: 1, orderId: 1, productName: 'Boubou Classique', clientName: 'Mamadou Diop',
    fabricNeeded: [{ fabricId: 1, name: 'Wax Vlisco', meters: 4.5, color: 'Bleu' }],
    accessories: ['Boutons dorés x5', 'Fil assorti'],
    instructions: 'Coupe standard, poches latérales',
    status: 'en_coupe', assignedTo: 'Cheikh Fall', createdAt: '2026-04-21'
  }
];

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

export const StoreProvider = ({ children }) => {
  // États existants
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [clients, setClients] = useState([]);
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  // Nouveaux états
  const [productVariants, setProductVariants] = useState([]);
  const [fabricStock, setFabricStock] = useState([]);
  const [models, setModels] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [productionSheets, setProductionSheets] = useState([]);

  useEffect(() => {
    // Chargement données existantes
    const storedProducts = localStorage.getItem('mode_products');
    const storedSales = localStorage.getItem('mode_sales');
    const storedSuppliers = localStorage.getItem('mode_suppliers');
    const storedClients = localStorage.getItem('mode_clients');
    
    setProducts(storedProducts ? JSON.parse(storedProducts) : demoProducts);
    setSales(storedSales ? JSON.parse(storedSales) : demoSales);
    setSuppliers(storedSuppliers ? JSON.parse(storedSuppliers) : demoSuppliers);
    setClients(storedClients ? JSON.parse(storedClients) : demoClients);
    
    // Chargement nouvelles données
    const storedVariants = localStorage.getItem('mode_variants');
    const storedFabric = localStorage.getItem('mode_fabric');
    const storedModels = localStorage.getItem('mode_models');
    const storedOrders = localStorage.getItem('mode_custom_orders');
    const storedSheets = localStorage.getItem('mode_production_sheets');
    
    setProductVariants(storedVariants ? JSON.parse(storedVariants) : demoProductVariants);
    setFabricStock(storedFabric ? JSON.parse(storedFabric) : demoFabricStock);
    setModels(storedModels ? JSON.parse(storedModels) : demoModels);
    setCustomOrders(storedOrders ? JSON.parse(storedOrders) : demoCustomOrders);
    setProductionSheets(storedSheets ? JSON.parse(storedSheets) : demoProductionSheets);
  }, []);

  // Sauvegardes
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
  useEffect(() => {
    localStorage.setItem('mode_variants', JSON.stringify(productVariants));
  }, [productVariants]);
  useEffect(() => {
    localStorage.setItem('mode_fabric', JSON.stringify(fabricStock));
  }, [fabricStock]);
  useEffect(() => {
    localStorage.setItem('mode_models', JSON.stringify(models));
  }, [models]);
  useEffect(() => {
    localStorage.setItem('mode_custom_orders', JSON.stringify(customOrders));
  }, [customOrders]);
  useEffect(() => {
    localStorage.setItem('mode_production_sheets', JSON.stringify(productionSheets));
  }, [productionSheets]);

  // ========== GESTION PRODUITS EXISTANTS ==========
  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...updatedProduct, id } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // ========== GESTION VENTES ==========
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
      return true;
    }
    return false;
  };

  const deleteSale = (id) => {
    setSales(sales.filter(s => s.id !== id));
  };

  // ========== GESTION FOURNISSEURS ==========
  const addSupplier = (supplier) => {
    setSuppliers([...suppliers, { ...supplier, id: Date.now() }]);
  };

  const updateSupplier = (id, updatedSupplier) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...updatedSupplier, id } : s));
  };

  const deleteSupplier = (id) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
  };

  // ========== GESTION CLIENTS ==========
  const addClient = (client) => {
    setClients([...clients, { ...client, id: Date.now(), totalSpent: 0 }]);
  };

  const updateClient = (id, updatedClient) => {
    setClients(clients.map(c => c.id === id ? { ...updatedClient, id } : c));
  };

  const deleteClient = (id) => {
    setClients(clients.filter(c => c.id !== id));
  };

  // ========== GESTION VARIANTS (tailles/couleurs) ==========
  const addVariant = (variant) => {
    setProductVariants([...productVariants, { ...variant, id: Date.now() }]);
  };

  const updateVariant = (id, updatedVariant) => {
    setProductVariants(productVariants.map(v => v.id === id ? { ...updatedVariant, id } : v));
  };

  const deleteVariant = (id) => {
    setProductVariants(productVariants.filter(v => v.id !== id));
  };

  // ========== GESTION STOCK TISSUS ==========
  const addFabric = (fabric) => {
    setFabricStock([...fabricStock, { ...fabric, id: Date.now() }]);
  };

  const updateFabric = (id, updatedFabric) => {
    setFabricStock(fabricStock.map(f => f.id === id ? { ...updatedFabric, id } : f));
  };

  const deleteFabric = (id) => {
    setFabricStock(fabricStock.filter(f => f.id !== id));
  };

  const consumeFabric = (fabricId, meters) => {
    setFabricStock(fabricStock.map(f => 
      f.id === fabricId ? { ...f, meters: f.meters - meters } : f
    ));
  };

  // ========== GESTION MODÈLES ==========
  const addModel = (model) => {
    setModels([...models, { ...model, id: Date.now() }]);
  };

  const updateModel = (id, updatedModel) => {
    setModels(models.map(m => m.id === id ? { ...updatedModel, id } : m));
  };

  const deleteModel = (id) => {
    setModels(models.filter(m => m.id !== id));
  };

  // ========== COMMANDES SUR MESURE ==========
  const addCustomOrder = (order) => {
    const newOrder = { ...order, id: Date.now(), orderDate: new Date().toISOString().split('T')[0] };
    setCustomOrders([newOrder, ...customOrders]);
    return newOrder;
  };

  const updateCustomOrder = (id, updatedOrder) => {
    setCustomOrders(customOrders.map(o => o.id === id ? { ...updatedOrder, id } : o));
  };

  const deleteCustomOrder = (id) => {
    setCustomOrders(customOrders.filter(o => o.id !== id));
  };

  // ========== FICHES DE PRODUCTION ==========
  const addProductionSheet = (sheet) => {
    setProductionSheets([...productionSheets, { ...sheet, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] }]);
  };

  const updateProductionSheet = (id, updatedSheet) => {
    setProductionSheets(productionSheets.map(s => s.id === id ? { ...updatedSheet, id } : s));
  };

  const value = {
    // Existants
    products, sales, suppliers, clients, currentPage, setCurrentPage,
    addProduct, updateProduct, deleteProduct, addSale, deleteSale,
    addSupplier, updateSupplier, deleteSupplier, addClient, updateClient, deleteClient,
    // Nouveaux
    productVariants, addVariant, updateVariant, deleteVariant,
    fabricStock, addFabric, updateFabric, deleteFabric, consumeFabric,
    models, addModel, updateModel, deleteModel,
    customOrders, addCustomOrder, updateCustomOrder, deleteCustomOrder,
    productionSheets, addProductionSheet, updateProductionSheet
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};