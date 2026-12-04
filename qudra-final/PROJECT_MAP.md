# PROJECT_MAP.md — خريطة قُدرة التفصيلية

> **هذا الملف هو المرجع الوحيد الذي يجب فتحه أولاً عند الحاجة لفهم أو تعديل أي جزء من المشروع.**
> الهدف: معرفة "أين يوجد أي شيء، وماذا يفعل بالتفصيل، وكيف يرتبط بالباقي" — دون البحث في كامل شجرة المشروع أو قراءة كل ملف كود على حدة.

**قاعدة الصيانة الإلزامية:** لا يُغلق أي Task يتضمن ملفاً جديداً أو تعديلاً جوهرياً على ملف موجود دون تحديث هذا الملف. راجع القسم 35 من `QUDRA_FINAL_BOLT_PROMPT.md` للصيغة الدقيقة المطلوبة لكل إدخال.

**آخر تحديث:** 2026-10-12 — FE-P06: بناء M18/M19/M23/M26 (24 شاشة ارتكاز) + سكربتات Playwright + إصلاحات TypeScript شاملة

---

## كيف تُقرأ هذه الخريطة

كل قسم أدناه يمثل منطقة من المشروع. داخل كل منطقة، كل ملف له إدخال بهذا الشكل الثابت:

```markdown
## `<المسار الكامل للملف>`

**الغرض:** ماذا يفعل هذا الملف بالتحديد؟ لماذا هو موجود؟

**يحتوي على:**
- عنصر أول وماذا يفعل بالتفصيل
- عنصر ثانٍ وماذا يفعل بالتفصيل

**الترابط مع باقي المشروع:**
- يستورد من: ...
- يُستخدم من قبل: ...
- مرتبط بـ Route: ...
- مرتبط بـ Context/Service: ...

**حالات خاصة يجب معرفتها:**
- ...

**آخر تحديث:** Task ID + تاريخ
```

لا تُقبل إدخالات بسطر واحد مختصر — الهدف فهم الوظيفة الكاملة دون فتح الملف.

---

## فهرس سريع (Table of Contents)

يُحدَّث تلقائياً مع كل إضافة. حالياً فارغ لأن التنفيذ لم يبدأ.

- [x] `app/` — نقطة الدخول، Router، Providers
- [x] `pages/` — كل شاشة من شاشات المنتج الـ 22
- [ ] `features/` — منطق الدومين لكل Feature
- [x] `components/layout/` — عناصر التخطيط العامة (TopBar, MainLayout, SplashScreen)
- [x] `components/ui/` — مكوّنات عامة قابلة لإعادة الاستخدام
- [x] `components/domain/` — مكوّنات خاصة بمنطق QUDRA
- [x] `components/overlays/` — Modal، InviteModal
- [x] `services/` — طبقة الوصول للبيانات
- [x] `contexts/` — الحالة المشتركة عبر المشروع (ThemeContext, RoleContext, ProblemContext)
- [x] `hooks/` — Hooks قابلة لإعادة الاستخدام
- [x] `types/` — تعريفات TypeScript للدومين
- [x] `data/` — بيانات Demo النموذجية (Typed Fixtures)
- [x] `constants/` — قيم ثابتة (routes.ts)
- [x] `styles/` — Design Tokens والأنماط العامة (tokens.css, tokens-dark.css)

---

## 1. `app/` — نقطة الدخول

<!-- يُملأ عند إنشاء App.tsx و router/ و providers/ -->

---

## 2. `pages/` — الشاشات

### `src/pages/landing/LandingPage.tsx`

**الغرض:** الصفحة الرئيسية التعريفية لمنصة قُدرة، أُعيد بناؤها من `prototype.html` لتحويل الادّعاءات إلى أدلة مرئية عبر تجربة تفاعلية حية قبل التسجيل ("من الكلام إلى الدليل").

**يحتوي على:**
- **قسم البداية (Hero):** شعار قُدرة بالخط العربي المعتمد (نسختين فاتحة وداكنة)، التوهجات الضوئية الخلفية، العلامة المائية للرمز، الشعار اللفظي المعتمد ("من الكلام إلى الدليل")، زر الانطلاق "ابدأ الآن" ومؤشر التمرير "جرّبها قبل ما تسجّل".
- **قسم المُقارِن التفاعلي (Claim vs Evidence):** بطاقة المرشح "ماجد الشمري"، شريط سحب سلس (Slider 0–100) يعكس انتقال الحالة من "سيرة ذاتية" إلى "ملف قُدرة"، 6 وسوم مهارات (UI/UX مع 3 أدلة، Product Thinking مع دليلين، وReact, Node.js, Kubernetes, ML باهتة بلا دليل)، حكم نصي ديناميكي، وملاحظة توضيحية ختامية.
- **قسم الخطوات الثلاث (Stepsec):** 01 صِف، 02 أثبت، 03 طابِق، مع بطاقة اتخاذ إجراء نهائية (CTA) لإنشاء الحساب مجاناً.
- **زر تبديل المظهر (Theme Toggle):** تبديل فوري بين الوضعين الفاتح والداكن يراعي الخط العربي وتناغم الألوان.

**الترابط مع باقي المشروع:**
- يستورد من: `react`, `react-router-dom`, `src/constants/routes.ts`, `src/contexts/ThemeContext.tsx`, `src/pages/landing/LandingPage.module.css`.
- يُستخدم من قبل: `src/app/App.tsx` (Route `/`).
- مرتبط بـ Route: `/` (`ROUTES.LANDING`).
- مرتبط بـ Context/Service: `useTheme` من `ThemeContext`.

**حالات خاصة يجب معرفتها:**
- يعتمد السلايدر على نسبة `k = sliderVal / 100` لتحديث الأنماط المباشرة (inline styles) والوسوم بسلاسة 60fps تماماً مثل كود JavaScript الأصلي في `prototype.html` (دوال `dChips`, `paintClaims`).
- تم استخراج وتوليد الشعار الخطي العربي (Wordmark) كأصول شفافة خفيفة في `public/assets/` بصيغة WebP لتجنب تضمين سلاسل base64 ضخمة في الكود.

**آخر تحديث:** B0.3.1 — 2026-09-05

---

### `src/pages/landing/LandingPage.module.css`

**الغرض:** التصميم البصري الدقيق لصفحة الهبوط مستخرج حرفياً من `prototype.html`، معتمداً على متغيرات وتوكنز CSS المعتمدة.

**يحتوي على:**
- تخطيط Hero (`.chero`, `.glow`, `.glow2`, `.markBg`, `.mid`, `.wordmark`, `.slogan`, `.rule`, `.bottom`, `.startBtn`, `.scrollcue`).
- تخطيط وقواعد المقارن (`.demosec`, `.dwrap`, `.dcard`, `.dpers`, `.dchips`, `.dchip`, `.grounded`, `.floaty`, `.dslider`, `.dRange`, `.dverdict`, `.dnote`).
- تخطيط الخطوات الثلاث (`.stepsec`, `.s3`, `.s3c`, `.s3n`, `.cend`).
- أنماط زر تبديل المظهر العائم (`.themeToggleBtn`).

**الترابط مع باقي المشروع:**
- مستورد من قبل: `src/pages/landing/LandingPage.tsx`.
- يعتمد على: Design Tokens من `src/styles/tokens.css` و `tokens-dark.css`.

**آخر تحديث:** B0.3.1 — 2026-09-05

---

### `src/pages/problem/ProblemInputPage.tsx`

**الغرض:** الشاشة الأولى في تدفق صاحب المشكلة — إدخال وصف المشكلة بلغة طبيعية، التحقق من كفاية النص، وتشغيل شاشة التحليل المرحلي المستخرج للقدرات.

**يحتوي على:**
- حقل نصي تفاعلي `textarea` مربوط بـ `useState` مع عداد حي لطول الحروف `length / 2000`.
- أزرار الأمثلة السريعة الثلاثة: «تطبيق جامعي»، «تحليل مكالمات»، «متجر إلكتروني».
- تنبيه خطأ مرئي عند إدخال نص يقل عن 15 حرفاً مطابقاً للأصل.
- زر «حلّل المشكلة» مربوط بمعالج حدث نقي `handleAnalyze`.
- شاشة التحليل التفاعلية الكاملة (`Analyzing Overlay`) ذات المراحل الست المتسلسلة من `prototype.html` مع شريط التقدم وإبراز العبارات المستخرجة.
- الشريط الجانبي: ماذا يحدث بعد الضغط، نصيحة جودة الوصف، وملاحظة خصوصية البيانات.

**الترابط مع باقي المشروع:**
- يستورد من: `react`, `react-router-dom`, `src/constants/routes.ts`, `src/contexts/ProblemContext.tsx`, `src/pages/problem/ProblemInputPage.module.css`.
- يُستخدم من قبل: `src/app/router/routes.tsx` (Route `/problem`).
- مرتبط بـ Route: `/problem` → ينقل لـ `/capabilities`.
- مرتبط بـ Context: `useProblem` من `ProblemContext`.

**حالات خاصة يجب معرفتها:**
- يراعي `prefers-reduced-motion` للتخطي الفوري لشاشة التحليل والانتقال المباشر.

**آخر تحديث:** B0.3.2 — 2026-09-05

---

### `src/pages/capabilities/CapabilitiesPage.tsx`

**الغرض:** الشاشة الثانية في تدفق صاحب المشكلة — عرض القدرات الخمس المستخرجة من نص المشكلة (3 أساسية و2 مساندة) مع ملخص المشكلة والتصنيف، وبطاقة الدعوة للمحاكاة.

**يحتوي على:**
- مؤشر الخطوة: «الخطوة 2 من 6».
- صندوق ملخص المشكلة كما فهمها النظام مع وسم التصنيف (`تعليم`).
- شبكة بطاقات القدرات الخمس (`UI/UX`, `Mobile Development`, `Backend`, `Database`, `Product Thinking`) بأيقوناتها ووسوم أولوية «أساسية» و«مساندة» ونصوص التعليل الأصلية من النموذج.
- بطاقة «الآن سنختبر قدرتك عليها» مع زر «ابدأ المحاكاة» المتصل بـ `ROUTES.SIMULATION`.
- الشريط الجانبي: كيف رتبنا الأولوية، ما استُثني عن قصد، ونبذة عما سيُختبر في المحاكاة.

**الترابط مع باقي المشروع:**
- يستورد من: `react-router-dom`, `src/constants/routes.ts`, `src/contexts/ProblemContext.tsx`, `src/pages/capabilities/CapabilitiesPage.module.css`.
- يُستخدم من قبل: `src/app/router/routes.tsx` (Route `/capabilities`).
- مرتبط بـ Route: `/capabilities` → ينقل لـ `/simulation`.
- مرتبط بـ Context: `useProblem` من `ProblemContext`.

**حالات خاصة يجب معرفتها:**
- البطاقات الخمس تعتمد على نظام الأيقونات SVG الصافية الخفيفة المضمنة في المكون بدون مكتبات خارجية ثقيلة.

**آخر تحديث:** B0.3.3 — 2026-09-05

---

### `src/pages/simulation/SimulationPage.tsx`

**الغرض:** الشاشة الثالثة في تدفق قُدرة — محاكاة وتحدي المهام الثلاث المبنية على مشكلة المستخدم، مع المؤقت ونظام pause/resume عبر تبديل التبويب، والعداد الحي ومؤشرات الكتابة الشكلية الثلاثة، وشاشة grading التقييمية بمراحلها الأربع.

**يحتوي على:**
- مؤشر الخطوة: «الخطوة 3 من 6».
- شاشة `simIntro`: الترويسة «تحدّي تطبيق الجامعة»، وصف عدم وجود إجابة نموذجية، بطاقة الميتا (15 دقيقة / 3 مهام / تقيس UI/UX · Backend · Product)، المعايير الأربعة الإرشادية، وصندوق نصيحة التقييم مع زر «ابدأ المهمة الأولى».
- شاشة `simRun`:
  - شريط التقدم (`simFill`) المتزامن مع رقم المهمة.
  - المؤقت التنازلي الدقيق 872 ثانية (14:32) مع فئة `.low` عند الوصول لدقيقة أو أقل، ونظام الإيقاف والاستئناف الذكي عند مغادرة التبويب (`visibilitychange`) مستنداً إلى `useRef` و `useEffect` للتنظيف النظيف وفق قواعد vercel-react-best-practices.
  - المهام الثلاث الحرفية:
    1. Product Thinking: «ما أول شيء ستبنيه، ولماذا؟»
    2. UI/UX: «صف الشاشة الرئيسية للطالب: ماذا تعرض، وبأي ترتيب، ولماذا؟»
    3. Backend: «ما البيانات التي ستخزّنها، وكيف تربط الطالب بمواده ومواعيدها؟»
  - حقل كتابة `textarea` تفاعلي مع عداد الكلمات المباشر ومؤشرات الكتابة الثلاثة (`sig3`: طول كافٍ `words >= 30`، فيها تبرير Regex، فيها تحديد Regex).
  - قائمة المهام الجانبية (`tList`) مع تمييز المهمة الحالية والمنجزة.
  - كرت تذكير بنص المشكلة الأصلي (`recallTxt`).
  - معالجة انتهاء الوقت التلقائي (تعطيل الحقول، تنبيه مرئي، حفظ الإجابة الحالية تلقائياً، والتشغيل التلقائي للتقييم بعد 700ms).
  - شاشة لحظة التقييم (`grading`) بمراحلها الأربع المتسلسلة (260ms / 640ms / 1020ms / 1400ms بإجمالي 1820ms) ثم الانتقال المباشر لـ `/evaluation`.

**الترابط مع باقي المشروع:**
- يستورد من: `react`, `react-router-dom`, `src/constants/routes.ts`, `src/contexts/ProblemContext.tsx`, `src/pages/simulation/SimulationPage.module.css`.
- يُستخدم من قبل: `src/app/router/routes.tsx` (Route `/simulation`).
- مرتبط بـ Route: `/simulation` → ينقل لـ `/evaluation`.
- مرتبط بـ Context: `useProblem` لحفظ `simulationAnswers` وعرض `problemText`.

**آخر تحديث:** B0.3.4 — 2026-09-05

---

### `src/pages/evaluation/EvaluationPage.tsx`

**الغرض:** الشاشة الرابعة في تدفق قُدرة — تقييم إجابات المحاكاة بمعايير دقيقة ودائرة دونت تفاعلية، ونقاط القوة والضعف، وتفصيل إجابات المستخدم الحقيقية.

**يحتوي على:**
- مؤشر الخطوة: «الخطوة 4 من 6».
- الترويسة: «تقييم إجاباتك» والوصف «لا درجة مجرّدة — أربعة معايير، وكل واحد مكتوب سببه.».
- الدائرة المزدوجة SVG Donut (نصف القطر `r=86`، المحيط `C=540.4`) مع أنيميشن انسيابي لـ `stroke-dashoffset` وتصاعد الرقم في المركز إلى `85` خلال 900ms بمعادلة تكيّبية.
- بطاقة المعايير الأربعة: فهم المشكلة (85)، تجربة المستخدم (90)، بنية الحل (75)، المنطق والتبرير (88)، مع قاعدة التمييز الحرفية للأقل من 80 بفئة `.low` باللون البرتقالي التحذيري.
- شبكة نقاط القوة الثلاث وما يحتاج تقوية (نقطتان).
- قسم «إجاباتك، مهمة بمهمة» (`taskBreak`): يعرض نصوص إجابات المرشح الحقيقية المكتوبة في المحاكاة مع اقتطاع 190 حرفاً، وعرض الدرجة والشارة لكل مهمة.
- زر نهاية الصفحة «حوّل النتيجة إلى قدرات مثبتة» مربوط فعلياً بالمسار `/skill-dna`.

**الترابط مع باقي المشروع:**
- يستورد من: `react`, `react-router-dom`, `src/contexts/ProblemContext.tsx`, `src/pages/evaluation/EvaluationPage.module.css`.
- يُستخدم من قبل: `src/app/router/routes.tsx` (Route `/evaluation`).
- مرتبط بـ Context: `useProblem` لقراءة `simulationAnswers`.

**آخر تحديث:** B0.3.5 — 2026-09-05

---

### `src/pages/dna/SkillDnaPage.tsx`

**الغرض:** الخطوة 5 من مسار المشكلة — شاشة سِجلّ القدرات وبصمة المهارات التفاعلية (Skill DNA)، توضح البصمة الشعاعية الخماسية والتلميحات الحية.

**يحتوي على:**
- رسم بياني شعاعي SVG خماسي الأضلاع (`#sigSvg`) مع إحداثيات قطبية وتدرجات لونية.
- تلميحات تفاعلية عند تمرير الفأرة على محاور القدرات (`hoveredSkill`).
- زر تبديل إظهار البصمة الفارغة قبل التقييم (`#emptyBtn`).
- بطاقات القدرات الخمس ونقاط كل قدرة ومصدر إثباتها.
- زر «عرض النتيجة وخريطة التغطية» ينقل إلى `/result`.

**آخر تحديث:** B0.3.6 — 2026-09-05

---

### `src/pages/result/ResultPage.tsx`

**الغرض:** الخطوة 6 من مسار المشكلة — خريطة تغطية المشروع ونسبة التغطية العامة (65%).

**يحتوي على:**
- نسبة التغطية الكلية 65% مع شريط تقدم دونات SVG.
- تفصيل احتياج المشروع: مسار بشري (Human Developer) ومسار مدعوم بأدوات الذكاء الاصطناعي (AI Tooling).
- خريطة توزيع وتغطية الفريق التفاعلية.
- زر الانتقال المباشر لاستعراض المرشحين المطابقين (`/candidates`).

**آخر تحديث:** B0.3.7 — 2026-09-05

---

### `src/pages/candidates/CandidatesPage.tsx`

**الغرض:** امتداد مسار المشكلة — قائمة المرشحين المطابقين الخمسة مع درجات المطابقة وسجل القدرات المثبتة والمدّعاة.

**يحتوي على:**
- 5 بطاقات مرشحين بنسب تطابق واقعية (ماجد الشمري 78%، ريم 74%، طارق 71%، سارة 68%، فهد 62%).
- وسوم التمييز بين القدرة المثبتة والمدّعاة (`tag.proven` vs `tag.claimed`).
- أزرار فتح تفاصيل المرشح (`/candidates/:id`)، المقارنة السريعة (`/compare`)، وزر دعوة المرشح لاختبار عملي (يفتح `InviteModal`).

**آخر تحديث:** B0.3.8 — 2026-09-05

---

### `src/pages/candidates/CandidateDetailPage.tsx`

**الغرض:** امتداد مسار المشكلة — بطاقة تفاصيل المرشح (ماجد الشمري)، الأسباب الستة للمطابقة، وتحدي TurnBox العملي.

**يحتوي على:**
- بطاقة المرشح والرسم البياني الدائري للدرجة الحالية (78%).
- الأسباب الستة التفصيلية للمطابقة حسب معايير قُدرة.
- صندوق التحدي العملي (`#turnBox`): إدخال دليل إضافي وتنشيط زر التحدي الذي يقفز بالدرجة لحظياً إلى 91%.
- زر الانتقال لشاشة الترتيب الجديد بعد إضافة الدليل (`/re-ranking`).

**آخر تحديث:** B0.3.8 — 2026-09-05

---

### `src/pages/compare/ComparePage.tsx`

**الغرض:** امتداد مسار المشكلة — شاشة المقارنة الرأسية والمزدوجة بين مرشحين اثنين (A vs B).

**يحتوي على:**
- رسم بياني متراكب SVG يحتوي بصمتي المرشحين بلونين متباينين (الفيروزي والذهبي).
- قوائم منسدلة لاختيار أي مرشحين من المرشحين الخمسة.
- مصفوفة مقارنة مهارات وتغطية كل قدرة.
- صندوق القرار الذكي التوضيحي الذي يوضح أين يتفوق المرشح (أ) وأين يتفوق المرشح (ب).

**آخر تحديث:** B0.3.9 — 2026-09-05

---

### `src/pages/candidates/ReRankingPage.tsx`

**الغرض:** شاشة الترتيب النهائي بعد التحدي وإعادة تصنيف المرشحين.

**يحتوي على:**
- صعود ماجد الشمري للمركز الأول بدرجة 91% بدليل موثّق جديد.
- حلقة الأثر الرباعية (كيف أثّر الدليل الجديد على المشروع والفريق).
- زر إعادة بدء المحاكاة أو الانتقال للملف الشخصي.

**آخر تحديث:** B0.3.9 — 2026-09-05

---

### `src/pages/profile/ProfilePage.tsx`

**الغرض:** حاوية خفيفة (Thin Container) تدير التبديل بين تبويبات الملف الشخصي السبعة وشاشة تفاصيل الدليل المفرد، بناءً على مسار URL الحالي.

**يحتوي على:**
- قراءة المسار الحالي عبر `useLocation` وتحديد التبويب النشط.
- تمرير `navigate` و `user` إلى التبويبات الفرعية.
- توجيه `/profile/evidence/:id` إلى `EvidenceDetailTab` مع فهرس الدليل.
- لا يحتوي على أي منطق عرض خاص — كل المحتوى مفوض إلى مكوّنات التبويبات.

**الترابط مع باقي المشروع:**
- يستورد من: `react-router-dom`, `src/contexts/RoleContext.tsx`, `src/pages/profile/tabs/*` (7 مكوّنات + EvidenceDetailTab).
- يُستخدم من قبل: `src/app/router/routes.tsx` (Routes `/profile`, `/profile/sources`, `/profile/evidence`, `/profile/evidence/:id`, `/profile/timeline`, `/profile/gaps`, `/profile/opportunities`, `/profile/passport`).

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/DashboardTab.tsx`

**الغرض:** تبويب لوحة التحكم الرئيسية للملف الشخصي — شريط الإحصائيات، بطاقات القدرات المثبتة، وقوة الملف الإجمالية 72%.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/SourcesTab.tsx`

<<<<<<< HEAD
**الغرض:** جمع روابط GitHub وLinkedIn للحساب الحالي، حفظها عبر API، وإظهار ملخص بيانات GitHub العامة بعد موافقة صريحة. لا يقرأ LinkedIn تلقائياً ولا ينتج درجة مهارة.

**الخدمة المرتبطة:** `src/services/social-profiles.service.ts` — تحقق الروابط، حفظها عبر `/api/v1/users/me/social-profiles`، وقراءة ملخص GitHub العام دون PAT.

**مسار المراجعة:** `src/pages/profile/sources/GitHubConnectPage.tsx` → `RepoSelectPage.tsx` → `GitHubScanPage.tsx` → `GitHubResultsPage.tsx`. يجمع `GitHubService` لغات المستودع وعناوين README فقط؛ لا يقيّم المهارة ولا يثبت هوية صاحب الحساب.

**التوجيه:** `/profile/sources` في `src/app/router/routes.tsx` يعرض `ProfilePage` بتبويب المصادر. روابط M14 القديمة تُحوّل إلى مسار GitHub العام نفسه.

**آخر تحديث:** 2026-11-26 — تنفيذ محلي منفصل، بانتظار فحص الواجهة مع API وقاعدة البيانات.
=======
**الغرض:** تبويب مصادر الأدلة — GitHub، LeetCode، مشاريع العملاء، والشهادات مع حالة الربط والمخرجات.

**آخر تحديث:** B0.5.10 — 2026-09-07
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

---

### `src/pages/profile/tabs/EvidenceTab.tsx`

**الغرض:** تبويب سجل الأدلة — الأدلة الـ 11 مع فلاتر التحقق الثلاثة (موثّق/مرتبط/ذاتي) وتوزيع التوثيق.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/EvidenceDetailTab.tsx`

**الغرض:** تبويب تفاصيل دليل مفرد — استخراج المحتوى الآلي، كيفية التحقق، مؤشرات الجودة، وأثر الدليل المباشر (+12 Backend).

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/TimelineTab.tsx`

**الغرض:** تبويب مسار التطور الزمني — رسم بياني تفاعلي SVG عبر 16 شهراً مع التمرير وقصص التطور الثلاث.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/GapsTab.tsx`

**الغرض:** تبويب فجوات القدرات — جاهزية 68% للانتقال لـ Full Stack، ما تملكه وما ينقصك ومسار التعلم الميداني.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/OpportunitiesTab.tsx`

**الغرض:** تبويب الفرص المطابقة — أربع فرص حقيقية مع أسباب المطابقة والفجوات المتبقية.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/tabs/PassportTab.tsx`

**الغرض:** تبويب بطاقة الإثبات (Passport) — بديل السيرة الذاتية مع رابط عام مشفّر وزر مشاركة يفتح `ShareBox`.

**يحتوي على:**
- بطاقة الجواز الكاملة مع القدرات المثبتة والمصادر الموثّقة.
- زر نسخ الرابط العام.
- زر مشاركة يفتح نافذة `ShareBox` المنبثقة مع بيانات المستخدم الحقيقية.

**الترابط مع باقي المشروع:**
- يستورد من: `src/components/overlays/ShareBox.tsx`, `src/pages/profile/profile-data.ts`.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/profile/profile-data.ts`

**الغرض:** ملف بيانات مشترك لتبويبات الملف الشخصي — يحتوي على قائمة الأدلة الـ 11، بيانات مسار التطور الزمني، ودوال الإحداثيات للرسم البياني SVG.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/pages/auth/SignUpPage.tsx` & `LoginPage.tsx`

**الغرض:** بوابتا إنشاء الحساب وتسجيل الدخول للمنصة مطابقتان لـ `#auth` و `#slogin`.

**آخر تحديث:** B0.0.6 — 2026-09-05

---

### `src/pages/onboarding/RoleSelectPage.tsx`

**الغرض:** شاشة الاختيار المباشر للدور (صاحب مشكلة ينقل إلى `/problem` أو صاحب قدرة ينقل إلى `/profile`).

**آخر تحديث:** B0.0.6 — 2026-09-05

---

### `src/pages/invite/InvitePage.tsx`

**الغرض:** شاشة قبول دعوة فريق واردة لمشروع (`/invite/:id`) مع تفاصيل المشكلة وزر قبول الدعوة.

**آخر تحديث:** B0.5.3 — 2026-09-05

---

## 3. `features/` — منطق الدومين

<!-- يُملأ عند إنشاء كل feature hook -->

---

## 4. `components/layout/`

### `src/components/layout/TopBar.tsx`

**الغرض:** الشريط العلوي الموحّد لجميع شاشات التطبيق بعد تسجيل الدخول، يوفر تبديلاً لحظياً بين دور صاحب المشكلة ودور صاحب القدرة، شريط الخطوات الست لمسار المشكلة، شريط التبويبات السبعة لمسار الملف الشخصي، وزر تبديل الوضع الداكن/الفاتح.

**يحتوي على:**
- شعار واسم قُدرة (ينقل لبداية مسار الدور المختار).
- تبديل الدور السريع: «مشكلتي» (`#rC` -> `/problem`) ↔ «ملفي» (`#rU` -> `/profile`).
- بيانات المستخدم: الاسم والرمز الرمزي.
- زر تبديل الوضع الداكن/الفاتح (`#themeToggleBtn`).
- شريط الخطوات (Stepper) لمسار حل المشكلة (6 خطوات).
- شريط التبويبات (Subnav) لمسار الملف الشخصي (7 تبويبات).

**آخر تحديث:** B0.2.1 — 2026-09-05

---

### `src/components/layout/MainLayout.tsx`

**الغرض:** التخطيط العام الموحّد الذي يغلّف الشاشات الداخلية، يدمج الشريط العلوي `TopBar` ومحتوى المسار عبر `<Outlet />`، ويدمج شريط التنقل السفلي للهواتف `BottomNav` مع هامش حماية سفلي يمنع حجب الأزرار التفاعلية، ويدير لوحة الأوامر `CmdPalette` المنبثقة عبر اختصار Ctrl+K العام.

**يحتوي على:**
- هيكل الصفحة الرئيسي وحاوية المسارات `<main id="mainC">`.
- استدعاء `TopBar` الثابت في أعلى الشاشة.
- استدعاء `BottomNav` النشط على شاشات الهواتف (`≤56rem`).
- دعم الهامش الديناميكي السفلي لمناطق الأمان (`env(safe-area-inset-bottom)`).
- استماع عام لاختصار لوحة المفاتيح Ctrl+K (أو Cmd+K على ماك) لفتح وإغلاق لوحة الأوامر `CmdPalette` عبر التطبيق كاملاً.
- تمرير دالة `navigate` إلى `CmdPalette` للتنقل السريع بين المسارات.

**الترابط مع باقي المشروع:**
- يستورد من: `src/components/layout/TopBar.tsx`, `src/components/layout/BottomNav.tsx`, `src/components/overlays/CmdPalette.tsx`, `src/components/layout/MainLayout.module.css`.
- يُستخدم من قبل: `src/app/router/routes.tsx`.

**آخر تحديث:** B0.5.10 — 2026-09-07

---

### `src/components/layout/BottomNav.tsx`

**الغرض:** شريط التنقل السفلي المخصص للهواتف الذكية والشاشات الصغيرة (`≤56rem` / 896px)، يحل معضلة غياب التنقل بالإبهام على الموبايل ويوفر مساحات لمس مريحة ومطابقة للمعايير (≥44px).

**يحتوي على:**
- مسار صاحب المشكلة (`role === 'c'`): 5 وجهات (المشكلة، القدرات، المحاكاة، النتيجة، المرشحون).
- مسار صاحب القدرة (`role === 'u'`): 5 وجهات (ملفي، مصادري، أدلتي، تطوّري، الجواز).
- مؤشر التبويب النشط الدائري (`.activeDot`) ولون التركواز المميز (`--accent`).
- تأثير ضبابي زجاجي فاخر للخلفية (`backdrop-filter: blur(16px)`).
- مساحة حماية سفلية مخصصة لأجهزة iPhone وأندرويد الحديثة (`env(safe-area-inset-bottom)`).

**الترابط مع باقي المشروع:**
- يستورد من: `react-router-dom`, `src/constants/routes.ts`, `src/contexts/RoleContext.tsx`, `src/components/layout/BottomNav.module.css`.
- يُستخدم من قبل: `src/components/layout/MainLayout.tsx`.

**آخر تحديث:** B0.2.2 — 2026-09-07

---

### `src/components/layout/SplashScreen.tsx`

**الغرض:** شاشة الإقلاع الافتتاحية للمنصة منقولة حرفياً من `prototype.html`، تظهر عند أول زيارة في الجلسة لمدة 2.75 ثانية مع توهج الهالة وشعار قُدرة الأصلي المعتمد وشريط التحميل.

**يحتوي على:**
- الهالة الضوئية المتحركة المتزامنة (`spHalo`).
- شعار قُدرة ورمز قُدرة الخطي المعتمد للوضع الداكن.
- الشعار اللفظي المعتمد: «من الكلام إلى **الدليل**».
- شريط تحميل متحرك (`spBar`) يدوم 1.1s.
- آلية الإلغاء التلقائي (2.75s) أو النقر المباشر للإغلاق الفوري.
- دعم تفضيل تقليل الحركة `prefers-reduced-motion` والتخزين في `sessionStorage`.

**الترابط مع باقي المشروع:**
- يستورد من: `src/components/layout/SplashScreen.module.css`.
- يُستخدم من قبل: `src/app/App.tsx`.

**حالات خاصة يجب معرفتها:**
- لا يُعرض مرة أخرى في نفس الجلسة إذا سبق عرضه، احتراماً لتجربة المستخدم.

**آخر تحديث:** B0.10.1 — 2026-09-05

---

## 5. `components/ui/`

<!-- Button, Tag, Pill, Ring, Bar, Badge, Skeleton, EmptyState, ErrorState, LoadingState -->

---

## 6. `components/domain/`

<!-- EvidenceCard, CandidateCard, CapabilityCard, SkillTag, SkillGap, MatchScore, MatchExplanation, CapabilityDNA, CapabilityTimeline, RoadStep, ChallengeCard, ProofCard, ShareCard -->

---

## 7. `components/overlays/`

<!-- Modal, InviteModal, CmdPalette, StatePanel, ShareBox -->

---

## 8. `services/`

<!--
مثال متوقع:

## `src/services/api/candidates.service.ts`

**الغرض:** طبقة الوصول لبيانات المرشحين — تعزل الصفحات عن مصدر البيانات
الفعلي (Demo الآن، API حقيقي لاحقاً في B1+).

**يحتوي على:**
- `getCandidates()`: يرجع كل المرشحين من `data/demo-candidates.ts` حالياً
- `getCandidate(id)`: يرجع مرشحاً واحداً بالـID

**الترابط مع باقي المشروع:**
- يستورد من: `data/demo-candidates.ts`، `types/candidate.types.ts`
- يُستخدم من قبل: `CandidateListPage`, `CandidateDetailPage`

**حالات خاصة يجب معرفتها:**
- عند الانتقال لـ B1، فقط هذا الملف يتغير (fetch بدل return مباشر) —
  لا حاجة لتعديل أي Page يستخدمه

**آخر تحديث:** —
-->

---

## 9. `contexts/`

<!-- ThemeContext, RoleContext, ProblemContext, SimContext -->

---

## 10. `hooks/`

<!-- useTheme, useRole, useProblem, useSim, useTimer, useAnimateNum, useRing, useFocusTrap -->

---

## 11. `types/`

<!-- كل ملف types يُوثّق بالكيانات (Entities) التي يعرّفها -->

---

## 12. `data/`

<!-- كل ملف Demo Data يُوثّق بعدد العناصر ونوعها ومصدرها من prototype.html -->

---

## 13. `constants/`

<!-- routes.ts, breakpoints.ts -->

---

## 14. `styles/`

<!-- tokens.css, tokens-dark.css, globals.css, animations.css, utilities.css -->

---

## 5. `components/ui/`

### `src/components/ui/QudraLogo.tsx`

**الغرض:** المكوّن الموحّد لشعار منصة قُدرة، يلغي تشتت وتكرار ملفات الشعار الخاطئة ويضمن استدعاء الأصول المعتمدة الأصلية فقط من `public/assets/`.

**يحتوي على:**
- **الأيقونة المنفردة (`variant='icon'`):** يستدعي الأيقونة الدائرية الأصلية `qudra-icon.webp` (مع `qudra-icon.png` كـ fallback عبر `<picture>`).
- **الشعار الكامل بنص قُدرة (`variant='wordmark'`):** يستدعي `qudra-wordmark.webp` في الوضع الفاتح و `qudra-wordmark-dark.webp` في الوضع الداكن تلقائياً استناداً إلى `ThemeContext`.
- دعم الحجم عبر `size` أو `width` / `height`، وإمكانية تمرير `className` و `style` و `aria-hidden`.

**الترابط مع باقي المشروع:**
- يستورد من: `src/contexts/ThemeContext.tsx`.
- يُستخدم من قبل:
  - `src/components/layout/TopBar.tsx` (variant='icon', size=26)
  - `src/components/layout/SplashScreen.tsx` (variant='icon' size=96 + variant='wordmark' width=240)
  - `src/pages/auth/SignUpPage.tsx` (variant='icon' size=52 + background watermark size=280)
  - `src/pages/auth/LoginPage.tsx` (variant='icon' size=52 + background watermark size=280)
  - `src/pages/problem/ProblemInputPage.tsx` (variant='icon' size=52)
  - `src/pages/landing/LandingPage.tsx` (variant='wordmark' width=380 + background watermark size=760)

**آخر تحديث:** 2026-09-07

---

## FE-P01 — ملفات M09/M04/M02 الجديدة (2026-10-12)

## `src/services/gaps-data.ts`

**الغرض:** قراءة فجوات الكفاءات الحقيقية (من `INITIAL_GAPS` لحين ربط الباك إند)، تحديد الفجوة الكبرى بترجيح الخطورة، وتوليد إجراء واحد محدد مع الثقة والمجاهيل.

**يحتوي على:**
- `GapsDataResponse`: فجوات + الفجوة الأساسية + الإجراء التالي + المجاهيل + الطابع الزمني
- `GapsDataService.getGapsData/getPrimaryGap/getNextBestAction`: واجهة القراءة لمحرك الخطوة التالية

**الترابط مع باقي المشروع:**
- يستورد من: `./types` و `./mock-data`
- يُستخدم من قبل: `src/pages/next/m09/*` (الoverview/details/create) ومصدَّر عبر `services/index.ts`
- مرتبط بـ Route: `/next/*`

**آخر تحديث:** FE-P01 + 2026-10-12

---

## `src/pages/next/m09/` (6 شاشات: Q-0321/0323/0324/0327/0349/0351)

**الغرض:** محرك الخطوة التالية — عرض الفجوة الكبرى والتوصية بإجراء واحد دقيق مع الثقة والمجاهيل في `ExplainDrawer`.

**يحتوي على:**
- `M09OverviewPage`: بطاقة الفجوة الكبرى + بطاقة الإجراء (شريط ثقة) + شبكة كل الفجوات + قائمة المجاهيل
- `M09DetailsPage`: تحليل القوة (حالي/مستهدف/دلتا) + الأثر + المسار + الأدلة الموجودة/المفقودة (fallback للفجوة الأساسية عند غياب `gapId`)
- `M09CreatePage`: اختيار فجوات + هدف مخصص + توليد خطة مراحل
- `M09ResultsPage`: ملخص تقدم + شارات `ProvenClaimedBadge` + إنجازات
- `M09EmptyPage` / `M09ErrorPage`: حالة الفراغ + التعافي الآمن مع وضع تجريبي
- `m09.module.css`: توكنز التصميم + RTL + متجاوب

**الترابط مع باقي المشروع:**
- يستورد من: `services/gaps-data` + `components/patterns/*` + `constants/routes`
- مرتبط بـ Route: `/next/overview|details|create|results|empty|error`

**آخر تحديث:** FE-P01 + 2026-10-12

---

## `src/pages/import/m04/` (6 شاشات: Q-0121/0123/0124/0127/0149/0151)

**الغرض:** مركز الاستيراد — LinkedIn ZIP وروابط Credly/LeetCode وPAT لـ HackTheBox (بالذاكرة فقط، لا تخزين).

**يحتوي على:**
- `M04OverviewPage`: 4 بطاقات مصادر + إحصائيات + سياسة الأمان الثلاثية
- `M04DetailsPage`: تفاصيل المصدر + عينات أدلة + تحذير PAT (fallback لمصدر linkedin)
- `M04CreatePage`: سحب وإفلات ZIP + حقول روابط/PAT + معالجة مرحلية + معاينة قبل التأكيد
- `M04ResultsPage`: ملخص الأدلة + شارة User-supplied/Fragile + الأثر على الملف
- `M04EmptyPage` / `M04ErrorPage`: حالة الفراغ + أخطاء شائعة وحلول + تعافٍ دون فقدان الملف
- `m04.module.css`: توكنز التصميم + RTL + متجاوب

**الترابط مع باقي المشروع:**
- يستورد من: `components/patterns/*` + `constants/routes`
- مرتبط بـ Route: `/import/overview|details|create|results|empty|error`

**حالات خاصة يجب معرفتها:**
- أي PAT يبقى في متغير JS فقط أثناء الجلسة — مؤكد آلياً في `scripts/verify-m04.cjs`
- نص Q-0149 الحرفي غير موجود في أي مواصفة بالمستودع (DECISIONS 015)

**آخر تحديث:** FE-P01 + 2026-10-12

---

## `src/pages/home/m02/` (5 شاشات: Q-0043/0044/0047/0069/0071 بجانب Q-0041)

**الغرض:** اللوحة الرئيسية التنفيذية بست حالات — Q-0041 هي `HomePage` القائمة.

**يحتوي على:**
- `M02DetailsPage`: تبويبات كفاءات/أدلة/DNA/خط زمني من `MasterProfileService`
- `M02CreatePage`: تخصيص ويدجتس (مقاييس/إجراءات/رؤى/اجتماعي) + معاينة مباشرة
- `M02ResultsPage`: KPIs + شارات + أقوى كفاءة + نشاط أخير + خطوات تالية (دورا المطور والمنشأة)
- `M02EmptyPage`: لوحة المستخدم الجديد + 4 خطوات إعداد موجه
- `M02ErrorPage`: سيناريوهات خطأ + وضع محدود + شارة `[Demo / تجريبي]` عند العمل بلا اتصال
- `m02.module.css`: توكنز التصميم + RTL + متجاوب

**الترابط مع باقي المشروع:**
- يستورد من: `services/master-profile.service` + `contexts/useRole` + `components/patterns/*`
- مرتبط بـ Route: `/home|/home/details|customize|summary|empty|error`

**آخر تحديث:** FE-P01 + 2026-10-12

---

## `scripts/verify-m09.cjs` + `scripts/verify-m04.cjs` + `scripts/verify-m02.cjs`

**الغرض:** تحقق Playwright بالمتصفح الحقيقي (`channel: 'chrome'`) — انتظار انصراف السبلاش + نقرات حقيقية + صفر أخطاء console + 18 لقطة في `verification/{m09,m04,m02}/`.

**يحتوي على:**
- 6 مسارات × 3 وحدات مع تفاعل مخصص لكل شاشة (ExplainDrawer، تنقّل AnchorNav، تبديل الدور، تعبئة روابط)
- فحص أمان M04: لا مفاتيح token/PAT في `localStorage`/`sessionStorage`
- إدخالات `verify:m09/m04/m02/fe-p01` في `package.json`

**آخر تحديث:** FE-P01 + 2026-10-12

---

## `src/components/layout/MainLayout.tsx` + `src/app/App.tsx` (تعديل FE-P01)

**الغرض:** تغليف `ErrorBoundary` على مستويين لمنع انهيار الواجهة.

**يحتوي على:**
- `MainLayout`: `ErrorBoundary resetKeys=[pathname]` حول `Outlet` (تعافٍ inline + reset عند التنقل)
- `App`: `ErrorBoundary` حول `RouterProvider` (شبكة أمان للمسارات المستقلة)

**آخر تحديث:** FE-P01 + 2026-10-12

---

## سجل التحديثات على هذا الملف نفسه

| التاريخ | Task ID | التغيير |
|---|---|---|
| 2026-10-12 | FE-P01 | توثيق `gaps-data.ts` + 17 شاشة (m09/m04/m02) + 3 سكربتات تحقق + تغليف ErrorBoundary |
| 2026-09-07 | UI-01 | إنشاء مكوّن `QudraLogo.tsx` وتوحيده عبر 6 شاشات وحذف أصول SVG المشبوهة |
| 2026-09-07 | CSS-01 | توحيد توكنز `design-system.html`، إعادة تصنيف المكوّنات (المسار أ/ب)، وبناء `.linkbtn` و `.act` |
| — | — | إنشاء الهيكل الابتدائي قبل بدء التنفيذ |

