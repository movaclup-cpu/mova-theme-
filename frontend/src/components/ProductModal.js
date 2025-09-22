import React, { useState } from 'react';
import { X, Plus, Minus, Heart, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const ProductModal = ({ product, isOpen, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Lütfen bir beden seçin');
      return;
    }
    if (!selectedColor) {
      toast.error('Lütfen bir renk seçin');
      return;
    }

    addToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href
      });
    } catch (error) {
      toast.success('Ürün linki kopyalandı!');
    }
  };

  const getColorStyle = (color) => {
    const colorMap = {
      'Siyah': '#0F0F0F',
      'Beyaz': '#FFFFFF', 
      'Bej': '#F5F5DC',
      'Zeytin': '#5E6A5A'
    };
    return { backgroundColor: colorMap[color] || '#E5E5E5' };
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-4 md:inset-8 lg:inset-16 bg-background rounded-lg z-50 overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row h-full">
          {/* Image Gallery */}
          <div className="md:w-1/2 relative bg-card">
            <div className="h-full flex flex-col">
              {/* Main Image */}
              <div className="flex-1 relative overflow-hidden">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Image Navigation */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                    <div className="flex space-x-2 bg-black/50 backdrop-blur-sm rounded-full p-2">
                      {product.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Thumbnail Navigation */}
              {product.images.length > 1 && (
                <div className="flex space-x-2 p-4 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-none w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                        index === currentImageIndex ? 'border-[#5E6A5A]' : 'border-transparent'
                      }`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="md:w-1/2 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <Badge variant="secondary">{product.category}</Badge>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button variant="ghost" size="icon" onClick={handleShare}>
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Title & Price */}
              <div>
                <h1 className="text-2xl font-light tracking-tight mb-2">{product.name}</h1>
                <div className="flex items-center space-x-4">
                  <p className="text-3xl font-bold text-[#5E6A5A]">
                    ₺{product.price.toLocaleString('tr-TR')}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* Material */}
              <div>
                <h3 className="font-medium mb-2">Malzeme</h3>
                <p className="text-sm text-muted-foreground">{product.material}</p>
              </div>

              {/* Color Selection */}
              <div>
                <h3 className="font-medium mb-3">Renk: {selectedColor}</h3>
                <div className="flex space-x-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                        selectedColor === color ? 'border-[#5E6A5A] scale-110' : 'border-border'
                      }`}
                      style={getColorStyle(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="font-medium mb-3">Beden: {selectedSize}</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSize(size)}
                      className={selectedSize === size ? "bg-[#5E6A5A] hover:bg-[#5E6A5A]/90" : ""}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-medium mb-3">Adet</h3>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-border p-6 space-y-4">
              <Button 
                onClick={handleAddToCart}
                className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
                size="lg"
              >
                Sepete Ekle - ₺{(product.price * quantity).toLocaleString('tr-TR')}
              </Button>
              
              <div className="text-xs text-center text-muted-foreground space-y-1">
                <p>₺800+ alışverişlerde ücretsiz kargo</p>
                <p>30 gün içinde ücretsiz iade</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;