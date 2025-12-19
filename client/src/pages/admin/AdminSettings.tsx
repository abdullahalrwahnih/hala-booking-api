import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Save, Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Youtube, Music2, Map } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { SiteSettings } from "@shared/schema";

interface SettingsFormData {
  phoneNumber: string;
  email: string;
  addressEn: string;
  addressAr: string;
  whatsappNumber: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  minAdvanceHours: number;
}

export default function AdminSettings() {
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const { data: settings, isLoading } = useQuery<SiteSettings>({
    queryKey: ["/api/admin/settings"],
  });

  const form = useForm<SettingsFormData>({
    defaultValues: {
      phoneNumber: "",
      email: "",
      addressEn: "",
      addressAr: "",
      whatsappNumber: "",
      instagramUrl: "",
      facebookUrl: "",
      tiktokUrl: "",
      youtubeUrl: "",
      googleMapsUrl: "",
      googleMapsEmbedUrl: "",
      minAdvanceHours: 2,
    },
    values: settings ? {
      phoneNumber: settings.phoneNumber || "",
      email: settings.email || "",
      addressEn: settings.addressEn || "",
      addressAr: settings.addressAr || "",
      whatsappNumber: settings.whatsappNumber || "",
      instagramUrl: settings.instagramUrl || "",
      facebookUrl: settings.facebookUrl || "",
      tiktokUrl: settings.tiktokUrl || "",
      youtubeUrl: settings.youtubeUrl || "",
      googleMapsUrl: settings.googleMapsUrl || "",
      googleMapsEmbedUrl: settings.googleMapsEmbedUrl || "",
      minAdvanceHours: settings.minAdvanceHours || 2,
    } : undefined,
  });

  const mutation = useMutation({
    mutationFn: async (data: SettingsFormData) => {
      return apiRequest("PUT", "/api/admin/settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/settings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: language === "ar" ? "تم الحفظ" : "Saved",
        description: t.admin.settingsSaved,
      });
    },
    onError: () => {
      toast({
        title: t.common.error,
        description: language === "ar" ? "فشل في حفظ الإعدادات" : "Failed to save settings",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SettingsFormData) => {
    mutation.mutate(data);
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-3xl">
        <h1 className="font-serif text-2xl font-semibold" data-testid="text-admin-settings-title">
          {t.admin.settings}
        </h1>

        {isLoading ? (
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6 space-y-4">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <Skeleton key={j} className="h-12 w-full" />
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary" />
                    {language === "ar" ? "معلومات الاتصال" : "Contact Information"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {language === "ar" ? "رقم الهاتف" : "Phone Number"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="+962 7 9113 9991"
                            dir="ltr"
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {language === "ar" ? "البريد الإلكتروني" : "Email Address"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="email"
                            placeholder="info@halachalet.com"
                            dir="ltr"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="addressEn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {language === "ar" ? "العنوان (إنجليزي)" : "Address (English)"}
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="Dead Sea road, Jordan"
                              dir="ltr"
                              rows={2}
                              data-testid="input-address-en"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="addressAr"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {language === "ar" ? "العنوان (عربي)" : "Address (Arabic)"}
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="طريق البحر الميت، الأردن"
                              dir="rtl"
                              rows={2}
                              data-testid="input-address-ar"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-primary" />
                    {language === "ar" ? "وسائل التواصل الاجتماعي" : "Social Media"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="whatsappNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <MessageCircle className="w-4 h-4 text-green-500" />
                          {language === "ar" ? "رقم الواتساب" : "WhatsApp Number"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="+962791139991"
                            dir="ltr"
                            data-testid="input-whatsapp"
                          />
                        </FormControl>
                        <p className="text-xs text-muted-foreground">
                          {language === "ar" 
                            ? "أدخل الرقم بدون مسافات مع رمز الدولة" 
                            : "Enter number without spaces with country code"
                          }
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="instagramUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Instagram className="w-4 h-4 text-pink-500" />
                          {language === "ar" ? "رابط إنستغرام" : "Instagram URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://instagram.com/halachalet"
                            dir="ltr"
                            data-testid="input-instagram"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="facebookUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Facebook className="w-4 h-4 text-blue-600" />
                          {language === "ar" ? "رابط فيسبوك" : "Facebook URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://facebook.com/halachalet"
                            dir="ltr"
                            data-testid="input-facebook"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="tiktokUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Music2 className="w-4 h-4" />
                          {language === "ar" ? "رابط تيك توك" : "TikTok URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://tiktok.com/@halachalet"
                            dir="ltr"
                            data-testid="input-tiktok"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="youtubeUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Youtube className="w-4 h-4 text-red-500" />
                          {language === "ar" ? "رابط يوتيوب" : "YouTube URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://youtube.com/@halachalet"
                            dir="ltr"
                            data-testid="input-youtube"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Map className="w-5 h-5 text-primary" />
                    {language === "ar" ? "الموقع على الخريطة" : "Map Location"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="googleMapsUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "ar" ? "رابط خرائط Google (للزوار)" : "Google Maps URL (for visitors)"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://maps.google.com/maps?q=..."
                            dir="ltr"
                            data-testid="input-maps-url"
                          />
                        </FormControl>
                        <p className="text-xs text-muted-foreground">
                          {language === "ar" 
                            ? "الرابط الذي يظهر عند الضغط على زر الاتجاهات" 
                            : "Link shown when clicking the directions button"
                          }
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="googleMapsEmbedUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "ar" ? "رابط تضمين الخريطة" : "Map Embed URL"}
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="https://www.google.com/maps/embed?pb=..."
                            dir="ltr"
                            rows={3}
                            data-testid="input-maps-embed"
                          />
                        </FormControl>
                        <p className="text-xs text-muted-foreground">
                          {language === "ar" 
                            ? "رابط التضمين من Google Maps (اختياري - لعرض الخريطة في الموقع)" 
                            : "Embed URL from Google Maps (optional - to display map on site)"
                          }
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {language === "ar" ? "إعدادات الحجز" : "Booking Settings"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="minAdvanceHours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "ar" ? "الحد الأدنى لساعات الحجز المسبق" : "Minimum Advance Booking Hours"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            min={0}
                            max={72}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 2)}
                            data-testid="input-min-advance"
                          />
                        </FormControl>
                        <p className="text-sm text-muted-foreground">
                          {language === "ar" 
                            ? "عدد الساعات المطلوبة قبل الحجز"
                            : "Number of hours required before booking"
                          }
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                disabled={mutation.isPending}
                data-testid="button-save-settings"
              >
                <Save className="w-4 h-4 me-2" />
                {mutation.isPending ? t.common.loading : t.admin.saveSettings}
              </Button>
            </form>
          </Form>
        )}
      </div>
    </AdminLayout>
  );
}
