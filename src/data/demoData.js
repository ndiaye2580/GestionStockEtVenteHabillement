export const demoProducts = [
  { id: 1, name: 'Robe bohème', category: 'robe', size: 'M', price: 89.99, quantity: 12, supplier: 'Mode Élégance', description: 'Robe légère en coton' },
  { id: 2, name: 'Chemise en lin', category: 'chemise', size: 'L', price: 59.99, quantity: 8, supplier: 'Textile Chic', description: 'Chemise naturelle' },
  { id: 3, name: 'Pantalon tailleur', category: 'pantalon', size: '38', price: 79.99, quantity: 5, supplier: 'Couture Paris', description: 'Pantalon classique' },
  { id: 4, name: 'Veste en jean', category: 'veste', size: 'M', price: 99.99, quantity: 3, supplier: 'Denim Style', description: 'Veste revisitable' }
];

export const demoSales = [
  { id: 1, productId: 1, productName: 'Robe bohème', quantity: 2, total: 179.98, client: 'Marie Lambert', date: '2026-04-28T10:00:00', paymentMethod: 'card' },
  { id: 2, productId: 2, productName: 'Chemise en lin', quantity: 1, total: 59.99, client: 'Sophie Dupont', date: '2026-04-29T14:30:00', paymentMethod: 'cash' }
];

export const demoSuppliers = [
  { id: 1, name: 'Mode Élégance', contact: 'Jean Martin', email: 'contact@modelegance.fr', phone: '01 23 45 67 89', address: 'Paris, France' },
  { id: 2, name: 'Textile Chic', contact: 'Sophie Bernard', email: 'sophie@textilechic.fr', phone: '01 98 76 54 32', address: 'Lyon, France' }
];

export const demoClients = [
  { id: 1, name: 'Marie Lambert', email: 'marie@email.com', phone: '06 12 34 56 78', totalSpent: 179.98, lastPurchase: '2026-04-28' },
  { id: 2, name: 'Sophie Dupont', email: 'sophie@email.com', phone: '06 87 65 43 21', totalSpent: 59.99, lastPurchase: '2026-04-29' }
];