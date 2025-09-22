import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Clock, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Lütfen zorunlu alanları doldurun');
      return;
    }

    // Simulate form submission
    toast.success('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "E-posta",
      info: "hello@movamen.com",
      description: "Genel sorularınız için"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Telefon",
      info: "+90 212 XXX XX XX",
      description: "Pazartesi - Cuma, 09:00 - 18:00"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Adres",
      info: "Beşiktaş, İstanbul",
      description: "Ana ofisimiz"
    },
    {
      icon: <Instagram className="h-6 w-6" />,
      title: "Instagram",
      info: "@movamen",
      description: "Günlük güncellemeler"
    }
  ];

  const faqItems = [
    {
      question: "Kargo ne kadar sürer?",
      answer: "Siparişleriniz 1-3 iş günü içinde kargo ile gönderilir. ₺800 ve üzeri alışverişlerde kargo ücretsizdir."
    },
    {
      question: "İade politikanız nedir?",
      answer: "Ürünlerimizi 30 gün içinde, orijinal durumunda ve etiketleriyle birlikte iade edebilirsiniz."
    },
    {
      question: "Beden rehberi var mı?",
      answer: "Evet, her ürün sayfasında detaylı beden rehberi bulunmaktadır. Ayrıca müşteri hizmetlerimizden beden konusunda yardım alabilirsiniz."
    },
    {
      question: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
      answer: "Kredi kartı, banka kartı ve kapıda ödeme seçeneklerini kabul ediyoruz. Tüm ödemeler SSL ile güvence altındadır."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-background to-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-8 leading-tight">
              İletişime
              <span className="block text-[#5E6A5A]">Geçin</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Sorularınız, önerileriniz veya geri bildirimleriniz için 
              bizimle iletişime geçmekten çekinmeyin
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-light tracking-tight mb-6">
                  İletişim Bilgileri
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Size en hızlı şekilde dönüş yapabilmek için aşağıdaki kanalları kullanabilirsiniz. 
                  Müşteri memnuniyeti bizim önceliğimiz.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-[#5E6A5A]/10 rounded-full flex items-center justify-center text-[#5E6A5A] flex-shrink-0">
                          {item.icon}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="font-medium text-[#5E6A5A]">{item.info}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Working Hours */}
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-[#5E6A5A]" />
                    Çalışma Saatleri
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Pazartesi - Cuma</span>
                    <span className="font-medium">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cumartesi</span>
                    <span className="font-medium">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pazar</span>
                    <span className="text-muted-foreground">Kapalı</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-light">
                    Mesaj Gönderin
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                          Ad Soyad *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Adınız ve soyadınız"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          E-posta *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ornek@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Konu
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Mesajınızın konusu"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Mesaj *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Mesajınızı buraya yazın..."
                        rows="6"
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-[#5E6A5A] hover:bg-[#5E6A5A]/90 text-white"
                      size="lg"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Mesajı Gönder
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
                Sıkça Sorulan Sorular
              </h2>
              <p className="text-lg text-muted-foreground">
                En sık merak edilen konulara yanıtlar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {faqItems.map((item, index) => (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-[#5E6A5A]">
                      {item.question}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Media CTA */}
      <section className="py-24 bg-[#5E6A5A] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
            Sosyal Medyada Takip Edin
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Yeni koleksiyonlar, stil önerileri ve özel kampanyalardan 
            ilk siz haberdar olmak için Instagram'da bizi takip edin
          </p>
          
          <Button 
            asChild 
            size="lg" 
            variant="secondary"
            className="bg-white text-[#5E6A5A] hover:bg-white/90"
          >
            <a 
              href="https://instagram.com/movamen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              <Instagram className="h-5 w-5 mr-2" />
              @movamen
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;