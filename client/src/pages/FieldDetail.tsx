import { useEffect, useState } from "react";
import { useParams, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  MapPin, 
  Satellite, 
  TrendingUp, 
  Bell,
  Cloud,
  Download,
  RefreshCw
} from "lucide-react";
import { fieldsAPI, satelliteAPI, ndviAPI, alertsAPI, weatherAPI } from "@/lib/api";
import { toast } from "sonner";

export default function FieldDetail() {
  const { id } = useParams();
  const [field, setField] = useState<any>(null);
  const [images, setImages] = useState<any[]>([]);
  const [ndviResults, setNdviResults] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (id) {
      loadFieldData();
    }
  }, [id]);

  async function loadFieldData() {
    try {
      setLoading(true);
      const fieldId = parseInt(id!);
      
      const [fieldData, imagesData, ndviData, alertsData] = await Promise.all([
        fieldsAPI.getById(fieldId),
        satelliteAPI.getImages(fieldId).catch(() => []),
        ndviAPI.getResults(fieldId).catch(() => []),
        alertsAPI.getAll(fieldId).catch(() => []),
      ]);

      setField(fieldData);
      setImages(imagesData);
      setNdviResults(ndviData);
      setAlerts(alertsData);

      // Load weather if we have field coordinates
      if (fieldData.boundary) {
        try {
          // Extract center coordinates from boundary
          // This is a simplified approach - in production you'd properly parse the geometry
          const weatherData = await weatherAPI.getCurrent(24.7136, 46.6753); // Riyadh coordinates as example
          setWeather(weatherData);
        } catch (error) {
          console.error("Failed to load weather:", error);
        }
      }
    } catch (error: any) {
      toast.error(error.message || "فشل تحميل بيانات الحقل");
    } finally {
      setLoading(false);
    }
  }

  async function handleFetchImages() {
    if (!field) return;
    
    try {
      setProcessing(true);
      toast.info("جاري جلب صور الأقمار الصناعية...");
      await satelliteAPI.fetch(field.id);
      toast.success("تم جلب الصور بنجاح");
      loadFieldData();
    } catch (error: any) {
      toast.error(error.message || "فشل جلب الصور");
    } finally {
      setProcessing(false);
    }
  }

  async function handleProcessNDVI(imageId: number) {
    try {
      setProcessing(true);
      toast.info("جاري معالجة NDVI...");
      await ndviAPI.process(imageId);
      toast.success("تم معالجة NDVI بنجاح");
      loadFieldData();
    } catch (error: any) {
      toast.error(error.message || "فشل معالجة NDVI");
    } finally {
      setProcessing(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!field) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">الحقل غير موجود</h3>
          <Link href="/fields">
            <Button>العودة إلى الحقول</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/fields">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{field.name}</h1>
                <p className="text-sm text-muted-foreground">
                  المساحة: {field.area_ha?.toFixed(2) || "0"} هكتار
                </p>
              </div>
            </div>
            <nav className="flex gap-4">
              <Link href="/dashboard">
                <Button variant="ghost">لوحة التحكم</Button>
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                صور الأقمار
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{images.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                نتائج NDVI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ndviResults.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                التنبيهات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alerts.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                الطقس
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {weather?.temperature ? `${weather.temperature}°C` : "-"}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="satellite">صور الأقمار</TabsTrigger>
            <TabsTrigger value="ndvi">تحليل NDVI</TabsTrigger>
            <TabsTrigger value="alerts">التنبيهات</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>معلومات الحقل</CardTitle>
                <CardDescription>البيانات الأساسية للحقل</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">الاسم</p>
                    <p className="text-lg">{field.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">المساحة</p>
                    <p className="text-lg">{field.area_ha?.toFixed(2)} هكتار</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {weather && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="h-5 w-5" />
                    الطقس الحالي
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">درجة الحرارة</p>
                      <p className="text-2xl font-bold">{weather.temperature}°C</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">الرطوبة</p>
                      <p className="text-2xl font-bold">{weather.humidity}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">سرعة الرياح</p>
                      <p className="text-2xl font-bold">{weather.wind_speed} م/ث</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">الأمطار</p>
                      <p className="text-2xl font-bold">{weather.precipitation} مم</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="satellite" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">صور الأقمار الصناعية</h3>
              <Button onClick={handleFetchImages} disabled={processing}>
                <Download className="ml-2 h-4 w-4" />
                جلب صور جديدة
              </Button>
            </div>

            {images.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Satellite className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">لا توجد صور</h3>
                  <p className="text-muted-foreground mb-4">
                    اضغط على "جلب صور جديدة" لتحميل صور من Sentinel-2
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {images.map((image) => (
                  <Card key={image.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">
                            {new Date(image.captured_at).toLocaleDateString('ar-SA')}
                          </CardTitle>
                          <CardDescription>
                            الغطاء السحابي: {image.cloud_percent?.toFixed(1)}%
                          </CardDescription>
                        </div>
                        <Badge variant={image.cloud_percent < 20 ? "default" : "secondary"}>
                          {image.source}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        onClick={() => handleProcessNDVI(image.id)}
                        disabled={processing}
                        className="w-full"
                      >
                        <TrendingUp className="ml-2 h-4 w-4" />
                        معالجة NDVI
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="ndvi" className="space-y-4">
            <h3 className="text-lg font-semibold">نتائج تحليل NDVI</h3>

            {ndviResults.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <TrendingUp className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">لا توجد نتائج</h3>
                  <p className="text-muted-foreground">
                    قم بمعالجة صور الأقمار الصناعية للحصول على نتائج NDVI
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ndviResults.map((result) => (
                  <Card key={result.id}>
                    <CardHeader>
                      <CardTitle className="text-base">
                        نتيجة NDVI #{result.id}
                      </CardTitle>
                      <CardDescription>
                        {new Date(result.processed_at).toLocaleDateString('ar-SA')}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">المتوسط</p>
                          <p className="font-semibold">{result.mean_ndvi?.toFixed(3)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">الأدنى</p>
                          <p className="font-semibold">{result.min_ndvi?.toFixed(3)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">الأعلى</p>
                          <p className="font-semibold">{result.max_ndvi?.toFixed(3)}</p>
                        </div>
                      </div>
                      {result.ndvi_png_path && (
                        <Button variant="outline" className="w-full" asChild>
                          <a href={`http://localhost:8000${result.ndvi_png_path}`} target="_blank" rel="noopener noreferrer">
                            عرض الخريطة
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <h3 className="text-lg font-semibold">التنبيهات</h3>

            {alerts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Bell className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">لا توجد تنبيهات</h3>
                  <p className="text-muted-foreground">
                    سيتم إنشاء تنبيهات تلقائياً عند اكتشاف تغيرات في NDVI
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <Card key={alert.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{alert.type}</CardTitle>
                          <CardDescription>
                            {new Date(alert.created_at).toLocaleDateString('ar-SA')}
                          </CardDescription>
                        </div>
                        <Badge 
                          variant={
                            alert.severity === 'high' ? 'destructive' : 
                            alert.severity === 'medium' ? 'default' : 
                            'secondary'
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{alert.message}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
