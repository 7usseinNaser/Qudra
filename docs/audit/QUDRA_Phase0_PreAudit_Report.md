# QUDRA — تقرير المرحلة صفر: مراجعة ما قبل التعديل

**التاريخ:** 2026-11-30
**نطاق الفحص:** محتويات حزمة التسليم `QUDRA-team-handoff-2026-11-26` فقط، مع تحديد نسخة الأساس المتاحة محليًا. لم يُعدّل أي ملف بعد.

---

## 1. ملخص بنية المشروع

### 1.1 ما وصل في حزمة التسليم
المجلد الحالي **ليس مشروعًا كاملًا**؛ إنه حزمة ملفات معدّلة فقط:

- `QUDRA_errors_fixed.md`: تقرير الإصلاح المطلوب مراجعته (7 إصلاحات مدّعاة + قسم «ما لم يُحسم»).
- `modified-files/app/**`: 16 ملفًا خلفيًا (FastAPI: routers، services، schemas، models، AI، migrations).
- `modified-files/qudra-final/**`: 24 ملفًا أماميًا (React/TypeScript: routes، auth pages، GitHub pages، services).
- `modified-files/tests/test_auth.py`: ملف اختبار واحد.
- `modified-files/DEPLOYMENT.md` و`Dockerfile` و`main.py`.

لا يوجد في الحزمة: `requirements.txt`، `pytest.ini`، `conftest.py`، `package.json`، `alembic.ini`، باقي الـrouters/Services/Models، أو `.env`. لذلك **لا يمكن تشغيل الحزمة كما هي**.

### 1.2 النسخ الكاملة المكتشفة على الجهاز

| المسار | الحالة | الفروع/الـcommit | ملاحظات |
|---|---|---|---|
| `C:\Users\Dana\Desktop\qudra_backend` | Git repo، نظيف | `main` @ `e35dfd3779fa390a31648e488664afc4802d2e3a`، origin `7usseinNaser/Qudra.git` | كامل backend + frontend، 93 اختبارًا مُجمّعًا، 46 endpoint مسجّلًا |
| `C:\Users\Dana\Desktop\qudra_full\QUDRA_Backend_Enhanced` | لا Git | بدون branch/commit | نسخة «Enhanced»: Groq + refresh tokens + audit logs + rate limiting، **بدون أي اختبارات** |
| حزمة التسليم | لا Git | يدّعي commit `30526aa` مبنيًا على `66e35f0773...` | كلا الـcommit غير موجودين في أي مستودع محلي |

**النتيجة:** حزمة التسليم مبنية على نسخة ثالثة غير متوفرة؛ لا يوجد ملف واحد متطابق بايت-ببايت مع أي من النسختين الكاملتين. أي دمج يجب أن يتم في نسخة عمل معزولة مع توثيق التعارضات.

### 1.3 البنية حسب النسخة الكاملة (`qudra_backend`, main)
- Entry point: `app/main.py` → `uvicorn app.main:app`.
- Routers مسجّلة: health، auth، users، capabilities، projects، evidence، problems، tasks، workspace_tasks، workspaces — كلها مكرّرة تحت `/api/v1` و`/api`.
- Routers موجودة على القرص **غير مسجّلة**: challenges، gaps، opportunities (10 endpoints غير قابلة للوصول).
- AI فعلي في النسخة الكاملة: `MockAIProvider` فقط. النسخة Enhanced تضيف `GroqProvider` (`openai/gpt-oss-120b`). حزمة التسليم تضيف **Gemini** (`gemini-3.8-flash`) لمحلل المشاكل ومراجعة أدلة GitHub.
- قاعدة البيانات: 23–26 جدولًا (حسب النسخة) عبر SQLAlchemy 2.x + Alembic.
- الواجهة: React/Vite في `qudra-final/` مع `VITE_API_BASE_URL` → Render API.
- الإعدادات: عبر Environment/`.env` (لم تُقرأ أي قيم سرية؛ فُحصت الأسماء فقط).

---

## 2. الإصلاحات المدّعاة في `QUDRA_errors_fixed.md` مقابل الكود الفعلي

| # | الادّعاء | الحكم على الكود | الدليل |
|---|---|---|---|
| 1 | حقول GitHub/LinkedIn + ترحيل `m3` + API محمي للقراءة/التعديل | **موجود جزئيًا/syntax صحيح**، لكن غير قابل للتطبيق: `m3` يعتمد على `m2`، و`m2` يعتمد على `m1_merge_heads` غير الموجود في أي سلسلة Alembic محلية | `alembic/versions/m2_*.py:8`, `m3_*.py:8`; سلسلة الترحيل في كلا المشروعين تنتهي بـ `h5c6...` و`f10_workspace` |
| 2 | `/profile/sources` يصل إلى تبويب المصادر الفعلي | **موجود** في `routes.tsx` و`constants/routes.ts`، لكنه يظهر تحت MainLayout المحمي؛ لم يُختبر في المتصفح | `routes.tsx:243-248`; `routes.ts:...` |
| 3 | إزالة Demo Mode والثقة/Wهمية وجلب بيانات GitHub حقيقية | **صحيح جزئيًا**: شاشات `profile/sources/*` لا تحتوي demo/confidence، لكن `src/services/github.service.ts` ما زال يحتوي تخزين PAT في `localStorage` (`qudra_github_pat`) وطرق `/user/repos` للخاصة | `github.service.ts:6,82-119,137-152`؛ `DEPLOYMENT.md:39` يعترف بعدم وجود OAuth |
| 4 | لا تُستنتج مهارة/ملكية من GitHub | **صحيح في الواجهة الجديدة**: نصوص صريحة + لا درجة | `GitHubResultsPage.tsx:105-111`, `SourcesTab.tsx:254-256` |
| 5 | مسودة Gemini اختيارية باقتباسات مُتحقّق منها، بلا درجة | **موجود كوديًا**: `Literal[True]` كموافقة، تحقق حرفي من `excerpt`، رفض أي مصدر غير مطابق؛ لكن **لم يُختبر فعليًا** مع Gemini | `schemas/social_profile_analysis.py:7-10`; `social_profile_analysis_service.py:109-137` |
| 6 | LinkedIn مجرد رابط بلا OAuth/قراءة آلية | **صحيح صراحةً** في الوثائق والكود؛ لا يوجد أي OAuth LinkedIn في الحزمة | `CHANGELOG.md:17`, `TASKS.md:18`, `auth.service.ts` |
| 7 | تأكيد البريد + إعادة تعيين كلمة المرور | **موجود كوديًا** (رموز hash، صلاحية 24h/1h، استخدام单次)، لكن: (أ) لا اختبارات للتسليم سوى `tests/test_auth.py`، (ب) الترحيل معطول، (ج) `send_account_email` يُسقط 503 بعد إنشاء المستخدم | `auth_service.py:57-95`, `routers/auth.py:17-34`, `m2_*.py` |

### ملاحظات نقدية إضافية على الكود المُسلَّم
- `app/core/config.py:38`: `GEMINI_MODEL="gemini-3.8-flash"` — اسم صحيح حسب وثائق Google اعتبارًا من 2026، لكنه **لم يُختبر** بمفتاح حقيقي.
- `app/services/problem_analysis_service.py:77-91`: في بيئة غير production وبدون `GEMINI_API_KEY` يعود إلى `_generate_analysis()` وهو محرك كلمات مفتاحية **بنتائج ثابتة** (`Speech Processing 95`, `Backend 85`, ...) ويُمرَّر كتحليل AI عبر `ProblemAnalysisResponse`. هذا يخالف شرط «عدم عرض نتائج وهمية كأنها حقيقية» ويحتاج معالجة.
- `app/ai/gemini.py`: لا يوجد retry/backoff، ولا تمييز واضح بين 401/429/5xx، ولا حماية من prompt injection في محلل المشاكل؛ الاستجابة تمر عبر Pydantic (جيد).
- `routers/users.py:45-59`: التحديث يعتمد على `model_fields_set` (صحيح)، لكن لا يوجد حظر لتغيير الروابط من قِبل مستخدم آخر (الاعتماد على `get_current_user` يمنع ذلك).
- `schemas/user.py:55-72`: validator لـ LinkedIn يقبل أي `path[1]` (بما في ذلك `..` أو أحرف غير متوقعة) — أقل صرامة من نظيره في Frontend.
- `tests/test_auth.py`: يعتمد علىFixture `client` غير موجود في الحزمة، ويستبدل إرسال البريد بـmonkeypatch؛ لا يوجد اختبار لـ social profiles أو Gemini أو PATCH أو IDOR.

---

## 3. المشاكل التي لا تزال موجودة (_first-pass_)

| Priority | المشكلة |
|---|---|
| P0 | سلسلة Alembic مقطوعة (`m1_merge_heads` مفقود) → أي `alembic upgrade head` سيفشل؛ النشر عبر Dockerfile سيفشل قبل تشغيل التطبيق |
| P0 | مفتاح Gemini/Resend/OAuth غير متاح محليًا → لا يمكن إثبات التكامل الحقيقي؛ يُصنّف BLOCKED لا PASS |
| P1 | لا يوجد OAuth حقيقي لـ GitHub أو LinkedIn أو Google في الواجهة أو الباك؛ أزرار/مسارات OAuth غير موجودة فعليًا |
| P1 | Fallback تحليل المشاكل بالكلمات المفتاحية في dev يُنتج نتائج «AI» غير حقيقية |
| P1 | PAT ما زال قابلًا للتخزين في `localStorage` عبر `GitHubService.setToken` رغم ادّعاء الإزالة |
| P1 | 10 endpoints (challenges/gaps/opportunities) غير مسجّلة رغم وجود ملفاتها |
| P2 | لا اختبارات آلية للـsocial profiles / Gemini / migrations / IDOR / إعادة التعيين؛ الملف الوحيد المُسلَّم يعتمد على Fixture غائب |
| P2 | `/api` و`/api/v1` مكرّران لكل endpoint → سطح هجوم مضاعف ووثائق مضللة |
| P2 | CORS يسمح `allow_credentials=True` مع `*` methods/headers؛ يعتمد على allowlist origins (مقبول لكن يستوجب تدقيقًا) |
| P3 | وثائق `PROJECT_MAP.md` متضاربة (index فارغ رغم ملفات `[x]`)؛ `.env.example` للواجهة يشير إلى الرابط القديم `qudra-5tqh` بينما `DEPLOYMENT.md` يقول `qudra-platform` |

---

## 4. الملفات التي تحتاج مراجعة إضافية

- `app/main.py` (تسجيل Routers، CORS، معالجة الأخطاء، تكرار المسارات).
- `app/core/config.py`, `app/core/exceptions.py` (اتساق الإعدادات والرموز).
- `app/services/problem_analysis_service.py` و`app/ai/gemini.py` (حقيقة نتائج AI).
- `app/services/social_profile_analysis_service.py` (prompt injection، حدود، تحقق الاقتباسات).
- `app/routers/auth.py` + `app/services/auth_service.py` + `app/db/models/user.py` + migrations (سباق التسجيل، الرموز، تحويل الحسابات القديمة).
- `qudra-final/src/services/github.service.ts` (PAT)، `auth.service.ts` (تخزين JWT)، `api/client.ts` (401 handling).
- `qudra-final/src/app/router/routes.tsx` و`src/constants/routes.ts` (اتساق المسارات).
- `qudra_backend/tests/conftest.py` (توافقFixtures مع متطلبات البريد المُحدَّثة).

---

## 5. وظائف لم تُختبر مطلقًا (حسب الوثائق والكود)

1. حفظ/قراءة/حذف روابط GitHub وLinkedIn عبر API وقاعدة البيانات.
2. `POST /users/me/social-profiles/analyze-github` مع Gemini حقيقي أو Mock.
3. ترحيل `m2`/`m3` (upgrade وdowngrade في قاعدة اختبار).
4. تسجيل الدخول بعد التأكيد، إعادة الإرسال، ونسيان/إعادة تعيين كلمة المرور بالمسارات الفعلية.
5. Google / GitHub / LinkedIn OAuth (لا يوجد تكامل أصلًا؛ Google غير مذكور في الوثائق).
6. Endpoints الـ10 غير المسجّلة.
7. رحلة E2E كاملة: مستخدم → capability → evidence → problem → analysis → skill-gap → matching → team → allocation → workspace tasks.
8. فحص IDOR عبر المستخدمين، وصلاحيات اعتماد الأدلة، وحماية الدرجات.
9. بناء Vite/TypeScript للملفات المُسلَّمة (الوثائق تقول إنه تعذّر سابقًا).

---

## 6. المخاطر التقنية والأمنية

- **نشر معطوب:** Dockerfile ينفّذ `alembic upgrade head` قبل تشغيل التطبيق؛ مع سلسلة مقطوعة سيفشل النشر.
- **ادّعاء AI غير موثق:** fallback ثابت في dev + لا مفتاح حقيقي محليًا → خطر تضليل المستخدمين حول «تحليل AI».
- **حسابات مكررة/اختراق:** لا يوجد OAuth ولا ربط حسابات موثوق؛ رابط GitHub يُحفظ بدون إثبات ملكية (موثّق صراحةً لكنه يبقى خطرًا عند عرضه كـ«دليل»).
- **تسريبPAT:** ما زال في `localStorage` عبر خدمة قديمة، ومع أن التدفق الجديد لا يستخدمه، فإن الكود متاح في الحزمة.
- **بيانات الإنتاج:** Render DB تنتهي في 2026-12-03 (`DEPLOYMENT.md:9`)؛ لا يجوز لمسها. كل الاختبارات ستُجرى على SQLite/قاعدة اختبار منفصلة.

---

## 7. خطة الاختبار والإصلاح المُعتمدة

1. **عزل:** clone للمستودع `qudra_backend` داخل مساحة العمل + branch `audit/handoff-integration-2026-11-30`؛ لا تعديل على المجلدات الأصلية ولا على Render/Cloudflare/GitHub البعيد.
2. **دمج محكوم:** نسخ ملفات الحزمة فوق نسخة العمل مع حل التعارضات يدويًا، إضافة migration دمج `m1_merge_heads`، وتثبيت الاعتماديات المطلوبة.
3. **فحص ثابت:** `python -m compileall`، `pytest --collect-only`، `tsc --noEmit`، ESLint، `npm run build`.
4. **اختبارات آلية:** تشغيل الـ93 اختبارًا الحالية + اختبارات جديدة (unit/API/DB/security/AI/e2e) على قاعدة اختبار SQLite منفصلة.
5. **API حقيقي:** إقلاع FastAPI عبر TestClient/uvicorn محليًا واختبار كل Endpoint المكتشف (الحالات الإيجابية والسلبية والصلاحيات).
6. **AI/OAuth:** استخدام Mock مُعلن للاختبار الآلي؛ أي اختبار بمزوّد حقيقي يُصنّف `BLOCKED` إن غابت البيانات.
7. **إصلاح الأولويات:** P0 ثم P1 ثم P2، مع Regression Test لكل إصلاح.
8. **تقرير نهائي:** `QUDRA — Comprehensive QA & Engineering Audit Report` مع الأدلة والنتائج، وتصنيف جاهزية صادق.

**تم إكمال المرحلة صفر. لا تعديلات على الكود حتى هذه النقطة.**
