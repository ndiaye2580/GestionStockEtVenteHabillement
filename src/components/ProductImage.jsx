import React, { useState } from 'react';
import { Shirt, Scissors, Package, ImageOff } from 'lucide-react';

const ProductImage = ({ src, alt, category = 'product', size = 'md' }) => {
  const [error, setError] = useState(false);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  // Couleurs par catégorie
  const categoryColors = {
    boubou: 'bg-amber-100 text-amber-700',
    kaftan: 'bg-emerald-100 text-emerald-700',
    robe: 'bg-rose-100 text-rose-700',
    complet: 'bg-blue-100 text-blue-700',
    tissu: 'bg-purple-100 text-purple-700',
    wax: 'bg-orange-100 text-orange-700',
    bazin: 'bg-indigo-100 text-indigo-700',
    default: 'bg-gray-100 text-gray-500'
  };

  const getIcon = () => {
    if (category === 'tissu' || category === 'wax' || category === 'bazin') {
      return <Scissors size={size === 'sm' ? 20 : 32} />;
    }
    return <Shirt size={size === 'sm' ? 20 : 32} />;
  };

  if (error || !src) {
    const colorClass = categoryColors[category] || categoryColors.default;
    return (
      <div className={`${sizeClasses[size]} ${colorClass} rounded-lg flex flex-col items-center justify-center shadow-sm`}>
        {getIcon()}
        <span className="text-xs mt-1 capitalize">{category}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'Produit'}
      className={`${sizeClasses[size]} object-cover rounded-lg shadow-sm`}
      onError={() => setError(true)}
    />
  );
};

export default ProductImage;