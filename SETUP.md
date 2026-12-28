# تشغيل لوحة الأدمن

الموقع شغال من غير الخطوات دي بالمحتوى اللي في `src/data/seed.json`. الخطوات دي عشان تقدر تعدّل من `/admin`.

أسماء الأزرار في Firebase وVercel ممكن تتغير شوية. لو حاجة مش بنفس الاسم دوّر على أقرب حاجة ليها.

## 1. مشروع Firebase
1. افتح https://console.firebase.google.com واعمل مشروع جديد (الخطة المجانية كفاية).
2. **Authentication > Sign-in method**: فعّل **Email/Password** بس.
3. **Authentication > Users > Add user**: اعمل حسابك بباسورد قوي، وانسخ الـ **User UID**.
4. **Authentication > Settings > User actions**: اقفل **Enable create (sign-up)** عشان محدش يعمل حساب.
5. **Firestore Database > Create database**: اختار **Production mode**.

## 2. الـ Security Rules (أهم خطوة)
1. افتح `firestore.rules` وحط الـ UID بتاعك مكان `PASTE_YOUR_UID_HERE`.
2. انسخ الملف كله في **Firestore > Rules** ودوس **Publish**.

ليه دي الحماية الحقيقية؟ أي حد يقدر يفتح `/admin` أو يكلم قاعدة البيانات من غير موقعك أصلًا. الـ rules بتشتغل على سيرفر Google، فهي اللي بتمنعه.

| الجزء | معناه |
|---|---|
| `isOwner()` | صاحب الطلب عامل login والـ UID بتاعه هو بتاعك |
| `allow read: if isOwner() \|\| resource.data.visible == true` | الزائر يشوف الظاهر بس، وإنت تشوف الكل |
| `allow create, update` | إنت بس، ولازم يكون فيه عنوان واللينكات تبدأ بـ https |
| أي حاجة مش مكتوبة | ممنوعة تلقائيًا |

**جرّبها في Rules Playground** (من نفس صفحة الـ Rules):
- `create` على `/projects/test` من غير تسجيل دخول: لازم يترفض.
- `create` بـ UID عشوائي: لازم يترفض.
- `get` على `/profile/main` من غير تسجيل دخول: لازم يتقبل.

## 3. الـ Environment Variables
1. **Project settings > Your apps > Web app**: سجّل تطبيق ويب وانسخ القيم.
2. في Vercel: مشروع `portfolio` > **Settings > Environment Variables**، ضيف:
   `VITE_FIREBASE_API_KEY` و`VITE_FIREBASE_AUTH_DOMAIN` و`VITE_FIREBASE_PROJECT_ID` و`VITE_FIREBASE_APP_ID`
3. اعمل **Redeploy**.
4. للتشغيل على جهازك: انسخ `.env.example` لملف اسمه `.env` وحط نفس القيم.

القيم دي مش سرية (بتظهر في المتصفح عند أي موقع Firebase). اللي بيحمي بياناتك هو الـ rules.

## 4. أول مرة
1. افتح `/admin` وسجّل دخول.
2. تبويب **Import** > **Import seed data**. تقدر تدوسه مرتين من غير تكرار.
3. لو استخدمت دومين خاص بيك، ضيفه في **Authentication > Settings > Authorized domains**.
