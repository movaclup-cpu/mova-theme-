import React, { useState } from 'react';
import { ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { lookbookImages, products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const Lookbook = () => {
  const [selectedLook, setSelectedLook] = useState(null);
  const { addToCart } = useCart();

  const getLookProducts = (look) => {
    return look.products.map(productId => 
      products.find(p => p.id === productId)
    ).filter(Boolean);
  };

  const handleBuyLook = (look) => {
    const lookProducts = getLookProducts(look);
    let itemsAdded = 0;
    
    lookProducts.forEach(product => {
      // Add with default selections
      const defaultSize = product.sizes[0];
      const defaultColor = product.colors[0];
      addToCart(product, defaultSize, defaultColor, 1);
      itemsAdded++;
    });
    
    toast.success(`${itemsAdded} ürün sepete eklendi!`);
  };

  const calculateLookTotal = (look) => {
    const lookProducts = getLookProducts(look);
    return lookProducts.reduce((total, product) => total + product.price, 0);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
              Lookbook
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Günlük stilinizden özel anlara kadar, her duruma uygun kombinleri keşfedin. 
              Beğendiğiniz kombinleri tek tıkla sepete ekleyin.
            </p>
          </div>
        </div>
      </div>

      {/* Lookbook Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lookbookImages.map((look) => {
            const lookProducts = getLookProducts(look);
            const totalPrice = calculateLookTotal(look);
            
            return (
              <Card key={look.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <div className="w-full space-y-3">
                      <h3 className="text-xl font-light text-white mb-2">{look.title}</h3>
                      
                      {/* Products in Look */}
                      <div className="space-y-1">
                        {lookProducts.map((product, index) => (
                          <p key={product.id} className="text-sm text-white/90">
                            {product.name}
                          </p>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-white">
                          ₺{totalPrice.toLocaleString('tr-TR')}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => handleBuyLook(look)}
                          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30"
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Bu Görünümü Satın Al
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Quick View Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
                    onClick={() => setSelectedLook(look)}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Card Content */}
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">{look.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-[#5E6A5A]">
                        ₺{totalPrice.toLocaleString('tr-TR')}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {lookProducts.length} Parça
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Button
                      onClick={() => handleBuyLook(look)}
                      className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Sepete Ekle
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedLook(look)}
                      className="w-full"
                    >
                      Detayları Gör
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-[#5E6A5A] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
            Kendi Stilinizi Yaratın
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Tekil parçalarımızı keşfedin ve kendi unique kombinlerinizi oluşturun
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-[#5E6A5A] hover:bg-white/90">
            <a href="/shop">
              Mağazayı Keşfet
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>

      {/* Look Detail Modal */}
      {selectedLook && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 backdrop-blur-sm"
            onClick={() => setSelectedLook(null)}
          />
          
          <div className="fixed inset-4 md:inset-8 bg-background rounded-lg z-50 overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row h-full">
              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={selectedLook.image}
                  alt={selectedLook.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Details */}
              <div className="md:w-1/2 p-8 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-light">{selectedLook.title}</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedLook(null)}
                  >
                    ×
                  </Button>
                </div>
                
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Bu kombinlerde bulunan ürünler:</h3>
                    <div className="space-y-4">
                      {getLookProducts(selectedLook).map((product) => (
                        <div key={product.id} className="flex items-center space-x-4 p-3 bg-card rounded-lg border">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{product.name}</h4>
                            <p className="text-xs text-muted-foreground">{product.category}</p>
                            <p className="text-sm font-semibold text-[#5E6A5A]">
                              ₺{product.price.toLocaleString('tr-TR')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-6 space-y-4">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold">Toplam:</span>
                    <span className="font-bold text-[#5E6A5A]">
                      ₺{calculateLookTotal(selectedLook).toLocaleString('tr-TR')}
                    </span>
                  </div>
                  
                  <Button
                    onClick={() => {
                      handleBuyLook(selectedLook);
                      setSelectedLook(null);
                    }}
                    className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
                    size="lg"
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Tüm Kombinleri Sepete Ekle
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Lookbook;