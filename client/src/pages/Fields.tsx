import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Satellite, TrendingUp } from "lucide-react";
import { Link, useLocation } from "wouter";
import { fieldsAPI } from "@/lib/api";
import { toast } from "sonner";

export default function Fields() {
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [location] = useLocation();
  
  // Extract farm_id from URL query params
  const farmId = new URLSearchParams(location.split('?')[1]).get('farm_id');

  useEffect(() => {
    loadFields();
  }, [farmId]);

  async function loadFields() {
    try {
      setLoading(true);
      const data = await fieldsAPI.getAll(farmId ? parseInt(farmId) : undefined);
      setFields(data);
    } catch (error: any) {
      toast.error(error.message || "فشل تحميل الحقول");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/dashboard">
                <h1 className="text-2xl font-bold text-foreground cursor-pointer hover:text-primary">
                  سهول
                </h1>
              </Link>
              <p className="text-sm text-muted-foreground">إدارة الحقول</p>
            </div>
            <nav className="flex gap-4">
              <Link href="/dashboard">
                <Button variant="ghost">لوحة التحكم</Button>
              </Link>
              <Link href="/farms">
                <Button variant="ghost">المزارع</Button>
              </Link>
              <Link href="/fields">
                <Button variant="default">الحقول</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">الحقول الزراعية</h2>
            <p className="text-muted-foreground">
              {farmId ? "حقول المزرعة المحددة" : "جميع الحقول في النظام"}
            </p>
          </div>
          <Button onClick={() => toast.info("استخدم صفحة رسم الحقول لإضافة حقل جديد")}>
            <MapPin className="ml-2 h-4 w-4" />
            إضافة حقل
          </Button>
        </div>

        {/* Fields Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">جاري التحميل...</p>
          </div>
        ) : fields.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MapPin className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">لا توجد حقول</h3>
              <p className="text-muted-foreground mb-4">
                ابدأ بإضافة حقل جديد للنظام
              </p>
              <Button onClick={() => toast.info("استخدم صفحة رسم الحقول لإضافة حقل جديد")}>
                <MapPin className="ml-2 h-4 w-4" />
                إضافة حقل
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fields.map((field) => (
              <Link key={field.id} href={`/fields/${field.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-50">
                          <MapPin className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{field.name}</CardTitle>
                          <CardDescription className="mt-1">
                            المساحة: {field.area_ha?.toFixed(2) || "0"} هكتار
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Satellite className="h-3 w-3" />
                        صور الأقمار
                      </Badge>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        NDVI
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
