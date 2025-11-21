import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Sprout, Plus, MapPin } from "lucide-react";
import { Link } from "wouter";
import { farmsAPI } from "@/lib/api";
import { toast } from "sonner";

export default function Farms() {
  const [farms, setFarms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    owner_name: "",
    location: "",
  });

  useEffect(() => {
    loadFarms();
  }, []);

  async function loadFarms() {
    try {
      setLoading(true);
      const data = await farmsAPI.getAll();
      setFarms(data);
    } catch (error: any) {
      toast.error(error.message || "فشل تحميل المزارع");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("الرجاء إدخال اسم المزرعة");
      return;
    }

    try {
      await farmsAPI.create(formData);
      toast.success("تم إضافة المزرعة بنجاح");
      setDialogOpen(false);
      setFormData({ name: "", owner_name: "", location: "" });
      loadFarms();
    } catch (error: any) {
      toast.error(error.message || "فشل إضافة المزرعة");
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
              <p className="text-sm text-muted-foreground">إدارة المزارع</p>
            </div>
            <nav className="flex gap-4">
              <Link href="/dashboard">
                <Button variant="ghost">لوحة التحكم</Button>
              </Link>
              <Link href="/farms">
                <Button variant="default">المزارع</Button>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">المزارع</h2>
            <p className="text-muted-foreground">إدارة جميع المزارع في النظام</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="ml-2 h-4 w-4" />
                إضافة مزرعة
              </Button>
            </DialogTrigger>
            <DialogContent>
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>إضافة مزرعة جديدة</DialogTitle>
                  <DialogDescription>
                    أدخل معلومات المزرعة الجديدة
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">اسم المزرعة *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="مزرعة الأمل"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="owner">اسم المالك</Label>
                    <Input
                      id="owner"
                      value={formData.owner_name}
                      onChange={(e) =>
                        setFormData({ ...formData, owner_name: e.target.value })
                      }
                      placeholder="أحمد محمد"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="location">الموقع</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="الرياض، المملكة العربية السعودية"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">إضافة</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Farms Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">جاري التحميل...</p>
          </div>
        ) : farms.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Sprout className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">لا توجد مزارع</h3>
              <p className="text-muted-foreground mb-4">
                ابدأ بإضافة مزرعة جديدة للنظام
              </p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="ml-2 h-4 w-4" />
                إضافة مزرعة
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farms.map((farm) => (
              <Link key={farm.id} href={`/fields?farm_id=${farm.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-50">
                          <Sprout className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{farm.name}</CardTitle>
                          {farm.owner_name && (
                            <CardDescription className="mt-1">
                              المالك: {farm.owner_name}
                            </CardDescription>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  {farm.location && (
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {farm.location}
                      </div>
                    </CardContent>
                  )}
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
