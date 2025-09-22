import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Recycle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { products, collections, lookbookImages } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.filter(product => product.featured).slice(0, 4);
  const previewLooks = lookbookImages.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-card overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200')] bg-cover bg-center opacity-5"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6 leading-tight">
            Yeni Sezon
            <span className="block font-normal text-[#5E6A5A]">Minimal Erkek Stil</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Günlük şıklık, üstün konfor. Zamansız parçalarla stilinizi keşfedin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white px-8 py-6 text-lg"
            >
              <Link to="/shop">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-[#5E6A5A] text-[#5E6A5A] hover:bg-[#5E6A5A]/10 px-8 py-6 text-lg"
            >
              <Link to="/lookbook">Lookbook</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Koleksiyonlar
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Her parça özenle seçilmiş, minimal tasarım anlayışıyla üretilmiş
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <Card key={collection.id} className="group cursor-pointer overflow-hidden border-0 shadow-lg bg-background/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-light mb-2">{collection.name}</h3>
                    <p className="text-sm opacity-90 mb-4">{collection.description}</p>
                    <Button variant="secondary" size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
                      Keşfet
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              En Çok Satan Ürünler
            </h2>
            <p className="text-muted-foreground text-lg">
              Müşterilerimizin favorileri
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="border-[#5E6A5A] text-[#5E6A5A] hover:bg-[#5E6A5A]/10">
              <Link to="/shop">
                Tüm Ürünleri Gör
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Shipping Banner */}
      <section className="py-16 bg-[#5E6A5A] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Truck className="h-8 w-8 mr-3" />
              <h3 className="text-2xl font-light">₺800+ Alışverişe Ücretsiz Kargo</h3>
            </div>
            <p className="text-lg opacity-90">
              Tüm Türkiye'ye hızlı ve güvenli teslimat
            </p>
          </div>
        </div>
      </section>

      {/* Lookbook Preview */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Stil İlhamı
            </h2>
            <p className="text-muted-foreground text-lg">
              Günlük kombinleriniz için öneriler
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewLooks.map((look) => (
              <Card key={look.id} className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-light mb-2">{look.title}</h3>
                    <Button variant="secondary" size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
                      Bu Görünümü Satın Al
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white">
              <Link to="/lookbook">
                Tümünü Gör
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#5E6A5A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-[#5E6A5A]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Kalite</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yüksek kaliteli malzemeler ve titiz işçilik
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#5E6A5A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="h-8 w-8 text-[#5E6A5A]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Hızlı Teslimat</h3>
              <p className="text-muted-foreground leading-relaxed">
                1-3 iş günü içinde kapınızda
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#5E6A5A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="h-8 w-8 text-[#5E6A5A]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Sürdürülebilir</h3>
              <p className="text-muted-foreground leading-relaxed">
                Çevre dostu üretim ve malzemeler
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
            %10 İlk Alışveriş İndirimi
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            E-posta adresinizi paylaşın, yeni koleksiyonlardan ilk siz haberdar olun
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#5E6A5A]/50 focus:border-[#5E6A5A]"
              />
              <Button className="bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white px-6">
                Abone Ol
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;