import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@shared/schema";

import poolImage1 from "@assets/bd70bbb0-9ba4-4614-a5f9-bd84b71f30b6_1766093334608.JPG";
import poolImage2 from "@assets/a7169333-acf0-427e-918b-5142138486e2_1766093334607.JPG";
import roomImage1 from "@assets/d86b5c61-d3c5-496a-a8d0-9166f9e19578_1766093334608.JPG";
import roomImage2 from "@assets/8eb0ac65-f27e-400f-b1ea-f8a8fad18485_1766093334606.JPG";
import roomImage3 from "@assets/c468353c-7ed0-4c80-ad16-4d87706736e6_1766093334608.JPG";
import kitchenImage1 from "@assets/59dc92c5-c48f-4c71-afa8-84018454d3cb_1766093334607.JPG";
import kitchenImage2 from "@assets/de524f0e-a2a0-4563-8362-1f430935bdea_1766093334608.JPG";
import outdoorImage from "@assets/787aa1dd-879d-465c-ae74-6c3a5e0a6f1a_1766093334607.JPG";
import livingImage from "@assets/b7379b8d-dad2-4396-af1d-a6d3fd0cd1e5_1766093334607.JPG";
import bathroomImage1 from "@assets/11eee954-e00e-4706-b9ba-643342f16046_1766093334607.JPG";
import bathroomImage2 from "@assets/d9b98b66-5a5a-43c5-8e04-622112a6a799_1766093334608.JPG";

const defaultImages = [
  { id: "1", imageUrl: poolImage1, category: "pool", captionEn: "Stunning night pool view", captionAr: "منظر المسبح الليلي المذهل" },
  { id: "2", imageUrl: poolImage2, category: "pool", captionEn: "Poolside dining area", captionAr: "منطقة تناول الطعام بجانب المسبح" },
  { id: "3", imageUrl: roomImage1, category: "rooms", captionEn: "Master bedroom with pool view", captionAr: "غرفة النوم الرئيسية مع إطلالة على المسبح" },
  { id: "4", imageUrl: roomImage2, category: "rooms", captionEn: "Twin bedroom", captionAr: "غرفة نوم مزدوجة" },
  { id: "5", imageUrl: roomImage3, category: "rooms", captionEn: "Bedroom with terrace access", captionAr: "غرفة نوم مع إطلالة على الشرفة" },
  { id: "6", imageUrl: kitchenImage1, category: "restaurant", captionEn: "Modern kitchen with island", captionAr: "مطبخ حديث مع جزيرة" },
  { id: "7", imageUrl: kitchenImage2, category: "restaurant", captionEn: "Fully equipped kitchen", captionAr: "مطبخ مجهز بالكامل" },
  { id: "8", imageUrl: outdoorImage, category: "outdoor", captionEn: "Cozy outdoor seating", captionAr: "جلسة خارجية مريحة" },
  { id: "9", imageUrl: livingImage, category: "lobby", captionEn: "Spacious living area", captionAr: "منطقة معيشة واسعة" },
  { id: "10", imageUrl: bathroomImage1, category: "rooms", captionEn: "Modern bathroom", captionAr: "حمام حديث" },
  { id: "11", imageUrl: bathroomImage2, category: "rooms", captionEn: "Elegant bathroom design", captionAr: "تصميم حمام أنيق" },
];

export default function Gallery() {
  const { t, language, dir } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { data: apiImages, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const images = apiImages && apiImages.length > 0 ? apiImages : defaultImages;

  const categories = [
    { value: "all", label: t.gallery.all },
    { value: "rooms", label: t.gallery.rooms },
    { value: "pool", label: t.gallery.pool },
    { value: "restaurant", label: t.gallery.restaurant },
    { value: "lobby", label: t.gallery.lobby },
    { value: "outdoor", label: t.gallery.outdoor },
  ];

  const filteredImages = selectedCategory === "all" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const goToPrevious = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1);
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  const currentImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <Layout>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 
              className="font-serif text-3xl md:text-4xl font-semibold mb-4"
              data-testid="text-gallery-title"
            >
              {t.gallery.title}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.value)}
                data-testid={`button-filter-${category.value}`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[4/3] rounded-lg" />
              ))}
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t.gallery.noImages}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  data-testid={`button-gallery-image-${image.id}`}
                >
                  <img
                    src={image.imageUrl}
                    alt={language === "ar" ? image.captionAr || "" : image.captionEn || ""}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-medium">
                      {language === "ar" ? image.captionAr : image.captionEn}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog open={lightboxIndex !== null} onOpenChange={() => closeLightbox()}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            data-testid="button-lightbox-close"
          >
            <X className="w-6 h-6" />
          </button>
          
          {currentImage && (
            <div className="relative flex items-center justify-center min-h-[80vh]">
              <button
                onClick={goToPrevious}
                className={`absolute ${dir === "rtl" ? "right-4" : "left-4"} z-50 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors`}
                data-testid="button-lightbox-prev"
              >
                {dir === "rtl" ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
              </button>
              
              <img
                src={currentImage.imageUrl}
                alt={language === "ar" ? currentImage.captionAr || "" : currentImage.captionEn || ""}
                className="max-w-full max-h-[85vh] object-contain"
              />
              
              <button
                onClick={goToNext}
                className={`absolute ${dir === "rtl" ? "left-4" : "right-4"} z-50 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors`}
                data-testid="button-lightbox-next"
              >
                {dir === "rtl" ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
              </button>

              <div className="absolute bottom-4 left-0 right-0 text-center text-white">
                <p className="text-lg font-medium mb-1">
                  {language === "ar" ? currentImage.captionAr : currentImage.captionEn}
                </p>
                <p className="text-sm text-white/70">
                  {lightboxIndex !== null ? lightboxIndex + 1 : 0} / {filteredImages.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
