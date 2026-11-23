# تسليم الواجهات لفريق الفرونت (UI/UX → Frontend)

> 2026-11-14 · الفرع `uiux/4.1-foundation` · من: مسؤول UI/UX
> هذا الملف يشرح ما تغيّر في الواجهات، وما الذي بقي عليكم ربطه. **لم يُلمس أي ربط API أو خدمة أو منطق دخول.**

---

## 1. كيف تشغّل البروتوتايب

```bash
cd qudra-final
npm install
npm run dev
```

ثم افتح `http://127.0.0.1:5173`.

- **التبديل بين الشركة والفرد:** من قائمة الحساب (الصورة أعلى الشاشة)، اختر «شركة» أو «مهندس». الحساب يبدأ كشركة.
- **نسخة جاهزة بلا تثبيت:** ملف `qudra-prototype.zip` (انظر القسم 7).

---

## 2. القصة الذهبية (المسار الذي تُعرض به المنصة)

عالم تجريبي واحد في كل الصفحات، حتى تبقى الأرقام والأسماء متسقة:

- **الشركة:** شركة المنارة التقنية.
- **المشكلة:** «منصة جامعية للمواد والمواعيد».
- **المرشحون:** سارة المنصوري (البطلة، وهي نفسها مستخدمة حساب الفرد)، محمد، ماجد. ومن خارج القائمة: ريم، سارة العتيبي.

**رحلة الشركة:**
الرئيسية `/company` ← مشكلة جديدة `/problem/new` ← التحليل `/problem/analysis` ← المرشحون `/problem/candidates` ← الفريق `/company/team-builder` ← ملف مرشح `/company/candidates/sara` ← إيصال دليل `/evidence/:id`

**رحلة الفرد:**
الرئيسية `/home` ← ملفي `/profile/master` ← تعلّم `/next/overview` ← الفرص `/opportunities/m17` ← مشاريعي `/workspace/m21` ← المجتمع `/community/overview`

---

## 3. خريطة الصفحات ومصدر بياناتها

«تجريبي» تعني أن البيانات من ملف ثابت وتحتاج ربطاً. «حقيقي» تعني أن الصفحة تستخدم خدمة موجودة أصلاً ولم نغيّرها.

### الشركة

| الصفحة | المسار | الملف | البيانات |
|---|---|---|---|
| الرئيسية | `/company` | `pages/company/CompanyHomePage.tsx` | تجريبي: `problemDemo.ts` |
| مشاكلي | `/problem/m15` | `pages/problem/m15/M15OverviewPage.tsx` | **حقيقي:** `ProblemsService` |
| مشكلة جديدة / تعديل | `/problem/new` (`?edit=1`) | `pages/company/ProblemCreationPage.tsx` | كما كان |
| تحليل المشكلة (القدرات) | `/problem/analysis` | `pages/company/ProblemAnalysisPage.tsx` | تجريبي |
| مرشحو المشكلة | `/problem/candidates` | `pages/company/ProblemCandidateResultsPage.tsx` | تجريبي |
| بناء الفريق | `/company/team-builder` | `pages/company/TeamBuilderPage.tsx` | تجريبي |
| دليل المرشحين | `/company/candidates` | `pages/company/CandidateResultsPage.tsx` | تجريبي |
| ملف مرشح | `/company/candidates/:id` | `pages/company/CandidateDetailCompanyPage.tsx` | تجريبي (يقرأ بالـ id) |
| دعوة مرشح | `/company/invite/:id` | `pages/company/InviteCandidatePage.tsx` | تجريبي |
| ملف الشركة | `/organization` | `pages/organization/OrganizationDashboardPage.tsx` | تجريبي |

### الفرد

| الصفحة | المسار | الملف | البيانات |
|---|---|---|---|
| الرئيسية | `/home` | `pages/home/TalentHome.tsx` (عبر `HomePage`) | **حقيقي:** `MasterProfileService` + `NEXT_GAP` تجريبي |
| ملفي | `/profile/master` | `pages/profile/master/MasterProfilePage.tsx` | **حقيقي:** `MasterProfileService` + إيصالات تجريبية |
| إيصال دليل | `/evidence/:id` | `pages/evidence/EvidenceReceipt.tsx` | تجريبي: `RECEIPTS` |
| تعلّم | `/next/overview` | `pages/next/m09/M09OverviewPage.tsx` | تجريبي: `learnDemo.ts` |
| الفرص | `/opportunities/m17` | `pages/opportunities/m17/M17OverviewPage.tsx` | تجريبي: `opportunitiesDemo.ts` |
| تفاصيل فرصة | `/opportunities/m17/:id` | `OpportunityDetail.tsx` (من `M17DetailsPage`) | تجريبي، ويرجع للقديم إن لم يجد الـ id |
| مشاريعي | `/workspace/m21` | `pages/workspace/m21/M21OverviewPage.tsx` | تجريبي: `projectsDemo.ts` (حسب الدور) |
| المجتمع | `/community/overview` | `pages/community/m23/M23OverviewPage.tsx` | تجريبي: `communityDemo.ts` |

### مشترك

| الصفحة | المسار | ملاحظات |
|---|---|---|
| الهبوط | `/` | `pages/landing/LandingPage.tsx` |
| التسجيل والدخول | `/signup`، `/login` | عمودان + `AuthPitch.tsx`. **منطق `AuthService` لم يتغيّر.** |
| الإعدادات | `/settings/overview` | المظهر يعمل فعلاً (`useTheme`). المفاتيح والخصوصية حالة محلية فقط. |
| غير موجودة | أي رابط خاطئ | `pages/system/NotFoundPage.tsx` |

---

## 4. ملفات البيانات التجريبية (هذه التي تُستبدل بالـ API)

| الملف | ما فيه | يُستبدل بـ |
|---|---|---|
| `components/domain/problemDemo.ts` | الشركة، المشكلة، القدرات بأوزانها، المرشحون وحالة كل قدرة، `RECEIPTS`، `NEXT_GAP`، ودوال `teamCoverage` و`problemCoverage` و`hueFor` | استجابة تحليل المشكلة + المطابقة + الأدلة |
| `pages/next/learnDemo.ts` | الكورسات وأي فجوة يسدّها كل كورس | خدمة التعلّم |
| `pages/opportunities/opportunitiesDemo.ts` | الفرص ونسبة المطابقة والقدرات الناقصة | خدمة الفرص |
| `pages/workspace/projectsDemo.ts` | المشروع النشط، المهام، ما ينتظر المراجعة، السابق | خدمة مساحة العمل |
| `pages/community/communityDemo.ts` | المنشورات والمتصدرون | خدمة المجتمع |

**نصيحة:** الدوال `teamCoverage` و`problemCoverage` و`hueFor` منطق عرض، أبقوها في الفرونت حتى بعد الربط.

---

## 5. نقاط الربط المطلوبة منكم

1. **شاشة التحليل (`ProcessOverlay`)**: مرّروا `pending={true}` ما دام الطلب لم يرجع. الشاشة تتقدم حتى آخر خطوة وتنتظر، ثم تستدعي `onComplete` حين يصير `pending` خطأ.
2. **الإرسال إلى شخص آخر** (الدعوة، إرسال الفريق، التقديم على فرصة): كلها بثلاث مراحل: معاينة ← تأكيد ← 10 ثوانٍ للتراجع. **استدعوا الـ API بعد انتهاء مهلة التراجع، لا عند الضغط.**
3. **الإعدادات**: مفاتيح الإشعارات وخيار «من يرى ملفي» حالة محلية، تحتاج حفظاً.
4. **دليل المرشحين وملف المرشح**: يقرآن من `PROBLEM_DEMO` بالـ id. اربطوهما بخدمة المرشحين.
5. **ملف الشركة** و**رئيسية الشركة**: أرقام وصفوف تجريبية.

---

## 6. قواعد التصميم (لا تكسروها عند الربط)

- **الأصفر `#FFC107` للفعل فقط.** لون الفجوة `--gap: #E0A300`. لا تستعملوا الأصفر لحالة أو تمييز.
- **زر أساسي واحد ممتلئ لكل شاشة.** الأزرار داخل الصفوف `.btn.sm` أو `ghost`. وبحد أقصى فعلان لكل بطاقة.
- **سطح قوي واحد لكل شاشة**: الكتلة الخضراء الداكنة `#0B3332`.
- **شريط الإثبات `ProofStrip`**: مثبت (أخضر ممتلئ) / مُدّعى (مخطّط) / فجوة (كهرماني متقطع). مرّروا الأوزان الحقيقية.
- **الخط:** Roboto + Noto Sans Arabic، والأرقام لاتينية (`ar-u-nu-latn`).
- **العربية:** بلا `letter-spacing` ولا `uppercase`. أسماء القدرات اللاتينية داخل `<bdi dir="ltr">`. صيغة المثنى عبر `countOf` (في `TeamBuilderPage.tsx`). صياغة محايدة للجنس.
- **الحركة:** كل الحركات تحترم `prefers-reduced-motion`.
- **العرض:** جُرّبت كل صفحة على 1366 و1024 و375، وفي الوضع الداكن، بلا تمرير أفقي.

التفاصيل الكاملة: `DECISIONS.md` (019–023) و`docs/ui-ux/SCREEN_REDESIGN_PROMPT.md`.

---

## 7. مكوّنات جديدة يمكن إعادة استخدامها

| المكوّن | المكان | الاستخدام |
|---|---|---|
| `ProofStrip` | `components/domain/` | شريط الإثبات (`lg`/`sm`، `legend`، `href` أو `onSelect` لكل جزء) |
| `ProblemShell` | `components/domain/` | تبويبات المشكلة: الوصف، القدرات، المرشحون، الفريق، المشروع |
| `Tabs` | `components/patterns/` | تبويبات بالمسار (`href`) أو داخل الصفحة (`tablist`) |
| `PageHeader` | `components/patterns/` | عنوان الصفحة مع `back` |
| `CountUp` | `components/ui/` | عدّاد أرقام متحرك |
| `ProcessOverlay` | `components/overlays/` | شاشة «جارٍ التحليل» (portal) |
| `RedirectTo` | `components/layout/` | تحويل مسار قديم مع الحفاظ على `:id` |

---

## 8. مسارات قديمة صارت تحويلاً

`/candidates` و`/candidates/:id` و`/compare` و`/profile` و`/opportunities`، و`/home` لحساب الشركة: كلها تحوّل للصفحات الجديدة.
لم تُحذف أي صفحة. لم نلمس `/problem` و`/problem/create` لأن فيهما منطقاً وخدمات.

---

## 9. ما لم يُنجز بعد (UI/UX)

- لوحة مهام المشروع النشط من الداخل (`/workspace/m21/:id`).
- مسار مراجعة التسليم وقبوله (حيث يتحول العمل إلى دليل).

---

## 10. تحديث 2026-11-16: بقية الصفحات الداخلية

كلها على `components/patterns/PageKit.module.css` (استعملوه لأي صفحة جديدة بدل تنسيق يدوي).

| الصفحة | المسار | البيانات |
|---|---|---|
| صفحة المهارة | `/profile/master/:skill` | **حقيقي:** `CapabilitiesService` + احتياط من `MasterProfileService` |
| جواز القدرات | `/passport` | **حقيقي:** `ProfileEditorService`. الأرقام 88% والعوامل الأربعة ثابتة في الصفحة |
| مصادر الأدلة | `/profile/sources` | تجريبي داخل الصفحة (`SOURCES`) |
| الكورس | `/learn/details?course=id` | تجريبي: `learnDemo.ts`. التقدّم حالة محلية |
| المنشور | `/community/details?post=id` | تجريبي: `communityDemo.ts` + ردود داخل الصفحة |
| مقارنة المرشحين | `/company/compare?a=&b=` | تجريبي: `problemDemo.ts` |
| أعضاء الشركة | `/organization/members` | تجريبي داخل الصفحة. **الدعوة تُستدعى بعد مهلة التراجع** |
| توثيق الشركة | `/organization/verification` | حالة محلية |
| الخصوصية | `/privacy/m25` | **حقيقي:** `PrivacyService` |
| الفوترة | `/settings/details` | تجريبي داخل الصفحة |
| ساحة التحدي | `/challenges` | **حقيقي:** `ChallengesService` |

**تحويلات جديدة:** `/teams/m20/create`، `/organization/profile`، `/problems/:id/match`، `/problems/match`، `/problems/match-report`.

**مطلوب من الباك:** السماح لأصل التطوير في CORS، وتوحيد مصدر بيانات المستخدم (`ProfileEditorService` مقابل `MasterProfileService`).
