import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { reservationFormSchema, type ReservationFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { CalendarIcon, CheckCircle, Clock, Sun, Moon, XCircle } from "lucide-react";
import { Link } from "wouter";

import poolImage from "@assets/bd70bbb0-9ba4-4614-a5f9-bd84b71f30b6_1766093334608.JPG";

const timeSlots = [
  "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"
];

export default function Booking() {
  const { t, language, dir } = useLanguage();
  const { toast } = useToast();
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingUnavailable, setBookingUnavailable] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");

  const dateLocale = language === "ar" ? ar : enUS;

  const form = useForm<ReservationFormData>({
    resolver: zodResolver(reservationFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      nationality: "",
      guests: 1,
      bookingType: "daily",
      date: undefined,
      timeSlot: "",
      specialRequests: "",
      termsAccepted: false,
    },
  });

  const bookingType = form.watch("bookingType");
  const selectedDate = form.watch("date");

  const mutation = useMutation({
    mutationFn: async (data: ReservationFormData) => {
      const payload = {
        ...data,
        date: data.date?.toISOString(),
      };

      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.status === 409 && result.unavailable) {
        return { unavailable: true, message: result.message };
      }

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit reservation");
      }

      return result;
    },
    onSuccess: (data) => {
      if (data.unavailable) {
        setBookingUnavailable(true);
      } else {
        setReferenceCode(data.referenceCode);
        setBookingSuccess(true);
        form.reset();
      }
    },
    onError: (error: Error) => {
      toast({
        title: t.booking.errorTitle,
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ReservationFormData) => {
    mutation.mutate(data);
  };

  const resetBookingState = () => {
    setBookingSuccess(false);
    setBookingUnavailable(false);
    setReferenceCode("");
  };

  if (bookingUnavailable) {
    return (
      <Layout>
        <section className="py-16 min-h-[70vh] flex items-center">
          <div className="container mx-auto px-4">
            <Card className="max-w-lg mx-auto text-center">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <XCircle className="w-10 h-10 text-orange-600 dark:text-orange-400" />
                </div>
                <h2 className="font-serif text-2xl font-semibold mb-4" data-testid="text-booking-unavailable">
                  {t.booking.unavailableTitle}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {t.booking.unavailableMessage}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={resetBookingState} data-testid="button-try-another-date">
                    {t.booking.tryAnotherDate}
                  </Button>
                  <Link href="/">
                    <Button variant="outline">{t.nav.home}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    );
  }

  if (bookingSuccess) {
    return (
      <Layout>
        <section className="py-16 min-h-[70vh] flex items-center">
          <div className="container mx-auto px-4">
            <Card className="max-w-lg mx-auto text-center">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="font-serif text-2xl font-semibold mb-4" data-testid="text-booking-success">
                  {t.booking.successTitle}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {t.booking.successMessage}
                </p>
                <div className="bg-muted rounded-lg p-4 mb-6">
                  <p className="text-sm text-muted-foreground mb-1">{t.booking.referenceCode}</p>
                  <p className="text-2xl font-mono font-bold" data-testid="text-reference-code">
                    {referenceCode}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={resetBookingState} data-testid="button-book-another">
                    {t.booking.bookAnother}
                  </Button>
                  <Link href="/">
                    <Button variant="outline">{t.nav.home}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section 
        className="relative py-16 bg-cover bg-center"
        style={{ backgroundImage: `url(${poolImage})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold mb-4" data-testid="text-booking-title">
            {t.booking.title}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {t.booking.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-3xl mx-auto space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">{t.booking.personalInfo}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.booking.fullName}</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.booking.mobileNumber}</FormLabel>
                          <FormControl>
                            <Input {...field} type="tel" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.booking.email}</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nationality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.booking.nationality}</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder={t.booking.nationalityPlaceholder} data-testid="input-nationality" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="guests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.booking.guestsLabel}</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number" 
                            min={1} 
                            max={15}
                            onChange={(e) => {
                              const value = parseInt(e.target.value) || 1;
                              if (value > 15) {
                                toast({
                                  title: language === "ar" ? "هلا شاليه" : "Hala Chalet",
                                  description: t.booking.maxGuestsError,
                                });
                                field.onChange(15);
                              } else {
                                field.onChange(value);
                              }
                            }}
                            data-testid="input-guests"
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
                  <CardTitle className="text-xl">{t.booking.bookingDetails}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="bookingType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.booking.bookingType}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4"
                          >
                            <Label
                              htmlFor="daily"
                              className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                                field.value === "daily" ? "border-primary bg-primary/5" : "hover:border-primary/50"
                              }`}
                            >
                              <RadioGroupItem value="daily" id="daily" data-testid="radio-daily" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <Sun className="w-4 h-4 text-amber-500" />
                                  <span className="font-medium">{t.booking.daily}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{t.booking.dailyDesc}</p>
                              </div>
                            </Label>
                            <Label
                              htmlFor="night"
                              className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                                field.value === "night" ? "border-primary bg-primary/5" : "hover:border-primary/50"
                              }`}
                            >
                              <RadioGroupItem value="night" id="night" data-testid="radio-night" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <Moon className="w-4 h-4 text-indigo-500" />
                                  <span className="font-medium">{t.booking.night}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{t.booking.nightDesc}</p>
                              </div>
                            </Label>
                            <Label
                              htmlFor="full_day"
                              className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                                field.value === "full_day" ? "border-primary bg-primary/5" : "hover:border-primary/50"
                              }`}
                            >
                              <RadioGroupItem value="full_day" id="full_day" data-testid="radio-full-day" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-emerald-500" />
                                  <span className="font-medium">{t.booking.fullDay}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{t.booking.fullDayDesc}</p>
                              </div>
                            </Label>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.booking.selectDate}</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={`w-full justify-start text-left font-normal ${
                                  !field.value && "text-muted-foreground"
                                }`}
                                data-testid="button-date-picker"
                              >
                                <CalendarIcon className="me-2 h-4 w-4" />
                                {field.value ? (
                                  format(field.value, "PPP", { locale: dateLocale })
                                ) : (
                                  t.booking.selectDate
                                )}
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                              locale={dateLocale}
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {bookingType === "daily" && (
                    <FormField
                      control={form.control}
                      name="timeSlot"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.booking.selectTimeSlot}</FormLabel>
                          <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                            {timeSlots.map((slot) => (
                              <Button
                                key={slot}
                                type="button"
                                variant={field.value === slot ? "default" : "outline"}
                                size="sm"
                                onClick={() => field.onChange(slot)}
                                data-testid={`button-time-${slot}`}
                              >
                                {slot}
                              </Button>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.booking.specialRequests}</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder={t.booking.specialRequestsPlaceholder}
                            className="min-h-[100px]"
                            data-testid="textarea-special-requests"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <FormField
                control={form.control}
                name="termsAccepted"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start gap-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-terms"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="cursor-pointer">
                        {t.booking.termsCheckbox}{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          {t.nav.terms}
                        </Link>
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={mutation.isPending}
                data-testid="button-submit-booking"
              >
                {mutation.isPending ? t.booking.processing : t.booking.submitBooking}
              </Button>
            </form>
          </Form>
        </div>
      </section>
    </Layout>
  );
}
