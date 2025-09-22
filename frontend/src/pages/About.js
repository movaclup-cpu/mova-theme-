import React from 'react';
import { Leaf, Users, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Sürdürülebilir Üretim",
      description: "Çevre dostu malzemeler ve etik üretim süreçleriyle gelecek nesillere daha yaşanabilir bir dünya bırakıyoruz."
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Premium Kalite",
      description: "Her parça titizlikle seçilmiş malzemelerle, deneyimli usta ellerde üretiliyor. Kalite bizim vazgeçilmezimiz."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Yerel Atölye",
      description: "Türkiye'deki yerel atolyelerle çalışarak hem ekonomiye katkı sağlıyor hem de üretim kalitemizi kontrol ediyoruz."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Müşteri Odaklı",
      description: "Her müşterimizin benzersiz tarzına saygı duyuyor, kişisel stil yolculuklarında yanlarında olmaya odaklanıyoruz."
    }
  ];

  const team = [
    {
      name: "Ahmet Kaya",
      role: "Kurucu & Tasarım Direktörü",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Elif Demir",
      role: "Üretim Müdürü",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Murat Özkan",
      role: "Kalite Kontrol Uzmanı",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-background via-background to-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-8 leading-tight">
              Az, Öz, 
              <span className="block text-[#5E6A5A]">Kaliteli</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Modern erkeğin minimal stilini yansıtan, zamansız parçalar üretiyoruz. 
              Her detayda mükemmelliği hedefleyen yaklaşımımızla, stilinizi öne çıkaran 
              gardroplara imza atıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                Hikâyemiz
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  MOVA MEN, 2020 yılında modern erkeğin gardrobunda kaliteli, 
                  zamansız parçaların eksikliğini fark eden bir grup tasarımcı 
                  tarafından kuruldu. Hızlı modanın karşısında duran bir yaklaşımla, 
                  her parçanın uzun yıllar kullanılabileceği kalitede üretilmesini 
                  hedefledik.
                </p>
                <p>
                  Minimal tasarım anlayışımız, işlevsellik ve estetiği bir araya 
                  getiren parçalar yaratmamızı sağlıyor. Her sezon trend peşinde 
                  koşmak yerine, klasikleşecek tasarımlar üretmeye odaklanıyoruz.
                </p>
                <p>
                  Sürdürülebilir üretim süreçlerimiz ve yerel atölyelerle 
                  işbirliğimiz sayesinde hem çevreye hem de topluma katkı 
                  sağlayan bir marka olmayı başardık.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=800&fit=crop"
                alt="MOVA MEN Atölye"
                className="w-full h-[500px] object-cover rounded-lg shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
              Değerlerimiz
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              MOVA MEN olarak benimsediğimiz değerler, her parçamızda ve 
              müşteri deneyimimizde kendini gösteriyor
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-[#5E6A5A]/10 rounded-full flex items-center justify-center mx-auto text-[#5E6A5A]">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
              Ekibimiz
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              MOVA MEN'i hayata geçiren, tutkulu ve deneyimli ekibimiz
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-full mx-auto w-48 h-48">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-24 bg-[#5E6A5A] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-8">
              Sürdürülebilir Gelecek
            </h2>
            <p className="text-lg leading-relaxed mb-12 opacity-90">
              Moda endüstrisinin çevreye etkisini minimize etmek için her adımda 
              bilinçli tercihler yapıyoruz. Organik pamuk, geri dönüştürülmüş malzemeler 
              ve su tasarrufu sağlayan üretim teknikleriyle hem kaliteli hem de 
              sürdürülebilir ürünler üretiyoruz.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">80%</div>
                <p className="opacity-90">Organik Malzeme Kullanımı</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50%</div>
                <p className="opacity-90">Su Tasarrufu</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="opacity-90">Yerel Üretim</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-8">
              Misyonumuz
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Modern erkeğin gardrobunda yer alacak, zamansız ve kaliteli parçalar 
              üretmek. Minimal tasarım anlayışımızla, her erkeğin kendi stilini 
              bulmasına yardımcı olmak ve sürdürülebilir moda anlayışını yaygınlaştırmak 
              temel misyonumuz.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;