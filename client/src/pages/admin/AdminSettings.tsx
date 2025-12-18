import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Save } from "lucide-react";
import type { SiteSettings } from "@shared/schema";

interface SettingsFormData {
  whatsappNumber: string;
  instagramUrl: string;
  facebookUrl: string;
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
      whatsappNumber: "",
      instagramUrl: "",
      facebookUrl: "",
      minAdvanceHours: 2,
    },
    values: settings ? {
      whatsappNumber: settings.whatsappNumber || "",
      instagramUrl: settings.instagramUrl || "",
      facebookUrl: settings.facebookUrl || "",
      minAdvanceHours: settings.minAdvanceHours || 2,
    } : undefined,
  });

  const mutation = useMutation({
    mutationFn: async (data: SettingsFormData) => {
      return apiRequest("PUT", "/api/admin/settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/settings"] });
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
      <div className="space-y-6 max-w-2xl">
        <h1 className="font-serif text-2xl font-semibold" data-testid="text-admin-settings-title">
          {t.admin.settings}
        </h1>

        {isLoading ? (
          <Card>
            <CardContent className="pt-6 space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </CardContent>
          </Card>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {language === "ar" ? "روابط التواصل الاجتماعي" : "Social Media Links"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="whatsappNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "ar" ? "رقم الواتساب" : "WhatsApp Number"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="+966XXXXXXXXX"
                            dir="ltr"
                            data-testid="input-whatsapp"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="instagramUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "ar" ? "رابط إنستغرام" : "Instagram URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://instagram.com/..."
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
                        <FormLabel>
                          {language === "ar" ? "رابط فيسبوك" : "Facebook URL"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="https://facebook.com/..."
                            dir="ltr"
                            data-testid="input-facebook"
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
