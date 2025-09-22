// MOVA MEN Mock Data
export const products = [
  {
    id: "tee-classic-black",
    name: "Classic Tee — Siyah",
    price: 449,
    category: "Basic Tees",
    colors: ["Siyah"],
    sizes: ["S","M","L","XL"],
    material: "%100 Pamuk, 200 GSM",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600", "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600"],
    description: "Yumuşak dokulu, günlük kullanıma uygun premium basic tişört.",
    featured: true
  },
  {
    id: "tee-stone",
    name: "Classic Tee — Taş",
    price: 449,
    category: "Basic Tees", 
    colors: ["Bej"],
    sizes: ["S","M","L","XL"],
    material: "%100 Pamuk, 200 GSM",
    images: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600", "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600"],
    description: "Nötr tonlarda minimal stil; nefes alan kumaş.",
    featured: true
  },
  {
    id: "overshirt-olive",
    name: "Textured Overshirt — Zeytin",
    price: 1199,
    category: "Overshirts",
    colors: ["Zeytin"],
    sizes: ["S","M","L","XL"],
    material: "Pamuk-Keten Karışımı",
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", "https://images.unsplash.com/photo-1622445275576-721325763afe?w=600"],
    description: "Katmanlı görünümler için hafif, dokulu overshirt.",
    featured: true
  },
  {
    id: "pants-tailored-black",
    name: "Tailored Pants — Siyah", 
    price: 999,
    category: "Pants",
    colors: ["Siyah"],
    sizes: ["S","M","L","XL"],
    material: "Pamuk-Elastan",
    images: ["https://images.unsplash.com/photo-1624378515195-6bbdb73dff1a?w=600", "https://images.unsplash.com/photo-1506629905077-8effbec9c7b8?w=600"],
    description: "Dar kalıp, esnek konfor; ofisten sokağa.",
    featured: true
  }
];

export const collections = [
  {
    id: "basic-tees",
    name: "Basic Tees",
    description: "Günlük konforun vazgeçilmezi",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: "overshirts", 
    name: "Overshirts",
    description: "Katmanlı stilin anahtarı",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600"
  },
  {
    id: "tailored-pants",
    name: "Tailored Pants", 
    description: "Şık ve rahat kesim",
    image: "https://images.unsplash.com/photo-1624378515195-6bbdb73dff1a?w=600"
  }
];

export const lookbookImages = [
  {
    id: "look-1",
    title: "Monokrom Günlük",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    products: ["tee-classic-black", "pants-tailored-black"]
  },
  {
    id: "look-2", 
    title: "Şehirde Zeytin Tonları",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
    products: ["overshirt-olive", "tee-stone"]
  },
  {
    id: "look-3",
    title: "Minimal Elegans",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600", 
    products: ["tee-stone", "pants-tailored-black"]
  }
];

export const categories = ["Basic Tees", "Overshirts", "Pants"];
export const colors = [
  { name: "Siyah", value: "#0F0F0F" },
  { name: "Beyaz", value: "#FFFFFF" },
  { name: "Bej", value: "#F5F5DC" },
  { name: "Zeytin", value: "#5E6A5A" }
];
export const sizes = ["S", "M", "L", "XL"];
export const priceRanges = [
  { label: "₺0 - ₺500", min: 0, max: 500 },
  { label: "₺500 - ₺1000", min: 500, max: 1000 },
  { label: "₺1000+", min: 1000, max: 9999 }
];