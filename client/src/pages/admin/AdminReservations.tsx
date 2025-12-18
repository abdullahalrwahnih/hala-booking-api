import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format, isSameDay } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { Eye, Check, X, Download, User, Phone, Mail, Calendar, Users, FileText, List, CalendarDays } from "lucide-react";
import type { Reservation } from "@shared/schema";

export default function AdminReservations() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const dateLocale = language === "ar" ? ar : enUS;
  
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const { data: reservations, isLoading } = useQuery<Reservation[]>({
    queryKey: ["/api/admin/reservations", { status: statusFilter }],
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("POST", `/api/admin/reservations/${id}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reservations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setSelectedReservation(null);
      toast({
        title: language === "ar" ? "تمت الموافقة" : "Approved",
        description: language === "ar" ? "تم الموافقة على الحجز بنجاح" : "Reservation has been approved",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) => {
      return apiRequest("POST", `/api/admin/reservations/${id}/reject`, { reason });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reservations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setSelectedReservation(null);
      setShowRejectDialog(false);
      setRejectReason("");
      toast({
        title: language === "ar" ? "تم الرفض" : "Rejected",
        description: language === "ar" ? "تم رفض الحجز" : "Reservation has been rejected",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">{t.admin.pending}</Badge>;
      case "approved":
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">{t.admin.approved}</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/30">{t.admin.rejected}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getBookingTypeLabel = (type: string) => {
    switch (type) {
      case "daily": return t.booking.daily;
      case "night": return t.booking.night;
      case "full_day": return t.booking.fullDay;
      default: return type;
    }
  };

  const filteredReservations = reservations?.filter(r => 
    statusFilter === "all" || r.status === statusFilter
  );

  const getReservationsForDate = (date: Date) => {
    return reservations?.filter(r => 
      isSameDay(new Date(r.startDateTime), date)
    ) || [];
  };

  const reservationDates = reservations?.map(r => new Date(r.startDateTime)) || [];

  const selectedDateReservations = selectedDate ? getReservationsForDate(selectedDate) : [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="font-serif text-2xl font-semibold" data-testid="text-admin-reservations-title">
            {t.admin.reservations}
          </h1>
          
          <div className="flex items-center gap-4">
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "list" | "calendar")}>
              <TabsList>
                <TabsTrigger value="list" className="gap-2">
                  <List className="w-4 h-4" />
                  {language === "ar" ? "قائمة" : "List"}
                </TabsTrigger>
                <TabsTrigger value="calendar" className="gap-2">
                  <CalendarDays className="w-4 h-4" />
                  {language === "ar" ? "تقويم" : "Calendar"}
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t.admin.filterByStatus} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.admin.all}</SelectItem>
                <SelectItem value="pending">{t.admin.pending}</SelectItem>
                <SelectItem value="approved">{t.admin.approved}</SelectItem>
                <SelectItem value="rejected">{t.admin.rejected}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {viewMode === "calendar" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  {language === "ar" ? "تقويم الحجوزات" : "Reservations Calendar"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  locale={dateLocale}
                  className="rounded-md border"
                  modifiers={{
                    booked: reservationDates,
                  }}
                  modifiersStyles={{
                    booked: {
                      backgroundColor: "hsl(var(--primary))",
                      color: "hsl(var(--primary-foreground))",
                      borderRadius: "50%",
                    },
                  }}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  {selectedDate
                    ? format(selectedDate, "PPP", { locale: dateLocale })
                    : language === "ar" ? "اختر تاريخاً" : "Select a date"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDateReservations.length > 0 ? (
                  <div className="space-y-4">
                    {selectedDateReservations.map((reservation) => (
                      <div 
                        key={reservation.id} 
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{reservation.name}</span>
                            {getStatusBadge(reservation.status)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {getBookingTypeLabel(reservation.bookingType)} - {reservation.guests} {language === "ar" ? "ضيوف" : "guests"}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {format(new Date(reservation.startDateTime), "p", { locale: dateLocale })} - {format(new Date(reservation.endDateTime), "p", { locale: dateLocale })}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedReservation(reservation)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    {language === "ar" ? "لا توجد حجوزات في هذا التاريخ" : "No reservations on this date"}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        ) : isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : filteredReservations && filteredReservations.length > 0 ? (
          <div className="space-y-4">
            {filteredReservations.map((reservation) => (
              <Card key={reservation.id}>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-lg">{reservation.name}</span>
                        {getStatusBadge(reservation.status)}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {reservation.referenceCode}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(reservation.startDateTime), "PPP", { locale: dateLocale })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {reservation.guests} {language === "ar" ? "ضيوف" : "guests"}
                        </span>
                        <Badge variant="secondary">{getBookingTypeLabel(reservation.bookingType)}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedReservation(reservation)}
                        data-testid={`button-view-${reservation.id}`}
                      >
                        <Eye className="w-4 h-4 me-2" />
                        {t.admin.viewDetails}
                      </Button>
                      {reservation.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => approveMutation.mutate(reservation.id)}
                            disabled={approveMutation.isPending}
                            data-testid={`button-approve-${reservation.id}`}
                          >
                            <Check className="w-4 h-4 me-2" />
                            {t.admin.approve}
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              setSelectedReservation(reservation);
                              setShowRejectDialog(true);
                            }}
                            data-testid={`button-reject-${reservation.id}`}
                          >
                            <X className="w-4 h-4 me-2" />
                            {t.admin.reject}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                {language === "ar" ? "لا توجد حجوزات" : "No reservations found"}
              </p>
            </CardContent>
          </Card>
        )}

        <Dialog open={!!selectedReservation && !showRejectDialog} onOpenChange={() => setSelectedReservation(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t.admin.reservationDetails}</DialogTitle>
            </DialogHeader>
            {selectedReservation && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-mono">{selectedReservation.referenceCode}</span>
                  {getStatusBadge(selectedReservation.status)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">{t.admin.guestInfo}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedReservation.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span dir="ltr">{selectedReservation.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedReservation.email}</span>
                      </div>
                      {selectedReservation.nationality && (
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{t.booking.nationality}:</span>
                          <span>{selectedReservation.nationality}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">{t.admin.bookingInfo}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.booking.bookingType}:</span>
                        <span>{getBookingTypeLabel(selectedReservation.bookingType)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.booking.guestsLabel}:</span>
                        <span>{selectedReservation.guests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{language === "ar" ? "البداية" : "Start"}:</span>
                        <span>{format(new Date(selectedReservation.startDateTime), "PPp", { locale: dateLocale })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{language === "ar" ? "النهاية" : "End"}:</span>
                        <span>{format(new Date(selectedReservation.endDateTime), "PPp", { locale: dateLocale })}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {selectedReservation.specialRequests && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">{t.booking.specialRequests}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{selectedReservation.specialRequests}</p>
                    </CardContent>
                  </Card>
                )}

                {selectedReservation.paymentFileUrl && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">{t.admin.paymentProof}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <a
                        href={selectedReservation.paymentFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <Download className="w-4 h-4" />
                        {selectedReservation.paymentFileName || "Download Payment Proof"}
                      </a>
                    </CardContent>
                  </Card>
                )}

                {selectedReservation.rejectionReason && (
                  <Card className="border-red-500/30">
                    <CardHeader>
                      <CardTitle className="text-base text-red-600">{t.admin.rejectReason}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{selectedReservation.rejectionReason}</p>
                    </CardContent>
                  </Card>
                )}

                {selectedReservation.status === "pending" && (
                  <DialogFooter className="gap-2">
                    <Button
                      onClick={() => approveMutation.mutate(selectedReservation.id)}
                      disabled={approveMutation.isPending}
                    >
                      <Check className="w-4 h-4 me-2" />
                      {t.admin.confirmApprove}
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => setShowRejectDialog(true)}
                    >
                      <X className="w-4 h-4 me-2" />
                      {t.admin.reject}
                    </Button>
                  </DialogFooter>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.admin.confirmReject}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">{t.admin.rejectReason}</label>
                <Textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder={t.admin.rejectReasonPlaceholder}
                  className="mt-2"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
                {t.common.cancel}
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  if (selectedReservation) {
                    rejectMutation.mutate({ id: selectedReservation.id, reason: rejectReason });
                  }
                }}
                disabled={rejectMutation.isPending}
              >
                {t.admin.confirmReject}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
