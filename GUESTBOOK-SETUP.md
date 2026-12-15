# تشغيل قسم "كلمة من أصحابي وعملائي" على الاستضافة (Vercel وغيرها)

الموقع ملفات ثابتة ومفيش سيرفر، فالكلمات بتتخزن في Firebase Firestore (مجاني للاستخدام ده).
الزائر بيكتب، والكلمة بتتحفظ "منتظرة"، ومش بتظهر في الموقع غير لما إنت توافق عليها.

## الخطوات (حوالي 10 دقايق)
1. افتح https://console.firebase.google.com واعمل Project جديد (اسم أي حاجة، وقفّل Google Analytics).
2. من القايمة: Build ← Firestore Database ← Create database ← Start in production mode ← اختار أقرب منطقة.
3. من تبويب Rules ألصق ده بدل اللي موجود واضغط Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /reviews/{id} {
      allow read: if resource.data.approved == true;
      allow create: if request.resource.data.keys().hasOnly(['name','text','approved','createdAt'])
                    && request.resource.data.approved == false
                    && request.resource.data.name is string && request.resource.data.name.size() <= 40
                    && request.resource.data.text is string && request.resource.data.text.size() <= 400;
      allow update, delete: if false;
    }
  }
}
```
4. من Project settings (أيقونة الترس) ← General ← Your apps ← أيقونة `</>` (Web) ← سجّل التطبيق. هتشوف `apiKey` و `projectId`.
5. افتح `content/profile.js` وحط القيمتين:
   `guestbook: { firebase: { projectId: "اسم-المشروع", apiKey: "AIza..." } },`
   (الـ apiKey ده مش سر، ومعمول عشان يبقى في صفحات الموقع، والحماية في الـ Rules اللي فوق.)
6. ارفع على GitHub، وVercel هينشره لوحده.

## الموافقة على كلمة
افتح Firestore Database ← Data ← reviews. هتلاقي كل كلمة جديدة فيها `approved = false`. غيّرها لـ `true` وتظهر في الموقع. لو مش عايزها امسح الـ document.

ملحوظة: اللي بيتشاف في الموقع هو بس `approved = true`.
