# سهول - واجهة الويب 🌾

<div align="center">

![Sahool Logo](https://img.shields.io/badge/سهول-نظام_المراقبة_الزراعية-green?style=for-the-badge)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/Tests-25_passing-success?style=flat)](https://vitest.dev)

**نظام متكامل لمراقبة وتحليل الأراضي الزراعية باستخدام صور الأقمار الصناعية Sentinel-2**

[المشروع الكامل](https://github.com/kafaat/sahool-web) • [Backend API](https://github.com/kafaat) • [التوثيق](#-المميزات)

</div>

---

## 📋 نظرة عامة

**سهول** هو نظام ويب متقدم لمراقبة الأراضي الزراعية باستخدام تقنيات الاستشعار عن بعد والذكاء الاصطناعي. يوفر النظام واجهة مستخدم حديثة وسهلة الاستخدام لإدارة المزارع والحقول، وتحليل صور الأقمار الصناعية، وحساب مؤشر الغطاء النباتي (NDVI)، وتوليد تقارير تفصيلية.

## ✨ المميزات

### 🏡 إدارة المزارع والحقول
- إضافة وإدارة المزارع مع معلومات المالك والموقع
- تتبع الحقول الزراعية مع حساب المساحات تلقائياً
- واجهة سهلة لعرض وتنظيم البيانات

### 🛰️ صور الأقمار الصناعية
- جلب صور Sentinel-2 عالية الدقة تلقائياً
- معالجة الصور باستخدام تقنيات متقدمة
- عرض الصور مع معلومات الغطاء السحابي والتاريخ

### 📊 تحليل NDVI
- حساب مؤشر الغطاء النباتي (NDVI) للحقول
- عرض نتائج التحليل مع الإحصائيات (المتوسط، الأدنى، الأعلى)
- رسوم بيانية للتغيرات الزمنية
- خرائط حرارية ملونة لتوزيع NDVI

### 🔔 التنبيهات الذكية
- تنبيهات تلقائية عند اكتشاف تغيرات في صحة المحاصيل
- تصنيف التنبيهات حسب الأولوية (عالية، متوسطة، منخفضة)
- عرض مفصل لكل تنبيه مع التوصيات

### 🌤️ بيانات الطقس
- عرض الطقس الحالي للحقول
- توقعات الطقس اليومية
- بيانات تاريخية للطقس

### 📈 التقارير والتحليلات
- تقارير أسبوعية شاملة
- رسوم بيانية تفاعلية
- تصدير التقارير بصيغة PDF

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 19** - مكتبة واجهة المستخدم
- **TypeScript** - لغة البرمجة
- **Vite** - أداة البناء
- **Tailwind CSS 4** - إطار عمل CSS
- **shadcn/ui** - مكتبة المكونات
- **Wouter** - التنقل بين الصفحات
- **Lucide React** - الأيقونات

### Testing
- **Vitest** - إطار عمل الاختبارات
- **Testing Library** - اختبار المكونات
- **25 اختبار** (9 smoke tests + 16 unit tests)

### Development Tools
- **ESLint** - فحص الكود
- **TypeScript** - فحص الأنواع
- **pnpm** - إدارة الحزم

## 🚀 التثبيت والتشغيل

### المتطلبات الأساسية
- Node.js 22+
- pnpm 10+

### خطوات التثبيت

1. **استنساخ المستودع**
```bash
git clone https://github.com/kafaat/sahool-web.git
cd sahool-web
```

2. **تثبيت التبعيات**
```bash
pnpm install
```

3. **إعداد متغيرات البيئة**
```bash
# إنشاء ملف .env
echo "VITE_API_URL=http://localhost:8000" > .env
```

4. **تشغيل المشروع**
```bash
# وضع التطوير
pnpm dev

# الوصول إلى التطبيق على http://localhost:3000
```

### البناء للإنتاج

```bash
# بناء المشروع
pnpm build

# معاينة البناء
pnpm preview
```

## 🧪 الاختبارات

```bash
# تشغيل جميع الاختبارات
pnpm test

# تشغيل الاختبارات مرة واحدة
pnpm test:run

# تشغيل الاختبارات مع واجهة UI
pnpm test:ui
```

### نتائج الاختبارات
- ✅ **9 Smoke Tests** - التحقق من عرض الصفحات بدون أخطاء
- ✅ **16 Unit Tests** - اختبار خدمة API ومعالجة الأخطاء
- **إجمالي: 25/25 نجح** ✨

## 📁 بنية المشروع

```
sahool_web/
├── client/                  # Frontend application
│   ├── src/
│   │   ├── pages/          # صفحات التطبيق
│   │   │   ├── Home.tsx           # الصفحة الرئيسية
│   │   │   ├── Dashboard.tsx     # لوحة التحكم
│   │   │   ├── Farms.tsx          # إدارة المزارع
│   │   │   ├── Fields.tsx         # إدارة الحقول
│   │   │   └── FieldDetail.tsx    # تفاصيل الحقل
│   │   ├── components/     # المكونات القابلة لإعادة الاستخدام
│   │   │   └── ui/                # مكونات shadcn/ui
│   │   ├── lib/            # المكتبات والأدوات
│   │   │   └── api.ts             # خدمة API
│   │   ├── contexts/       # React contexts
│   │   ├── __tests__/      # الاختبارات
│   │   │   ├── smoke.test.tsx     # اختبارات Smoke
│   │   │   └── api.test.ts        # اختبارات API
│   │   └── App.tsx         # المكون الرئيسي
│   └── public/             # الملفات الثابتة
├── vitest.config.ts        # إعدادات Vitest
├── tailwind.config.ts      # إعدادات Tailwind
├── package.json
└── README.md
```

## 🎨 التصميم

تم تصميم الواجهة بنمط **Farmonaut/John Deere** الزراعي مع:
- نظام ألوان أخضر زراعي (OKLCH)
- تصميم متجاوب لجميع الأجهزة
- دعم الوضع الفاتح والداكن
- واجهة عربية كاملة (RTL)

## 🔗 التكامل مع Backend

يتطلب المشروع Backend API منفصل. للحصول على Backend:

```bash
# استنساخ مشروع Backend
git clone https://github.com/kafaat/sahool-backend.git

# اتبع تعليمات التثبيت في README الخاص بـ Backend
```

### API Endpoints المستخدمة

- `GET /farms/` - قائمة المزارع
- `POST /farms/` - إضافة مزرعة
- `GET /fields/` - قائمة الحقول
- `GET /fields/{id}` - تفاصيل حقل
- `POST /satellite/images/fetch` - جلب صور الأقمار
- `POST /satellite/ndvi/process` - معالجة NDVI
- `GET /weather/current` - الطقس الحالي
- `GET /alerts/` - التنبيهات

## 📝 المساهمة

نرحب بالمساهمات! يرجى اتباع الخطوات التالية:

1. Fork المستودع
2. إنشاء فرع للميزة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'إضافة ميزة رائعة'`)
4. Push إلى الفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 🐛 الإبلاغ عن المشاكل

إذا واجهت أي مشاكل، يرجى [فتح issue](https://github.com/kafaat/sahool-web/issues) مع:
- وصف المشكلة
- خطوات إعادة إنتاج المشكلة
- لقطات شاشة (إن أمكن)
- معلومات البيئة (المتصفح، نظام التشغيل)

## 📄 الترخيص

هذا المشروع مطور لأغراض تعليمية وبحثية.

## 👥 الفريق

- **المطور:** Manus AI
- **المالك:** [@kafaat](https://github.com/kafaat)

## 🙏 شكر وتقدير

- [Copernicus Data Space Ecosystem](https://dataspace.copernicus.eu/) - صور Sentinel-2
- [Open-Meteo](https://open-meteo.com/) - بيانات الطقس المجانية
- [shadcn/ui](https://ui.shadcn.com/) - مكتبة المكونات

---

<div align="center">

**صُنع بـ ❤️ لخدمة القطاع الزراعي**

[⬆ العودة للأعلى](#سهول---واجهة-الويب-)

</div>
