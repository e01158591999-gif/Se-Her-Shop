# متجر السيدات (RTL Arabic Shop)

موقع استاتيكي جاهز للنشر على GitHub Pages.
- يدعم RTL والعربية.
- أقسام رئيسية + هيرو + بطاقات سريعة + شبكة منتجات.
- صفحة منتج ديناميكية عبر `product.html?id=P001`.
- سلة بسيطة عبر LocalStorage.
- أزرار تواصل واتساب/اتصال ثابتة.

## ملفات المشروع
- `index.html`
- `product.html`
- `styles.css`
- `app.js`

## طريقة الرفع على GitHub Pages
1. اعمل حساب على GitHub (لو ما عندكش).
2. اعمل Repository جديد وسميه مثلاً: `ladies-shop` واجعله **Public**.
3. حمّل ملفات المشروع الأربعة.
4. روح لإعدادات الريبو: **Settings → Pages**.
5. من **Build and deployment** اختر **Deploy from a branch**.
6. اختر الفرع `main` والمجلد `/root` واضغط **Save**.
7. خلال دقيقة هتلاقي رابط بالشكل:
   `https://USERNAME.github.io/ladies-shop/`
8. عدّل رقم الواتساب في الروابط داخل `index.html` و `product.html` و `app.js`.

## تخصيص الأقسام
- تقدر تغيّر التصنيفات والمنتجات من داخل مصفوفة `PRODUCTS` بملف `app.js`.
- لتصفية المنتجات حسب قسم سريع، اضغط على بطاقة القسم أو روابط القايمة.

بالتوفيق 🌸
