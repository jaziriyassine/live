# مشغّل البث

صفحة HLS ثابتة. أضف فقط محتوى تملك حق بثه.

## إضافة قناة (data/channels.json)

```json
[
  { "name": "اسم القناة", "sources": ["رابط m3u8", "رابط احتياطي"] }
]
```

## التشغيل محلياً
`python3 -m http.server` ثم افتح http://localhost:8000
(لا تعمل بفتح الملف مباشرة).

## النشر على GitHub Pages
1. أنشئ مستودعاً جديداً وارفع محتويات المجلد.
2. Settings ← Pages ← Deploy from a branch ← main ← /(root).

يجب أن تكون الروابط HTTPS وتسمح بـ CORS.
