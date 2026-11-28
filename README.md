# كود دكتور — Code Doctor

موقع بيساعد المبتدئين في البرمجة يفهموا رسائل الأخطاء بالعربي، ويعرفوا يصلّحوها، بدل ما يفضلوا يدوّروا ساعات على جوجل.

## المميزات

- **Error Explainer**: المستخدم يلصق رسالة الخطأ، والموقع يشرحها بلغة بسيطة.
- **Fix Suggestions**: أسباب المشكلة والحلول خطوة بخطوة.
- **Code Examples**: كود غلط وكود صح جنب بعض، مع زر نسخ.
- **Learning Roadmap**: مسار تعليمي من الصفر لأول مشروع، مع شريط تقدم بيتحفظ.
- **Saved Errors**: المستخدم يحفظ الأخطاء اللي قابلته ويرجع لها.
- **Dark Mode**: وضع ليلي افتراضي، وزر تبديل للوضع النهاري.

المكتبة فيها 30 خطأ شائع في JavaScript و Python و HTML/CSS.

## هيكل المشروع

```
code-doctor/
├── index.html                    الصفحة الرئيسية
├── styles.css                    كل التنسيقات (متغيرات ألوان + وضع ليلي/نهاري)
├── data.js                       قاعدة المعرفة: الأخطاء + خطة التعلم
├── app.js                        منطق الموقع (البحث في الأخطاء، العرض، الحفظ)
├── code-doctor-standalone.html   نسخة كل حاجة في ملف واحد (تشتغل من غير سيرفر)
└── README.md
```

## التشغيل محلياً

الموقع بيستخدم `type="module"`، فلازم يشتغل من سيرفر مش بفتح الملف مباشرة.

**بـ VS Code:** ثبّت إضافة **Live Server** واضغط "Go Live".

**أو بـ Python:**

```bash
python -m http.server 8000
```

بعدها افتح: `http://localhost:8000`

ولو عايز تفتحه بضغطة دبل كليك من غير سيرفر، استخدم `code-doctor-standalone.html`.

## النشر على GitHub Pages

1. اعمل repository جديد باسم `code-doctor`.
2. ارفع الملفات:
   ```bash
   git init
   git add .
   git commit -m "first version of code doctor"
   git branch -M main
   git remote add origin https://github.com/USERNAME/code-doctor.git
   git push -u origin main
   ```
3. من الـ repository: **Settings → Pages**.
4. اختار **Source: Deploy from a branch**، و**Branch: main / (root)**، واضغط **Save**.
5. بعد دقيقة أو دقيقتين الموقع هيبقى على:
   `https://USERNAME.github.io/code-doctor/`

## إضافة خطأ جديد

افتح `assets/data.js` وضيف عنصر في مصفوفة `ERRORS`:

```js
{
  id: 'js-my-error',
  lang: 'javascript',          // javascript | python | web
  title: 'اسم الخطأ بالعربي',
  signature: 'TypeError: ...',
  patterns: [/نص-من-رسالة-الخطأ/i],
  keywords: ['كلمة'],
  simple: 'الشرح ببساطة',
  causes: ['سبب 1', 'سبب 2'],
  fixes: ['حل 1', 'حل 2'],
  bad: ['كود غلط'],
  good: ['كود صح'],
  tip: 'نصيحة سريعة'
}
```

مش لازم تعيد بناء أي حاجة، الموقع بيقرأ الملف ده مباشرة.

## أفكار للتطوير

- ربط الموقع بـ API لموديل لغوي عشان يشرح أي خطأ مش موجود في المكتبة.
- تسجيل الدخول ومزامنة الأخطاء المحفوظة بين الأجهزة.
- نسخة إنجليزي بجانب العربي.
- إضافة أخطاء React و Node.js و SQL.
- شرح أي خطأ مش في المكتبة بموديل ذكاء اصطناعي (عن طريق خدمة صغيرة، من غير مفتاح في المتصفح).

## الترخيص

MIT — استخدمه وطوّره براحتك.
