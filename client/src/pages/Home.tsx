import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Waves, Bed, UtensilsCrossed, TreePalm, ArrowRight, ArrowLeft, Star } from "lucide-react";

import poolImage from "@assets/2c85c9fb-4c9d-4b3a-a39c-4fc0fd50a348_1766144920672.JPG";
import poolImage2 from "@assets/991e9f8e-905f-4c1c-811a-87d870af845e_1766144920675.JPG";
import roomImage from "@assets/7ef56a8a-31f8-4cff-a5e8-0198eff3dbe7_1766144920673.JPG";
import kitchenImage from "@assets/59dc92c5-c48f-4c71-afa8-84018454d3cb_2_1766144920674.JPG";
import outdoorImage from "@assets/787aa1dd-879d-465c-ae74-6c3a5e0a6f1a_2_1766144920675.JPG";
import livingImage from "@assets/b7379b8d-dad2-4396-af1d-a6d3fd0cd1e5_2_1766144920675.JPG";

export default function Home() {
  const { t, language, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const services = [
    {
      icon: Waves,
      title: t.home.poolTitle,
      description: t.home.poolDesc,
      image: poolImage2,
    },
    {
      icon: Bed,
      title: t.home.roomsTitle,
      description: t.home.roomsDesc,
      image: roomImage,
    },
    {
      icon: UtensilsCrossed,
      title: t.home.diningTitle,
      description: t.home.diningDesc,
      image: kitchenImage,
    },
    {
      icon: TreePalm,
      title: t.home.outdoorTitle,
      description: t.home.outdoorDesc,
      image: outdoorImage,
    },
  ];

  return (
    <Layout>
      <section 
        className="relative min-h-[85vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${poolImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight"
            data-testid="text-hero-title"
          >
            {t.home.heroTitle}
          </h1>
          <p 
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            data-testid="text-hero-subtitle"
          >
            {t.home.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button 
                size="lg" 
                className="min-w-[200px] text-base"
                data-testid="button-hero-book"
              >
                {t.home.bookNow}
                <ArrowIcon className="w-4 h-4 ms-2" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button 
                variant="outline" 
                size="lg"
                className="min-w-[200px] text-base bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-hero-gallery"
              >
                {t.home.exploreGallery}
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="font-serif text-3xl md:text-4xl font-semibold mb-4"
              data-testid="text-services-title"
            >
              {t.home.servicesTitle}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.home.servicesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group overflow-visible"
                data-testid={`card-service-${index}`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">
                {language === "ar" ? "راحة استثنائية" : "Exceptional Comfort"}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {language === "ar" 
                  ? "غرفنا مصممة بعناية لتوفير أقصى درجات الراحة والأناقة. استمتع بإقامة لا تُنسى مع جميع وسائل الراحة الحديثة."
                  : "Our rooms are carefully designed to provide the utmost comfort and elegance. Enjoy an unforgettable stay with all modern amenities."
                }
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  { value: "24/7", label: language === "ar" ? "خدمة على مدار الساعة" : "Round-the-clock Service" },
                  { value: "5", label: language === "ar" ? "تقييم الضيوف" : "Guest Rating", icon: Star },
                  { value: "100%", label: language === "ar" ? "رضا العملاء" : "Customer Satisfaction" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-2xl font-bold text-primary">
                      {stat.value}
                      {stat.icon && <stat.icon className="w-5 h-5 fill-primary" />}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src={livingImage}
                  alt="Living Room"
                  className="rounded-lg w-full shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-card p-4 rounded-lg shadow-lg border">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <span className="text-sm font-medium">5.0</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {language === "ar" ? "تقييم ممتاز" : "Excellent Rating"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="relative py-24"
        style={{
          backgroundImage: `url(${outdoorImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 
            className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4"
            data-testid="text-cta-title"
          >
            {t.home.ctaTitle}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            {t.home.ctaSubtitle}
          </p>
          <Link href="/booking">
            <Button 
              size="lg" 
              className="min-w-[200px]"
              data-testid="button-cta-book"
            >
              {t.home.bookNow}
              <ArrowIcon className="w-4 h-4 ms-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
