# إعدادات Cloudflare — السيوفي للدواجن

تم إنشاء موارد المشروع مسبقًا على حساب Cloudflare **أحمد** وربطها في `wrangler.toml`:

- Worker: `alsyoufi-poultry`
- D1: `alsyoufi-poultry-db`
- KV: `alsyoufi-poultry-media`
- Migration `0001_core_schema.sql` تم تطبيقها على قاعدة الإنتاج وتسجيلها في `d1_migrations`.

## النشر من GitHub

1. افتح Cloudflare Dashboard وسجّل الدخول إلى حساب **أحمد**.
2. افتح **Workers & Pages** ثم **Create** ثم **Import a repository**.
3. اختر مستودع `abdelrhmanebrheem1-pixel/lsyoufi-poultry`.
4. اجعل مجلد المشروع الجذر `/`، وأمر البناء/النشر `npm run deploy`، واترك ملف الإعدادات `wrangler.toml` هو مصدر إعدادات Worker.
5. قبل إكمال النشر، أضف Secret باسم `ADMIN_SETUP_TOKEN` من إعدادات Worker. استخدم قيمة عشوائية طويلة لا تقل عن 32 حرفًا، ولا تضعها في GitHub أو داخل الملفات.
6. أكمل النشر وانتظر نجاحه، ثم افتح رابط `workers.dev` الناتج وأضف `/admin/`.

## إعداد أول مدير

في أول زيارة إلى `/admin/` ستظهر شاشة الإعداد الأول. أدخل قيمة `ADMIN_SETUP_TOKEN` نفسها التي أضفتها كـ Secret، ثم اختر اسم مستخدم وكلمة مرور قوية (10 أحرف على الأقل). هذه الخطوة تتم مرة واحدة فقط.

## ملاحظات

- لا تنشئ قاعدة D1 أو KV جديدة؛ الموارد الحالية مربوطة بالفعل في `wrangler.toml`.
- لا تعِد تطبيق migration الأولى يدويًا؛ تم تطبيقها على قاعدة الإنتاج وتسجيلها.
- أي Migration جديدة تضاف إلى `migrations/` برقم متتابع، ثم تنفذ:
  `npm run db:migrate:remote`.
- لا تضع أسرارًا أو كلمات مرور في المستودع.
