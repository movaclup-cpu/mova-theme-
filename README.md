# 🏪 MOVA MEN - Modern Erkek Giyim E-Ticaret Sitesi

![MOVA MEN](https://img.shields.io/badge/MOVA%20MEN-E--Commerce-5E6A5A?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi)
![MongoDB](https://img.shields.io/badge/MongoDB-4.5+-47A248?style=for-the-badge&logo=mongodb)

Modern erkek giyim markası için mobil-öncelikli, minimal tasarımlı e-ticaret platformu. Shopify entegrasyonu ile tam otomatik e-ticaret çözümü.

## 🌟 Özellikler

### 🎨 **Tasarım & UX**
- **Minimal & Modern**: Temiz, profesyonel tasarım
- **Mobil Öncelikli**: Responsive tasarım
- **Micro-animasyonlar**: Hover efektleri ve geçişler
- **Glass-morphism**: Modern UI efektleri
- **Türkçe Arayüz**: Tamamen Türkçe
- **₺ TRY Para Birimi**: Türk Lirası desteği

### 🛍️ **E-Ticaret Özellikleri**
- **Ürün Kataloğu**: Filtreleme ve sıralama
- **Sepet Sistemi**: Sağdan kayan sepet drawer'ı
- **Ürün Detayı**: Modal ile detaylı görüntüleme
- **Lookbook**: Stil kombinleri ve bundle satışı
- **Shopify Entegrasyonu**: Gerçek e-ticaret işlevselliği

### 📱 **Sayfalar**
- **Ana Sayfa**: Hero, koleksiyonlar, featured ürünler
- **Mağaza**: Ürün listesi, filtreler, arama
- **Lookbook**: Stil kombinleri
- **Hakkımızda**: Marka hikayesi
- **İletişim**: Form ve bilgiler

## 🚀 Hızlı Başlangıç

### Ön Gereksinimler
- Node.js 16+ 
- Python 3.8+
- MongoDB (local veya cloud)
- Shopify Store (opsiyonel)

### 1. Kurulum
```bash
# Frontend
cd frontend
yarn install
yarn start

# Backend
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```

### 2. Environment Değişkenleri

#### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

#### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=movamen
# Shopify Integration (opsiyonel)
SHOPIFY_STORE_URL=movaclup.myshopify.com
SHOPIFY_ACCESS_TOKEN=your-access-token
SHOPIFY_STOREFRONT_TOKEN=your-storefront-token
```

## 🛠️ Teknoloji Stack'i

### Frontend
- **React 19** - UI Framework
- **React Router Dom** - Routing
- **Tailwind CSS** - Styling
- **Shadcn/UI** - UI Components
- **Lucide React** - Icons
- **Axios** - HTTP Client

### Backend  
- **FastAPI** - API Framework
- **MongoDB** - Database
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation

### Shopify Integration
- **Shopify Storefront API** - Product data
- **Shopify Admin API** - Inventory management
- **Shopify Checkout** - Payment processing

## 📁 Proje Yapısı

```
mova-men/
├── frontend/
│   ├── src/
│   │   ├── components/          # UI bileşenleri
│   │   │   ├── ui/             # Shadcn components
│   │   │   ├── Navbar.js       # Navigation
│   │   │   ├── Footer.js       # Footer
│   │   │   ├── CartDrawer.js   # Sepet
│   │   │   └── ProductCard.js  # Ürün kartı
│   │   ├── pages/              # Sayfalar
│   │   │   ├── Home.js
│   │   │   ├── Shop.js
│   │   │   ├── Lookbook.js
│   │   │   ├── About.js
│   │   │   └── Contact.js
│   │   ├── context/            # State management
│   │   │   └── CartContext.js
│   │   ├── data/               # Mock data
│   │   │   └── mockData.js
│   │   └── App.js
├── backend/
│   ├── server.py              # FastAPI app
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables
└── README.md
```

## 🎯 Kullanım Kılavuzu

### Ürün Yönetimi
1. **Mock Data**: Geliştirme için `src/data/mockData.js`
2. **Shopify**: Canlı sistemde Shopify Admin'den yönetim

### Sepet İşlemleri
- Ürün kartlarından "Sepete Ekle"
- Sağ üst sepet ikonundan sepeti açma
- Adet artırma/azaltma
- Ürün çıkarma

### Stil Kombinleri (Lookbook)
- Hazır kombinleri görüntüleme
- "Bu görünümü satın al" ile bundle ekleme
- Detay modallarında ürün listesi

## 🔧 Özelleştirme

### Renk Teması
Ana renkler `tailwind.config.js` ve CSS değişkenlerinde:
```css
:root {
  --primary-olive: #5E6A5A;
  --background: #FFFFFF;
  --foreground: #0F0F0F;
}
```

### Ürün Verisi
Mock data: `src/data/mockData.js`
```javascript
export const products = [
  {
    id: "product-id",
    name: "Ürün Adı",
    price: 449,
    category: "Kategori",
    // ...
  }
];
```

## 🚀 Shopify Entegrasyonu

### 1. Shopify Store Kurulumu
- Store URL: `movaclup.myshopify.com`
- Admin → Apps → "Develop apps" → "Create an app"

### 2. API Ayarları
```javascript
// Gerekli scope'lar:
Admin API: read_products, write_products, read_orders, write_orders
Storefront API: unauthenticated_read_products, unauthenticated_write_checkouts
```

### 3. .env Yapılandırması
```env
SHOPIFY_STORE_URL=movaclup.myshopify.com
SHOPIFY_ACCESS_TOKEN=shpat_xxxxx
SHOPIFY_STOREFRONT_TOKEN=xxxxx
```

## 📝 License

MIT License - detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 📞 İletişim

- **Store**: https://movaclup.myshopify.com
- **Instagram**: [@movamen](https://instagram.com/movamen)

---

⭐ **MOVA MEN** - *Az, Öz, Kaliteli.*
