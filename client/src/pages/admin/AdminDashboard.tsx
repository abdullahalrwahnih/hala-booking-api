import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarCheck, Clock, CheckCircle, XCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import type { Reservation } from "@shared/schema";

export default function AdminDashboard() {
  const { t, language, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const { data: stats, isLoading: statsLoading } = useQuery<{
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  }>({
    queryKey: ["/api/admin/stats"],
  });

  const { data: recentReservations, isLoading: reservationsLoading } = useQuery<Reservation[]>({
    queryKey: ["/api/admin/reservations", { limit: 5 }],
  });

  const statCards = [
    {
      title: t.admin.totalReservations,
      value: stats?.total ?? 0,
      icon: CalendarCheck,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: t.admin.pendingReservations,
      value: stats?.pending ?? 0,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-500/10",
    },
    {
      title: t.admin.approvedReservations,
      value: stats?.approved ?? 0,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-500/10",
    },
    {
      title: t.admin.rejectedReservations,
      value: stats?.rejected ?? 0,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-500/10",
    },
  ];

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

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl font-semibold" data-testid="text-admin-dashboard-title">
          {t.admin.dashboard}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    {statsLoading ? (
                      <Skeleton className="h-8 w-16" />
                    ) : (
                      <p className="text-2xl font-bold" data-testid={`text-stat-${index}`}>
                        {stat.value}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>{t.admin.recentReservations}</CardTitle>
            <Link href="/admin/reservations">
              <Button variant="outline" size="sm">
                {t.admin.viewAll}
                <ArrowIcon className="w-4 h-4 ms-2" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {reservationsLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : recentReservations && recentReservations.length > 0 ? (
              <div className="space-y-4">
                {recentReservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{reservation.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {reservation.referenceCode} • {format(new Date(reservation.startDateTime), "PPp")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(reservation.status)}
                      <Link href={`/admin/reservations?id=${reservation.id}`}>
                        <Button variant="ghost" size="sm">
                          {t.admin.viewDetails}
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                {language === "ar" ? "لا توجد حجوزات حديثة" : "No recent reservations"}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
