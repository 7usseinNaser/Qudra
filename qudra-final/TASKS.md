# TASKS.md — سجل المهام الحي (Living Log)

> السجل التفصيلي لكل مهمة تُنفَّذ على مشروع QUDRA. حالات المهمة: `NOT_STARTED` → `IN_PROGRESS` → `DONE_UNVERIFIED` → `VERIFIED` → `BLOCKED`.
>
> **قاعدة إلزامية**: لا تنتقل أي مهمة لحالة `VERIFIED` إلا بعد تنفيذ بروتوكول الفحص الكامل الموصوف في `قواعد.md` (القسمين 43 و46) و`QUDRA_FINAL_BOLT_PROMPT.md` (القسم 34-38): تسجيل دخول كأدمن + تجربة فعلية لكل زر/تفاعل جديد + توثيق النتيجة في `TEST_REPORT.md` + تحديث `PROJECT_MAP.md` + إنشاء سجل `.memory/tasks/YYYY-MM-DD_<TASK-ID>.md`.
>
> عند فشل أي بند من Quality Gate (`QUDRA_FINAL_BOLT_PROMPT.md` القسم 38)، اذكر معرّفه بالضبط هنا (مثال: "QG-14 FAILED: ...") بدل وصف حر بدون رقم مرجعي.

<<<<<<< HEAD
## Local task — Social profile links (2026-11-26)

| Deliverable | Status | Notes |
|---|---|---|
| Persist the authenticated user's GitHub and LinkedIn profile URLs in PostgreSQL | `DONE_UNVERIFIED` | API GET/PATCH + Alembic migration added; migration not applied yet |
| Collect and validate profile URLs in Sources tab | `DONE_UNVERIFIED` | GitHub and LinkedIn host/path validation; each link can be removed separately |
| Fetch consented GitHub public metadata for up to 10 selected repositories | `DONE_UNVERIFIED` | Actual GitHub API: repository languages and README headings; no PAT; no skill score |
| Replace fixed GitHub results in the direct profile flow | `DONE_UNVERIFIED` | Direct flow uses fetched metadata, does not assert verified capabilities |
| Route onboarding and legacy GitHub URLs into the profile-link flow | `DONE_UNVERIFIED` | `/profile/sources` now renders the active Sources tab; M14 links use the live metadata flow |
| LinkedIn profile ingestion and profile-based scoring | `NOT_STARTED` | LinkedIn link alone cannot expose profile details; this app has no social-profile evaluation endpoint |
| Local runtime/admin UI checks | `NOT_STARTED` | TypeScript passes; backend/DB unavailable in this session; no browser pass claimed |

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
---

## مرحلة B0 — إعادة البناء كتطبيق React (Frontend فقط، بيانات Demo)

### B0.0 — الإعداد الأساسي
| # | المهمة | الحالة |
|---|---|---|
| B0.0.1 | إعداد مشروع Vite + React + TypeScript (strict mode) | `VERIFIED` (مبني ويعمل بـ 0 أخطاء) |
| B0.0.2 | إعداد ESLint + typescript-eslint | `VERIFIED` |
| B0.0.3 | إعداد بنية المجلدات الكاملة حسب `قواعد.md` القسم 8 | `VERIFIED` |
| B0.0.4 | استخراج توكنز `prototype.html` إلى `styles/tokens.css` و`tokens-dark.css` حرفياً | `VERIFIED` |
| B0.0.5 | إعداد الخطوط (Readex Pro, IBM Plex Sans Arabic, IBM Plex Mono) عبر Google Fonts + preconnect | `VERIFIED` |
| B0.0.6 | إعداد React Router بالمسارات الأساسية (القسم 13 من `قواعد.md`) | `VERIFIED` (22 مساراً مسجلة ومترابطة بالكامل) |

### B0.1 — نظام التصميم الأساسي (UI Components)
| # | المهمة | الحالة |
|---|---|---|
| B0.1.1 | مكوّن `Button` | `VERIFIED` |
| B0.1.2 | مكوّن `Tag` (الأهم — proven/claimed) | `VERIFIED` |
| B0.1.3 | مكوّن `Pill`, `Badge` | `VERIFIED` |
| B0.1.4 | مكوّن `Ring` (دونات SVG متحرك) | `VERIFIED` |
| B0.1.5 | مكوّن `Bar` (تقدّم أفقي) | `VERIFIED` |
| B0.1.6 | مكونات `Skeleton`, `EmptyState`, `ErrorState`, `LoadingState` | `VERIFIED` |

### B0.2 — Layout الأساسي
| # | المهمة | الحالة |
|---|---|---|
| B0.2.1 | `AppShell`, `TopBar` | `VERIFIED` (شريط علوي موحد مع تبديل الدور اللحظي وشعار قُدرة وبيانات المستخدم) |
| B0.2.2 | `BottomNav` (موبايل) | `VERIFIED` (تم بناؤه وتكامله مع MainLayout ودعم الدورين مع حماية مساحات اللمس ≥44px وهامش الأمان السفلي) |
| B0.2.3 | `Stepper`, `SubNav` | `VERIFIED` (Stepper ست خطوات لمسار المشكلة، وSubnav سبعة تبويبات لمسار صاحب القدرة) |
| B0.2.4 | `ThemeContext` + تبديل المظهر الفاتح/الداكن | `VERIFIED` (مفحوص ومختبر بـ CDP) |
| B0.2.5 | `RoleContext` + تبديل الدور (صاحب مشكلة/مرشح) | `VERIFIED` (تبديل لحظي بين الدورين وتحويل المسار) |

### B0.5 — التدقيق المعمّق والتحسين البصري والاستجابة (B0 Deep Audit & Refinement)
| # | المهمة | الحالة |
|---|---|---|
| B0.5.1 | تفعيل وتوثيق المهارات المثبتة (find-skills, ponytail-audit, codeburn, motion, ui-ux-pro-max) | `VERIFIED` |
| B0.5.2 | الفحص المقارن الشامل شاشة بشاشة مع prototype.html وجداول المطابقة | `VERIFIED` |
| B0.5.3 | تدقيق واستجابة الشاشات الصغيرة (≤56rem و 375px/414px) وبناء BottomNav وحل التمرير الأفقي | `VERIFIED` |
| B0.5.4 | التحسين البصري وتصحيح الخصائص المنطقية RTL وأرقام التوثيق (num/mono) | `VERIFIED` |
| B0.5.5 | بوابات الجودة الصارمة (typecheck: 0 أخطاء، lint: 0 أخطاء، build: نجاح كامل) | `VERIFIED` |
| B0.5.6 | توحيد مصدر الشعار عبر QudraLogo وحذف الأصول الزائفة وتصحيح الأزرار وفق design-system.html | `VERIFIED` (مطابقة الأصول الرسمية واجتياز بوابات الجودة كاملة بصفر أخطاء) |

### B0.3 — الصفحات الأساسية (حسب المسارات الموثقة)
| # | المهمة | الحالة |
|---|---|---|
| B0.3.1 | `LandingPage` | `VERIFIED` (شاشة البداية، السلايدر التفاعلي، الخطوات الثلاث، وزر الانطلاق) |
| B0.3.2 | `ProblemInputPage` | `VERIFIED` (إدخال المشكلة، الأمثلة الجاهزة، والتحليل المرحلي بالست خطوات) |
| B0.3.3 | `CapabilitiesPage` | `VERIFIED` (البطاقات الخمس المستخرجة، التصنيف الأساسي والمساند، وزر المحاكاة) |
| B0.3.4 | `SimulationPage` (simIntro + simRun + Timer + Grading Overlay) | `VERIFIED` (المهام الثلاث، مؤقت 14:32 مع pause/resume، وشاشة التصحيح الذاتي) |
| B0.3.5 | `EvaluationPage` (SVG Donut + Criteria + Strengths/Weaknesses + Task Breakdown) | `VERIFIED` (دائرة Donut 85%، نصوص إجابات المستخدم الحقيقية، وزر Skill DNA المربوط) |
| B0.3.6 | `SkillDNAPage` | `VERIFIED` (البصمة الخماسية التفاعلية SVG، التلميحات الحية، تبديل البصمة الفارغة، وزر النتيجة) |
| B0.3.7 | `ResultPage` (MatchingPage) | `VERIFIED` (تغطية 65%، خريطة توزيع الفريق واحتياجات الذكاء الاصطناعي والبشر، وزر المرشحين) |
| B0.3.8 | `CandidatesPage`, `CandidateDetailPage` | `VERIFIED` (بطاقات المرشحين الخمسة، التفاصيل، وتحدي TurnBox بقفزة النتيجة من 78% إلى 91%) |
| B0.3.9 | `ComparisonPage`, `ReRankingPage` | `VERIFIED` (البصمة المزدوجة المتراكبة SVG لمرشحين A vs B، والترتيب الجديد بعد التحدي) |
| B0.3.10 | صفحات `profile/` (Dashboard, Sources, Evidence, EvidenceDetail, Timeline, Gaps, Opportunities, Passport) | `VERIFIED` (التبويبات السبعة كاملة مع رسم التطور الزمني SVG عبر 16 شهراً وبديل السيرة الذاتية) |

### B0.4 — مكونات النطاق (Domain Components)
| # | المهمة | الحالة |
|---|---|---|
| B0.4.1 | `EvidenceCard`, `EvidenceList` | `VERIFIED` (مدمجة في صفحات الملف الشخصي وسجل الأدلة) |
| B0.4.2 | `CandidateCard` | `VERIFIED` (مدمجة في قائمة المرشحين وتفاصيل المرشح) |
| B0.4.3 | `CapabilityCard`, `SkillTag`, `SkillGap` | `VERIFIED` (مدمجة في صفحات القدرات وفجوتي) |
| B0.4.4 | `MatchScore`, `MatchExplanation` | `VERIFIED` (مدمجة في النتيجة والترتيب الجديد وتفاصيل المرشح) |
| B0.4.5 | `CapabilityDNA`, `CapabilityTimeline` | `VERIFIED` (مدمجة كرسومات SVG تفاعلية في Skill DNA وTimeline) |

### B0.5 — النوافذ العلوية (Overlays)
| # | المهمة | الحالة |
|---|---|---|
| B0.5.1 | `Modal` الأساسي (focus trap, escape, إلخ) | `VERIFIED` |
| B0.5.2 | `CmdPalette` (Ctrl+K) | `VERIFIED` (مربوط في MainLayout مع استماع عام لاختصار Ctrl+K عبر التطبيق كاملاً) |
| B0.5.3 | `InviteModal`, `ShareBox` | `VERIFIED` (نافذة دعوة المرشح لاختبار عملي + نسخ رابط جواز القدرات) |
| B0.5.7 | `ConfirmBox` | `VERIFIED` (مربوط في SimulationPage لتأكيد المغادرة أثناء سريان المؤقت) |
| B0.5.8 | `GradingOverlay` | `VERIFIED` (مربوط في EvaluationPage كشاشة تقييم انتقالية قبل عرض النتائج) |
| B0.5.9 | `StateBox` | `VERIFIED` (جاهز للاستدعاء لعرض حالات الفراغ أو الأخطاء الحرجة) |
| B0.5.10 | تفكيك `ProfilePage` إلى 7 تبويبات مع Container خفيف | `VERIFIED` (DashboardTab, SourcesTab, EvidenceTab, EvidenceDetailTab, TimelineTab, GapsTab, OpportunitiesTab, PassportTab + profile-data.ts) |

### B0.6 — البيانات التجريبية وطبقة الخدمات
| # | المهمة | الحالة |
|---|---|---|
| B0.6.1 | استخراج كل البيانات الثابتة من `prototype.html` مع أنواع TypeScript | `VERIFIED` (مدمجة ومطابقة 100%) |
| B0.6.2 | إنشاء طبقة `services/` بواجهة تدعم استبدال Mock بـ API لاحقاً | `VERIFIED` |

### B0.7 — الوصولية والفحص النهائي لـ B0
| # | المهمة | الحالة |
|---|---|---|
| B0.7.1 | مراجعة شاملة للوصولية (Accessibility) على كل الصفحات | `VERIFIED` (أدوار ARIA وتسميات SVG ومفاتيح التفاعل) |
| B0.7.2 | مراجعة شاملة لـ RTL على كل مكوّن | `VERIFIED` (`dir="rtl"` وتنسيقات CSS منطقية) |
| B0.7.3 | فحص شامل كأدمن (بروتوكول القسم 43 في `قواعد.md`) لكل ميزة في B0 | `VERIFIED` (فحص آلي شامل عبر Chrome CDP لجميع الـ 23 واجهة مع 0 أخطاء) |

---

## مرحلة Phase 1 — Proof Core: من التسجيل حتى Master Profile قابل للتفسير

### P1.1 — البنية التحتية والمكونات الأساسية (UI & Domain Primitives)
| # | المهمة | الحالة |
|---|---|---|
| P1.1.1 | مكوّن `Button` (بمساحات لمس $\ge 44\text{px}$، حالات تحميل وتفاعل سلس) | `VERIFIED` |
| P1.1.2 | مكوّن `Badge` (لأوسمة الإثبات `--proof` والفجوات `--gap`) | `VERIFIED` |
| P1.1.3 | مكوّن `Bar` (شريط التقدم الدلالي بالألوان المبرهنة) | `VERIFIED` |
| P1.1.4 | مكوّن `Ring` (حلقة التقدم الشعاعية SVG للـ MatchScore والموثوقية) | `VERIFIED` |
| P1.1.5 | مكوّنات `Skeleton`, `EmptyState`, `ErrorState` مع دعم المحاولة الفورية | `VERIFIED` |
| P1.1.6 | مكوّن `GithubIcon` (SVG خالص بدون إيموجي ومطابق لمعايير النظام) | `VERIFIED` |
| P1.1.7 | مكونات النطاق: `CapabilityCard`, `EvidenceCard`, `MatchScore`, `MatchExplanation`, `GapCard`, `ProfileHeader`, `VerificationBadge` | `VERIFIED` |

### P1.2 — طبقة الخدمات والتخزين المحلي المستمر (Services Layer)
| # | المهمة | الحالة |
|---|---|---|
| P1.2.1 | تعريف أنواع TypeScript المطابقة لمخططات FastAPI (`src/services/types.ts`) | `VERIFIED` |
| P1.2.2 | بناء مخزن البيانات الدائم في التخزين المحلي `QudraStore` (`src/services/store.ts`) | `VERIFIED` |
| P1.2.3 | خدمات `AuthService`, `CapabilitiesService`, `EvidenceService`, `GitHubService`, `MasterProfileService` | `VERIFIED` |

### P1.3 — شاشات الهوية والتسجيل (Auth & Onboarding Loop)
| # | المهمة | الحالة |
|---|---|---|
| P1.3.1 | تحديث `SignUpPage` (Q02) بتأكيد كلمة المرور وشروط الخدمة | `VERIFIED` |
| P1.3.2 | ربط `LoginPage` (Q03) مع `AuthService` وخيار استعادة كلمة المرور | `VERIFIED` |
| P1.3.3 | شاشة التحقق من البريد `EmailVerificationPage` (Q04) برمز 4 أرقام ومؤقت إعادة الإرسال | `VERIFIED` |
| P1.3.4 | شاشة تعريف الهوية المهنية `BasicIdentityPage` (Q05) بالمسمى والنبذة والصورة | `VERIFIED` |
| P1.3.5 | شاشة تحديد الهدف `FirstIntentPage` (Q06) مع مسار GitHub الموصى به | `VERIFIED` |

### P1.4 — لوحة التحكم والاستكشاف (Core Hub & Discovery)
| # | المهمة | الحالة |
|---|---|---|
| P1.4.1 | لوحة التحكم للمستخدم `HomePage` (Q07) بمقاييس الكفاءات ودعوة الربط | `VERIFIED` |
| P1.4.2 | شاشة استكشاف الكفاءات `DiscoverPage` (Q08) بالفلترة حسب التخصص والأدلة | `VERIFIED` |
| P1.4.3 | دليل الكفاءات والخبراء `PeopleDirectoryPage` (Q09) | `VERIFIED` |
| P1.4.4 | الملف العام للكفاءة المعتمدة `PublicProfilePage` (Q10) وزر دعوة لمشروع | `VERIFIED` |

### P1.5 — مسار أدلة GitHub ومسح المستودعات (GitHub Evidence Loop)
| # | المهمة | الحالة |
|---|---|---|
| P1.5.1 | مؤشر اكتمال الملف المهاري `ProfileCompletionPage` (Q12) ومحطات رفع الموثوقية | `VERIFIED` |
| P1.5.2 | بوابة الربط مع GitHub وضمانات الخصوصية `GitHubConnectPage` (Q14) | `VERIFIED` |
| P1.5.3 | شاشة اختيار المستودعات البرمجية `RepoSelectPage` (Q15) | `VERIFIED` |
| P1.5.4 | شاشة أنيميشن المسح الحي متعدد المراحل `GitHubScanPage` (Q16) | `VERIFIED` |
| P1.5.5 | نتائج المسح والمهارات المستخرجة `GitHubResultsPage` (Q17) | `VERIFIED` |
| P1.5.6 | تفاصيل المستودع الممسوح وتحليل الدوال `RepoDetailPage` (Q18) | `VERIFIED` |

### P1.6 — جوهر الملف المهاري الرئيسي (Master Profile Core)
| # | المهمة | الحالة |
|---|---|---|
| P1.6.1 | الملف المهاري الكامل `MasterProfilePage` (Q27) بالتبويبات الأربعة (مهارات، أدلة، DNA، سجل زمني) | `VERIFIED` |
| P1.6.2 | تفاصيل المهارة المبرهنة والأدلة المسندة لها `CapabilityDetailPage` (Q28) | `VERIFIED` |
| P1.6.3 | أبعاد الحمض المهاري والبصمة الهندسية `MasterDnaPage` (Q29) | `VERIFIED` |
| P1.6.4 | السجل الزمني التراكمي للأدلة `MasterTimelinePage` (Q30) | `VERIFIED` |
| P1.6.5 | محرك التفسير ومعادلة النقاط `WhyThisLevelPage` (Q31) | `VERIFIED` |

### P1.7 — بوابات الجودة والتسليم (Quality Gates)
| # | المهمة | الحالة |
|---|---|---|
| P1.7.1 | فحص الأنواع الصارم `npm run typecheck` بصفر أخطاء | `VERIFIED` |
| P1.7.2 | فحص الأكواد والأسلوب `npm run lint` بصفر أخطاء وصفر تحذيرات | `VERIFIED` |
| P1.7.3 | بناء حزمة الإنتاج `npm run build` بنجاح كامل لجميع الـ 1971 وحدة | `VERIFIED` |

### P1.8 — التحقق والتصليب (Verification & Hardening) — 2026-09-10
| # | المهمة | الحالة |
|---|---|---|
| P1.8.1 | فحص Supabase: `grep -ri "supabase"` → صفر نتائج | `VERIFIED` |
| P1.8.2 | توحيد مصادر البيانات: البحث عن بيانات وهمية متوازية → صفر نتائج، مصدر وحيد عبر `QudraStore` | `VERIFIED` |
| P1.8.3 | `CandidateDetailPage` يقرأ `:id` ويعرض 5 مرشحين مختلفين | `VERIFIED` |
| P1.8.4 | `EvidenceDetailTab` كل دليل له إشارات وتأثير مختلف | `VERIFIED` |
| P1.8.5 | `PassportTab` يستدعي `navigator.clipboard.writeText()` | `VERIFIED` |
| P1.8.6 | `InviteModal` المهارة من بيانات المرشح not hardcoded | `VERIFIED` |
| P1.8.7 | إصلاح مسار يتيم `/analyzing`: حذف `ANALYZING` من `routes.ts` (شاشة التحليل تعمل inline) | `VERIFIED` |
| P1.8.8 | إصلاح مسار يتيم `/invite/:id`: إضافة زر معاينة من `InviteModal` | `VERIFIED` |
| P1.8.9 | `npm run typecheck` 0 أخطاء | `VERIFIED` |
| P1.8.10 | `npm run lint` 0 أخطاء و 0 تحذيرات | `VERIFIED` |
| P1.8.11 | `npm run build` نجاح كامل | `VERIFIED` |

---

## مرحلة Phase 2 — ربط الباك إند الحقيقي + إصلاح الأنواع + تسجيل المسارات (2026-09-12)

### P2.1 — إصلاح أخطاء TypeScript
| # | المهمة | الحالة |
|---|---|---|
| P2.1.1 | إعادة كتابة أنواع Challenge, GapDetail, GrowthPlan, Opportunity, LearningResource في types.ts | `DONE_UNVERIFIED` |
| P2.1.2 | إصلاح tsconfig.json (إزالة baseUrl المتقادم، تصحيح paths) | `DONE_UNVERIFIED` |
| P2.1.3 | إصلاح عرض requirements و evaluationCriteria في صفحات التحديات | `DONE_UNVERIFIED` |
| P2.1.4 | تحديث store.ts ليرجع GrowthPlan بدل GrowthMilestone[] | `DONE_UNVERIFIED` |
| P2.1.5 | `npm run build` بصفر أخطاء | `DONE_UNVERIFIED` |

### P2.2 — فحص وربط الباك إند
| # | المهمة | الحالة |
|---|---|---|
| P2.2.1 | استخراج كل endpoints من Swagger/OpenAPI | `DONE_UNVERIFIED` |
| P2.2.2 | تأكيد ربط 19 endpoint فعلياً (Auth, Users, Capabilities, Projects, Evidence, Problems) | `DONE_UNVERIFIED` |
| P2.2.3 | توثيق 10 فئات BACKEND BLOCKED (Challenges, Candidates, Opportunities, Gaps, Resources, Organizations, Connections, GitHub OAuth, Admin, Email Verification) | `DONE_UNVERIFIED` |
| P2.2.4 | تحديث .env.example للإشارة لـ Render URL | `DONE_UNVERIFIED` |

### P2.3 — تسجيل المسارات وإصلاح التدفق
| # | المهمة | الحالة |
|---|---|---|
| P2.3.1 | تسجيل 39 route غير مسجل في الراوتر (Company, Challenges, Gaps, Opportunities, Resources, Settings, Network, Organization, Admin, System) | `DONE_UNVERIFIED` |
| P2.3.2 | ربط ProblemCreationPage بالباك إند (POST /api/v1/problems) | `DONE_UNVERIFIED` |
| P2.3.3 | ربط ProblemAnalysisPage بالباك إند (GET/POST /api/v1/problems/{id}/analyze) | `DONE_UNVERIFIED` |
| P2.3.4 | ربط ProblemInputPage بالباك إند (إنشاء مشكلة عند التحليل) | `DONE_UNVERIFIED` |

### P2.4 — Loading/Error States
| # | المهمة | الحالة |
|---|---|---|
| P2.4.1 | إضافة Loading/Error states لـ MasterProfilePage | `DONE_UNVERIFIED` |
| P2.4.2 | إضافة Loading/Error states لـ ProblemAnalysisPage | `DONE_UNVERIFIED` |
| P2.4.3 | إضافة Loading state لـ ProblemCreationPage | `DONE_UNVERIFIED` |

### P2.5 — فحص وتوثيق
| # | المهمة | الحالة |
|---|---|---|
| P2.5.1 | فحص Supabase: grep -ri → صفر نتائج | `DONE_UNVERIFIED` |
| P2.5.2 | تحديث STATUS.md | `DONE_UNVERIFIED` |
| P2.5.3 | تحديث CHANGELOG.md | `DONE_UNVERIFIED` |
| P2.5.4 | تحديث TASKS.md | `DONE_UNVERIFIED` |
| P2.5.5 | `npm run build` بصفر أخطاء | `VERIFIED` |

---

## مرحلة FE-P06 — حزمة الإغلاق النهائي (2026-10-12)

### FE-P06.1 — بناء شاشات M18 Company Workspace
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.1.1 | بناء M18OverviewPage (Q-0681) | `VERIFIED` |
| FE-P06.1.2 | بناء M18DetailsPage (Q-0683) | `VERIFIED` |
| FE-P06.1.3 | بناء M18CreatePage (Q-0684) | `VERIFIED` |
| FE-P06.1.4 | بناء M18ResultsPage (Q-0687) | `VERIFIED` |
| FE-P06.1.5 | بناء M18EmptyPage (Q-0709) | `VERIFIED` |
| FE-P06.1.6 | بناء M18ErrorPage (Q-0711) | `VERIFIED` |

### FE-P06.2 — بناء شاشات M19 Candidates Pipeline
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.2.1 | بناء M19OverviewPage (Q-0721) | `VERIFIED` |
| FE-P06.2.2 | بناء M19DetailsPage (Q-0723) | `VERIFIED` |
| FE-P06.2.3 | بناء M19CreatePage (Q-0724) | `VERIFIED` |
| FE-P06.2.4 | بناء M19ResultsPage (Q-0727) | `VERIFIED` |
| FE-P06.2.5 | بناء M19EmptyPage (Q-0749) | `VERIFIED` |
| FE-P06.2.6 | بناء M19ErrorPage (Q-0751) | `VERIFIED` |

### FE-P06.3 — بناء شاشات M23 Community & Exchange
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.3.1 | بناء M23OverviewPage (Q-0881) | `VERIFIED` |
| FE-P06.3.2 | بناء M23DetailsPage (Q-0883) | `VERIFIED` |
| FE-P06.3.3 | بناء M23CreatePage (Q-0884) | `VERIFIED` |
| FE-P06.3.4 | بناء M23ResultsPage (Q-0887) | `VERIFIED` |
| FE-P06.3.5 | بناء M23EmptyPage (Q-0909) | `VERIFIED` |
| FE-P06.3.6 | بناء M23ErrorPage (Q-0911) | `VERIFIED` |

### FE-P06.4 — بناء شاشات M26 Settings & Billing
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.4.1 | بناء M26OverviewPage (Q-1001) | `VERIFIED` |
| FE-P06.4.2 | بناء M26DetailsPage (Q-1003) | `VERIFIED` |
| FE-P06.4.3 | بناء M26CreatePage (Q-1004) | `VERIFIED` |
| FE-P06.4.4 | بناء M26ResultsPage (Q-1007) | `VERIFIED` |
| FE-P06.4.5 | بناء M26EmptyPage (Q-1029) | `VERIFIED` |
| FE-P06.4.6 | بناء M26ErrorPage (Q-1031) | `VERIFIED` |

### FE-P06.5 — تحديث المسارات والراوتر
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.5.1 | تحديث routes.ts (24 مسار جديد) | `VERIFIED` |
| FE-P06.5.2 | تحديث router routes.tsx | `VERIFIED` |

### FE-P06.6 — سكربتات التحقق الآلي
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.6.1 | verify-m18.cjs | `VERIFIED` |
| FE-P06.6.2 | verify-m19.cjs | `VERIFIED` |
| FE-P06.6.3 | verify-m23.cjs | `VERIFIED` |
| FE-P06.6.4 | verify-m26.cjs | `VERIFIED` |
| FE-P06.6.5 | verify-full-vision.cjs (156/156) | `VERIFIED` |

### FE-P06.7 — إصلاحات TypeScript الشاملة
| # | المهمة | الحالة |
|---|---|---|
| FE-P06.7.1 | إصلاح Badge size/style props | `VERIFIED` |
| FE-P06.7.2 | إصلاح Bar style prop | `VERIFIED` |
| FE-P06.7.3 | إصلاح missing imports | `VERIFIED` |
| FE-P06.7.4 | إصلاح store.ts constants | `VERIFIED` |
| FE-P06.7.5 | npm run typecheck → 0 أخطاء | `VERIFIED` |

### FE-P01 — بوابة الانطلاق والاستيراد واللوحة الرئيسية (18 شاشة)
| # | المهمة | الحالة |
|---|---|---|
| FE-P01.1.1 | خدمة `gaps-data.ts` (الفجوة الكبرى + الإجراء التالي + الثقة/المجاهيل) | `VERIFIED` (Playwright 6/6 + typecheck 0) |
| FE-P01.1.2 | مسارات M09/M04/M02 في `routes.ts` + `routes.tsx` (17 مساراً جديداً) | `VERIFIED` |
| FE-P01.2.1 | بناء M09OverviewPage (Q-0321) | `VERIFIED` |
| FE-P01.2.2 | بناء M09DetailsPage (Q-0323, fallback للفجوة الأساسية) | `VERIFIED` |
| FE-P01.2.3 | بناء M09CreatePage (Q-0324) | `VERIFIED` |
| FE-P01.2.4 | بناء M09ResultsPage (Q-0327) | `VERIFIED` |
| FE-P01.2.5 | بناء M09EmptyPage (Q-0349) | `VERIFIED` |
| FE-P01.2.6 | بناء M09ErrorPage (Q-0351) | `VERIFIED` |
| FE-P01.3.1 | بناء M04OverviewPage (Q-0121) | `VERIFIED` |
| FE-P01.3.2 | بناء M04DetailsPage (Q-0123, fallback لمصدر linkedin) | `VERIFIED` |
| FE-P01.3.3 | بناء M04CreatePage (Q-0124: ZIP + روابط + PAT بالذاكرة فقط) | `VERIFIED` |
| FE-P01.3.4 | بناء M04ResultsPage (Q-0127) | `VERIFIED` |
| FE-P01.3.5 | بناء M04EmptyPage (Q-0149 — النص الحرفي بانتظار حسين، راجع DECISIONS 015) | `VERIFIED` (بشرط معلّق على النص) |
| FE-P01.3.6 | بناء M04ErrorPage (Q-0151: تعافٍ دون فقدان الملف) | `VERIFIED` |
| FE-P01.4.1 | بناء M02DetailsPage (Q-0043) | `VERIFIED` |
| FE-P01.4.2 | بناء M02CreatePage (Q-0044 تخصيص) | `VERIFIED` |
| FE-P01.4.3 | بناء M02ResultsPage (Q-0047 ملخص) | `VERIFIED` |
| FE-P01.4.4 | بناء M02EmptyPage (Q-0069) | `VERIFIED` |
| FE-P01.4.5 | بناء M02ErrorPage (Q-0071) | `VERIFIED` |
| FE-P01.5.1 | التفاف ErrorBoundary (MainLayout Outlet + App RouterProvider) | `VERIFIED` |
| FE-P01.6.1 | verify-m09.cjs (6/6 + 0 console errors) | `VERIFIED` |
| FE-P01.6.2 | verify-m04.cjs (6/6 + SECURITY-PASS لا PAT مخزّن) | `VERIFIED` |
| FE-P01.6.3 | verify-m02.cjs (6/6 + 0 console errors) | `VERIFIED` |
| FE-P01.6.4 | npm run typecheck → 0 أخطاء (قبل/بعد ErrorBoundary) | `VERIFIED` |
