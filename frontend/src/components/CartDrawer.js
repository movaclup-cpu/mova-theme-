import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { isOpen, items, toggleDrawer, updateQuantity, removeFromCart, getCartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={toggleDrawer}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border z-50 transform transition-transform duration-300 ease-in-out shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-[#5E6A5A]" />
              <h2 className="text-lg font-semibold">Sepetim ({items.length})</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleDrawer}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground mb-2">Sepetiniz boş</p>
                <p className="text-sm text-muted-foreground">Alışverişe başlamak için ürünlerimizi keşfedin</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.cartId} className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border/50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{item.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {item.color} • {item.size}
                      </p>
                      <p className="text-sm font-semibold text-[#5E6A5A]">
                        ₺{item.price.toLocaleString('tr-TR')}
                      </p>
                    </div>
                    <div className="flex flex-col items-center space-y-2">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromCart(item.cartId)}
                      >
                        Kaldır
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Toplam:</span>
                <span className="text-xl font-bold text-[#5E6A5A]">
                  ₺{getCartTotal().toLocaleString('tr-TR')}
                </span>
              </div>
              
              {getCartTotal() >= 800 && (
                <div className="text-xs text-center text-[#5E6A5A] bg-[#5E6A5A]/10 p-2 rounded">
                  🎉 Ücretsiz kargo kazandınız!
                </div>
              )}
              
              <Button 
                className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
                size="lg"
              >
                Sepeti Onayla (₺{getCartTotal().toLocaleString('tr-TR')})
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                ₺800+ alışverişlerde ücretsiz kargo
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;