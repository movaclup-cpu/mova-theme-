import React, { useState } from 'react';
import { Heart, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import ProductModal from './ProductModal';

const ProductCard = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleMouseEnter = () => {
    if (product.images.length > 1) {
      setCurrentImageIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setCurrentImageIndex(0);
  };

  return (
    <>
      <div className="group relative bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border/50">
        {/* Image Container */}
        <div 
          className="relative aspect-[3/4] overflow-hidden cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsModalOpen(true)}
        >
          <img
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
          
          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
            <Button
              variant="secondary"
              size="icon"
              className="bg-white/90 hover:bg-white text-foreground shadow-lg"
              onClick={(e) => {
                e.stopPropagation();
                setIsWishlisted(!isWishlisted);
              }}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="bg-white/90 hover:bg-white text-foreground shadow-lg"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          {/* Quick View Button */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <Button 
              className="w-full bg-white/90 hover:bg-white text-foreground backdrop-blur-sm"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
            >
              Hızlı Gör
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-3">
          <div className="space-y-1">
            <h3 className="font-medium text-foreground leading-tight hover:text-[#5E6A5A] transition-colors cursor-pointer">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-[#5E6A5A]">
              ₺{product.price.toLocaleString('tr-TR')}
            </p>
            
            {/* Color Dots */}
            <div className="flex space-x-1">
              {product.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ 
                    backgroundColor: color === 'Siyah' ? '#0F0F0F' : 
                                   color === 'Beyaz' ? '#FFFFFF' : 
                                   color === 'Bej' ? '#F5F5DC' : 
                                   color === 'Zeytin' ? '#5E6A5A' : '#E5E5E5' 
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>
          
          {/* Sizes */}
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((size) => (
              <Badge key={size} variant="outline" className="text-xs px-2 py-1">
                {size}
              </Badge>
            ))}
          </div>
          
          {/* Material */}
          <p className="text-xs text-muted-foreground">{product.material}</p>
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ProductCard;