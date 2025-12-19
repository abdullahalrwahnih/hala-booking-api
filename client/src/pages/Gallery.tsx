import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@shared/schema";

import image1 from "@assets/0a2b7d84-6a28-4632-8c92-a9810f2be5cf_1766144920661.JPG";
import image2 from "@assets/2c85c9fb-4c9d-4b3a-a39c-4fc0fd50a348_1766144920672.JPG";
import image3 from "@assets/4a0c252b-b252-4e9d-871b-e370c724b9dc_1766144920672.JPG";
import image4 from "@assets/5a396b00-bde8-4818-a65d-ee0f2f27e7ed_1766144920672.JPG";
import image5 from "@assets/6b9e11cf-c6c1-42ef-a65f-242b71111ae2_1766144920672.JPG";
import image6 from "@assets/8db4e9a5-9c80-4bc0-9429-a36733e523b4_1766144920673.JPG";
import image7 from "@assets/7ef56a8a-31f8-4cff-a5e8-0198eff3dbe7_1766144920673.JPG";
import image8 from "@assets/8eb0ac65-f27e-400f-b1ea-f8a8fad18485_2_1766144920674.JPG";
import image9 from "@assets/26eaaf4e-d015-41f3-a8a0-f6b8472c7683_1766144920674.JPG";
import image10 from "@assets/59dc92c5-c48f-4c71-afa8-84018454d3cb_2_1766144920674.JPG";
import image11 from "@assets/358c262e-8804-4529-bb0b-c1c90408c763_1766144920674.JPG";
import image12 from "@assets/787aa1dd-879d-465c-ae74-6c3a5e0a6f1a_2_1766144920675.JPG";
import image13 from "@assets/991e9f8e-905f-4c1c-811a-87d870af845e_1766144920675.JPG";
import image14 from "@assets/b7379b8d-dad2-4396-af1d-a6d3fd0cd1e5_2_1766144920675.JPG";
import image15 from "@assets/a7169333-acf0-427e-918b-5142138486e2_1766144920675.JPG";
import image16 from "@assets/83693649-1a7e-4873-a629-8009f4250f48_1766144920676.JPG";
import image17 from "@assets/bd70bbb0-9ba4-4614-a5f9-bd84b71f30b6_2_1766144920676.JPG";
import image18 from "@assets/c468353c-7ed0-4c80-ad16-4d87706736e6_2_1766144920676.JPG";
import image19 from "@assets/d246a30d-e73b-43e4-accd-4dfd02b7f874_1766144920677.JPG";
import image20 from "@assets/de524f0e-a2a0-4563-8362-1f430935bdea_2_1766144920677.JPG";

const defaultImages = [
  { id: "default-1", imageUrl: image1, captionEn: "Outdoor Shower", captionAr: "دش خارجي" },
  { id: "default-2", imageUrl: image2, captionEn: "Pool Evening View", captionAr: "منظر المسبح المسائي" },
  { id: "default-3", imageUrl: image3, captionEn: "Pool Area", captionAr: "منطقة المسبح" },
  { id: "default-4", imageUrl: image4, captionEn: "Lounge Chairs", captionAr: "كراسي الاستلقاء" },
  { id: "default-5", imageUrl: image5, captionEn: "Kids Play Area", captionAr: "منطقة ألعاب الأطفال" },
  { id: "default-6", imageUrl: image6, captionEn: "Poolside Relaxation", captionAr: "استرخاء بجانب المسبح" },
  { id: "default-7", imageUrl: image7, captionEn: "Twin Bedroom", captionAr: "غرفة نوم مزدوجة" },
  { id: "default-8", imageUrl: image8, captionEn: "Guest Bedroom", captionAr: "غرفة نوم الضيوف" },
  { id: "default-9", imageUrl: image9, captionEn: "Daytime Pool View", captionAr: "منظر المسبح النهاري" },
  { id: "default-10", imageUrl: image10, captionEn: "Modern Kitchen", captionAr: "مطبخ حديث" },
  { id: "default-11", imageUrl: image11, captionEn: "Pool with Slide", captionAr: "مسبح مع زحلوقة" },
  { id: "default-12", imageUrl: image12, captionEn: "Outdoor Seating", captionAr: "جلسة خارجية" },
  { id: "default-13", imageUrl: image13, captionEn: "Pool Panorama", captionAr: "بانوراما المسبح" },
  { id: "default-14", imageUrl: image14, captionEn: "Living Room", captionAr: "غرفة المعيشة" },
  { id: "default-15", imageUrl: image15, captionEn: "Dining Area", captionAr: "منطقة تناول الطعام" },
  { id: "default-16", imageUrl: image16, captionEn: "Night Pool View", captionAr: "منظر المسبح الليلي" },
  { id: "default-17", imageUrl: image17, captionEn: "Evening Atmosphere", captionAr: "أجواء المساء" },
  { id: "default-18", imageUrl: image18, captionEn: "Master Bedroom", captionAr: "غرفة النوم الرئيسية" },
  { id: "default-19", imageUrl: image19, captionEn: "Baby Room", captionAr: "غرفة الطفل" },
  { id: "default-20", imageUrl: image20, captionEn: "Kitchen Area", captionAr: "منطقة المطبخ" },
];

export default function Gallery() {
  const { t, language, dir } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { data: apiImages, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const images = apiImages && apiImages.length > 0 
    ? apiImages.map(img => ({ ...img, imageUrl: img.imageUrl }))
    : defaultImages;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const goToPrevious = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  const currentImage = lightboxIndex !== null ? images[lightboxIndex] : null;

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

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : images.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t.gallery.noImages}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-square overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  data-testid={`button-gallery-image-${image.id}`}
                >
                  <img
                    src={image.imageUrl}
                    alt={language === "ar" ? (image.captionAr || "") : (image.captionEn || "")}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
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
                alt={language === "ar" ? (currentImage.captionAr || "") : (currentImage.captionEn || "")}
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
                  {lightboxIndex !== null ? lightboxIndex + 1 : 0} / {images.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
