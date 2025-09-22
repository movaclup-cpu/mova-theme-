import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('%10 indirim kodunuz e-posta adresinize gönderildi!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">MOVA MEN</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Az, öz, kaliteli. Modern erkeğin minimal stili için tasarlanmış, 
              sürdürülebilir ve zamansız parçalar.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="hover:text-[#5E6A5A]">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-[#5E6A5A]">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-[#5E6A5A]">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Hızlı Linkler</h4>
            <div className="space-y-2">
              <Link to="/shop" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Tüm Ürünler
              </Link>
              <Link to="/lookbook" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Lookbook
              </Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Hakkımızda
              </Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                İletişim
              </Link>
            </div>
          </div>

          {/* Customer Care */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Müşteri Hizmetleri</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Kargo & İade
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Beden Rehberi
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                KVKK & Gizlilik
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Sıkça Sorulan Sorular
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Bülten</h4>
            <p className="text-sm text-muted-foreground">
              İlk alışverişinizde %10 indirim kazanın. Yeni koleksiyonlardan haberdar olun.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="E-posta adresiniz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background"
                required
              />
              <Button 
                type="submit" 
                className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
              >
                <Mail className="h-4 w-4 mr-2" />
                Abone Ol
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 MOVA MEN. Tüm hakları saklıdır.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Kullanım Koşulları
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Gizlilik Politikası
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-[#5E6A5A] transition-colors">
                Çerez Politikası
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;