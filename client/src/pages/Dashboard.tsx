import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, MapPin, Satellite, Bell } from "lucide-react";
import { Link } from "wouter";
import { fieldsAPI, farmsAPI, alertsAPI } from "@/lib/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    farms: 0,
    fields: 0,
    alerts: 0,
    loading: true,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const [farms, fields] = await Promise.all([
          farmsAPI.getAll().catch(() => []),
          fieldsAPI.getAll().catch(() => []),
        ]);
        
        setStats({
          farms: farms.length,
          fields: fields.length,
          alerts: 0,
          loading: false,
        });
      } catch (error) {
        console.error("Failed to load stats:", error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    }
    loadStats();
  }, []);

  const statCards = [
    {
      title: "المزارع",
      value: stats.farms,
      icon: Sprout,
      color: "text-green-600",
      bgColor: "bg-green-50",
      link: "/farms",
    },
    {
      title: "الحقول",
      value: stats.fields,
      icon: MapPin,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      link: "/fields",
    },
    {
      title: "صور الأقمار",
      value: "-",
      icon: Satellite,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      link: "/fields",
    },
    {
      title: "التنبيهات",
      value: stats.alerts,
      icon: Bell,
      color: "text-red-600",
      bgColor: "bg-red-50",
      link: "/fields",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">سهول</h1>
              <p className="text-sm text-muted-foreground">نظام المراقبة الزراعية</p>
            </div>
            <nav className="flex gap-4">
              <Link href="/dashboard">
                <Button variant="ghost">لوحة التحكم</Button>
              </Link>
              <Link href="/farms">
                <Button variant="ghost">المزارع</Button>
              </Link>
              <Link href="/fields">
                <Button variant="ghost">الحقول</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">لوحة التحكم</h2>
          <p className="text-muted-foreground">نظرة عامة على نظام المراقبة الزراعية</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.title} href={stat.link}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">
                      {stats.loading ? "..." : stat.value}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>الإجراءات السريعة</CardTitle>
              <CardDescription>إدارة المزارع والحقول</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/farms">
                <Button className="w-full" variant="outline">
                  <Sprout className="ml-2 h-4 w-4" />
                  إدارة المزارع
                </Button>
              </Link>
              <Link href="/fields">
                <Button className="w-full" variant="outline">
                  <MapPin className="ml-2 h-4 w-4" />
                  إدارة الحقول
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>آخر التحديثات</CardTitle>
              <CardDescription>أحدث الأنشطة في النظام</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                لا توجد تحديثات حالياً
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
