# Node.js Backend Task

مشروع اختبار Backend مبني باستخدام **Node.js** و**Express.js** و**MongoDB**، مع **Socket.IO** و**Redis** لتتبع الطلبات وموقع السائق لحظياً.

## متطلبات التشغيل

- Node.js `>= 26.13.1`
- npm `>= 11.20.0`
- Code editor
- MongoDB محلي (يعمل كـ replica set، انظر قسم المشاكل)
- Docker Desktop (لتشغيل Redis)

## ما نحتاج إلى تنزيله

من Docker Desktop نحتاج إلى تنزيل **Redis image** وتشغيلها على المنفذ `6379`:

```bash
docker run -d --name redis -p 6379:6379 redis:7
```

## تشغيل المشروع

1. `npm install`
2. تشغيل Redis من Docker Desktop (أو بالأمر أعلاه)
3. `npm run seed`
4. `npm run dev`

## المشاكل المحتملة (حسب جهاز الحاسوب)

### خطأ Transaction

```json
{
  "success": false,
  "message": "Transaction numbers are only allowed on a replica set member or mongos"
}
```

السبب: استخدام Transaction من Mongoose يتطلب أن يعمل MongoDB كـ replica set.

الحل:

1. افتح الملف:
   `C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg`
2. أضف (مع الحفاظ على المسافتين قبل `replSetName`):
   ```yaml
   replication:
     replSetName: "rs0"
   ```
3. في Windows: أعد تشغيل خدمة MongoDB من Services (أو `net stop MongoDB` ثم `net start MongoDB` من cmd كمسؤول).
4. ثبّت mongosh إن لم يكن موجوداً:
   ```bash
   npm install -g mongosh
   ```
5. هيّئ الـ replica set (مرة واحدة فقط):
   ```bash
   mongosh
   rs.initiate()
   ```
## شرح المشروع (خطوات الاختبار عبر Postman)

1. أنشئ حساب **customer** من Create Customer، وضع الـ token في المتغير `token`.
2. حدّد موقع العميل من **Update Location** في مجلد customer.
3. أنشئ حساب **سائق** من مجلد drivers، وضع الـ token في المتغير `driverToken`، وحدّد موقعه بنفس الطريقة.
4. من مجلد customers استخدم **Find Nearest Drivers** (يعتمد على موقع العميل الحالي).
5. أنشئ طلباً من مجلد orders وانسخ الـ `_id` الخاص به.
6. افتح terminal جديداً ونفّذ (استبدل `order_id` بالـ id المنسوخ):
   ```bash
   node socket_io_test.js user-1 order_id
   ```
7. ضع الـ id في المتغير `orderId` في Postman.
8. نفّذ **Accept Order**.
9. من مجلد drivers نفّذ **Update Driver Location For Orders** وغيّر الإحداثيات كما تريد. تتبّع الأحداث (`order_accepted`, `driver_location_update`, `order_completed`) في terminal الـ client.
10. استخدم **Get Single Order** لرؤية المسار المخزّن مؤقتاً.
11. نفّذ **Complete Order** لإنهاء الرحلة وحفظ المسار (polyline).
12. أعد **Get Single Order** لرؤية المسار المحفوظ نهائياً.

## ملاحظات

- ترتيب الإحداثيات المخزّنة هو GeoJSON: `[lng, lat]`.
- يُبثّ موقع السائق فقط عندما تكون حالة الطلب `driver_accepted`.
- شغّل الـ client (الخطوة 6) **قبل** Accept Order حتى يستلم الأحداث.
