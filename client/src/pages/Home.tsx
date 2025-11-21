import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Satellite, TrendingUp, Bell, MapPin, BarChart3 } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const features = [
    {
      icon: Sprout,
      title: "إدارة المزارع",
      description: "إدارة شاملة للمزارع والحقول الزراعية مع تتبع المساحات والمواقع",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Satellite,
      title: "صور الأقمار الصناعية",
      description: "جلب ومعالجة صور Sentinel-2 عالية الدقة للحقول الزراعية",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: TrendingUp,
      title: "تحليل NDVI",
      description: "تحليل مؤشر الغطاء النباتي لمراقبة صحة المحاصيل والنمو",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Bell,
      title: "التنبيهات الذكية",
      description: "تنبيهات تلقائية عند اكتشاف تغيرات في صحة المحاصيل",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      icon: MapPin,
      title: "الخرائط التفاعلية",
      description: "رسم وتحديد الحقول على خرائط تفاعلية مع دعم أشكال متعددة",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: BarChart3,
      title: "التقارير والتحليلات",
      description: "تقارير تفصيلية ورسوم بيانية لتتبع التغيرات عبر الزمن",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-green-50 to-background">
        <div className="container py-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6 text-foreground">
              سهول
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              نظام متكامل لمراقبة وتحليل الأراضي الزراعية باستخدام صور الأقمار الصناعية
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8">
                  ابدأ الآن
                </Button>
              </Link>
              <Link href="/fields">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  استكشف الحقول
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">الميزات الرئيسية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نظام شامل يجمع بين تقنيات الاستشعار عن بعد والذكاء الاصطناعي لخدمة القطاع الزراعي
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">جاهز للبدء؟</h2>
          <p className="text-lg mb-8 opacity-90">
            ابدأ في مراقبة حقولك الزراعية اليوم
          </p>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              الدخول إلى لوحة التحكم
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container text-center text-muted-foreground">
          <p>© 2025 سهول - نظام المراقبة الزراعية. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
