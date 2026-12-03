/**
 * problemDemo: «العالم التوضيحي الواحد» (UIUX 2026-11-14).
 * شركة واحدة (المنارة التقنية)، ومشكلة واحدة (منصة جامعية)، ونفس الأشخاص في كل الصفحات.
 * البطلة: سارة المنصوري، وهي نفسها مستخدمة مساحة المهندس في البيانات التجريبية.
 * يستبدلها فريق الفرونت بنتيجة الـAPI في مكان واحد.
 */
import type { ProofState } from './ProofStrip'

export interface ProblemCap {
  name: string
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT'
  /** الوزن في المطابقة (مجموعها 100) */
  weight: number
  /** لماذا تحتاجها هذه المشكلة، بلغة صاحب المشكلة */
  why: string
  /** كم مرشحاً أثبتها بدليل */
  provenBy: number
  /** كم مرشحاً كتبها فقط */
  claimedBy: number
}

export interface ProblemCandidate {
  id: string
  /** إيصال أقوى دليل (صفحة /evidence/:id) */
  evidenceId?: string
  name: string
  title: string
  score: number
  proof: string
  source: string
  coverage: ProofState[]
  similar: string[]
}

export const PROBLEM_DEMO = {
  id: 'p-uni',
  title: 'منصة جامعية للمواد والمواعيد',
  description:
    'نريد منصة ويب يجد فيها الطلاب موادهم الدراسية ومواعيد المحاضرات والاختبارات في مكان واحد، مع تنبيهات قبل كل موعد.',
  domain: 'التعليم',
  /** المراحل المكتملة من 4: الوصف، القدرات، المرشحون، الفريق */
  done: 2,
  complexity: 'متوسط إلى عالٍ',
  missing: ['عدد الطلاب المتوقع في وقت الذروة', 'هل تحتاج المنصة واجهة باللغة الإنجليزية؟'],
  caps: [
    { name: 'FastAPI & Microservices', level: 'ADVANCED', weight: 30, why: 'الخدمة الخلفية تتحمّل ذروة التسجيل في بداية الفصل', provenBy: 2, claimedBy: 1 },
    { name: 'PostgreSQL & Database Design', level: 'ADVANCED', weight: 25, why: 'ربط الطالب بمواده ومواعيدها أثقل جزء في البيانات', provenBy: 1, claimedBy: 0 },
    { name: 'Frontend (React)', level: 'INTERMEDIATE', weight: 20, why: 'جدول ومواعيد تعمل جيداً على الجوال', provenBy: 0, claimedBy: 3 },
    { name: 'Docker & DevOps', level: 'INTERMEDIATE', weight: 15, why: 'نشر مستقر وتنبيهات تصل في وقتها', provenBy: 1, claimedBy: 1 },
    { name: 'UI/UX Design', level: 'BEGINNER', weight: 10, why: 'تجربة بسيطة لطالب مستعجل', provenBy: 0, claimedBy: 0 },
  ] as ProblemCap[],
  candidates: [
    {
      id: 'sara', name: 'سارة المنصوري', title: 'Senior Backend Engineer', score: 90, evidenceId: 'ev-sara-registration',
      proof: 'بنت نظام تسجيل مواد خدم 8 آلاف طالب في يوم الذروة', source: 'مشروع منجز',
      coverage: ['proven', 'proven', 'claimed', 'proven', 'gap'], similar: ['منصة تعليمية', 'نظام إدارة'],
    },
    {
      id: 'mohammed', name: 'محمد الدوسري', title: 'Senior Backend Developer', score: 82, evidenceId: 'ev-mohammed-rest',
      proof: 'صمّم واجهات REST لتطبيق جامعي بزمن استجابة أقل من 200ms', source: 'مستودع منشور',
      coverage: ['proven', 'gap', 'claimed', 'claimed', 'gap'], similar: ['تطبيق جامعي'],
    },
    {
      id: 'majid', name: 'ماجد الشمري', title: 'Mid Backend Developer', score: 72, evidenceId: 'ev-majid-node',
      proof: 'أنهى تحدياً عملياً في Node.js بدرجة 84 من 100', source: 'تحدٍّ مُقيَّم',
      coverage: ['claimed', 'gap', 'claimed', 'gap', 'gap'], similar: ['متجر إلكتروني'],
    },
  ] as ProblemCandidate[],
  /** مرشحون إضافيون متاحون لتكوين الفريق (يكمّلون المرشحين الثلاثة) */
  pool: [
    {
      id: 'reem', name: 'ريم القحطاني', title: 'Frontend Developer', score: 78, evidenceId: 'ev-reem-offline',
      proof: 'بنت واجهة جدول دراسي تعمل دون اتصال على الجوال', source: 'مشروع منجز',
      coverage: ['gap', 'gap', 'proven', 'gap', 'claimed'], similar: ['تطبيق جامعي'],
    },
    {
      id: 'sara-o', name: 'سارة العتيبي', title: 'Full Stack Developer', score: 74,
      proof: 'أطلقت لوحة متابعة بـ React يستخدمها 300 موظف يومياً', source: 'مستودع منشور',
      coverage: ['claimed', 'claimed', 'proven', 'gap', 'gap'], similar: ['لوحة تحكم'],
    },
  ] as ProblemCandidate[],
}

const RANK: Record<ProofState, number> = { proven: 2, claimed: 1, gap: 0 }
/** تغطية الفريق: أفضل حالة لكل قدرة بين أعضائه */
export const teamCoverage = (members: ProblemCandidate[], capsCount: number): ProofState[] =>
  Array.from({ length: capsCount }, (_, k) =>
    members.reduce<ProofState>((best, m) => (RANK[m.coverage[k]] > RANK[best] ? m.coverage[k] : best), 'gap'),
  )

/** حالة كل قدرة على مستوى المشكلة: مثبتة إن أثبتها أحد، مكتوبة إن كتبها أحد فقط، وإلا فجوة */
export const problemCoverage = (caps: ProblemCap[]): ProofState[] =>
  caps.map((c) => (c.provenBy > 0 ? 'proven' : c.claimedBy > 0 ? 'claimed' : 'gap'))

/* لون ثابت لكل شخص (بعيد عن الفيروزي والأصفر لأن لهما معنى) */
const HUES = ['#6D5BD0', '#C2577A', '#3E7CB1', '#9A6B2F', '#4F7F5A']
export const hueFor = (name: string) => HUES[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % HUES.length]

/* ─── إيصالات الأدلة (صفحة /evidence/:id) ─── */
export type ReceiptMethod = 'challenge' | 'repo' | 'project' | 'oral'

export interface Receipt {
  id: string
  person: string
  personTitle: string
  capability: string
  /** ما أُثبت، في جملة */
  claim: string
  method: ReceiptMethod
  /** كيف تحققنا، خطوة بخطوة */
  checks: { label: string; detail: string; ok: boolean }[]
  /** أرقام من الدليل نفسه */
  facts: { label: string; value: string }[]
  artifact: { label: string; href: string }
  verifiedBy: string
  verifiedAt: string
  /** في أي مشكلات يُحتسب هذا الدليل */
  countsFor: string[]
  weight: number
}

export const RECEIPTS: Receipt[] = [
  {
    id: 'ev-sara-registration',
    person: 'سارة المنصوري', personTitle: 'Senior Backend Engineer',
    capability: 'FastAPI & Microservices',
    claim: 'بنت نظام تسجيل مواد خدم 8 آلاف طالب في يوم الذروة دون توقف',
    method: 'project',
    checks: [
      { label: 'المستودع موجود وعام', detail: '214 commit على مدى 5 أشهر، أغلبها باسمها', ok: true },
      { label: 'الكود يعمل', detail: 'شغّلنا الاختبارات: 138 من 140 ناجحة', ok: true },
      { label: 'الأثر حقيقي', detail: 'سجل خادم يوم الذروة: 8,214 طالباً، وأقصى زمن استجابة 310ms', ok: true },
      { label: 'المساهمة شخصية', detail: 'صاحبة 82% من كود الخدمات الخلفية', ok: true },
    ],
    facts: [
      { label: 'طلاب في الذروة', value: '8,214' },
      { label: 'زمن الاستجابة', value: '310ms' },
      { label: 'تغطية الاختبارات', value: '87%' },
    ],
    artifact: { label: 'sara-dev/course-registration', href: 'https://github.com/' },
    verifiedBy: 'محرّك قُدرة + مراجعة مهندس',
    verifiedAt: '2026-10-21',
    countsFor: ['منصة جامعية للمواد والمواعيد', 'تحسين أداء منصة البحث'],
    weight: 30,
  },
  {
    id: 'ev-mohammed-rest',
    person: 'محمد الدوسري', personTitle: 'Senior Backend Developer',
    capability: 'FastAPI & Microservices',
    claim: 'صمّم واجهات REST لتطبيق جامعي بزمن استجابة أقل من 200ms',
    method: 'repo',
    checks: [
      { label: 'المستودع موجود وعام', detail: '96 commit، و11 نقطة نهاية موثّقة', ok: true },
      { label: 'الأداء مقاس', detail: 'اختبار حمل مرفق: 180ms في المتوسط', ok: true },
      { label: 'المساهمة شخصية', detail: 'مستودع فردي', ok: true },
    ],
    facts: [{ label: 'نقاط نهاية', value: '11' }, { label: 'متوسط الاستجابة', value: '180ms' }],
    artifact: { label: 'mdosari/uni-api', href: 'https://github.com/' },
    verifiedBy: 'محرّك قُدرة', verifiedAt: '2026-09-30',
    countsFor: ['منصة جامعية للمواد والمواعيد'], weight: 30,
  },
  {
    id: 'ev-majid-node',
    person: 'ماجد الشمري', personTitle: 'Mid Backend Developer',
    capability: 'FastAPI & Microservices',
    claim: 'أنهى تحدياً عملياً في Node.js بدرجة 84 من 100',
    method: 'challenge',
    checks: [
      { label: 'التحدي مُقيَّم', detail: 'معايير مكتوبة مسبقاً، لا إجابة نموذجية', ok: true },
      { label: 'الوقت محدود', detail: 'أنهاه في 2 ساعة و10 دقائق من 3 ساعات', ok: true },
      { label: 'يطابق القدرة المطلوبة', detail: 'جزئياً: Node.js لا FastAPI', ok: false },
    ],
    facts: [{ label: 'الدرجة', value: '84/100' }, { label: 'المدة', value: '2:10' }],
    artifact: { label: 'تسليم التحدي', href: '#' },
    verifiedBy: 'محرّك قُدرة', verifiedAt: '2026-10-02',
    countsFor: ['منصة جامعية للمواد والمواعيد'], weight: 30,
  },
  {
    id: 'ev-reem-offline',
    person: 'ريم القحطاني', personTitle: 'Frontend Developer',
    capability: 'Frontend (React)',
    claim: 'بنت واجهة جدول دراسي تعمل دون اتصال على الجوال',
    method: 'project',
    checks: [
      { label: 'التطبيق منشور', detail: 'رابط حي، ويعمل دون اتصال بعد أول تحميل', ok: true },
      { label: 'المساهمة شخصية', detail: 'كامل الواجهة', ok: true },
    ],
    facts: [{ label: 'مستخدمون', value: '1,200' }, { label: 'Lighthouse', value: '96' }],
    artifact: { label: 'reem-q/timetable-pwa', href: 'https://github.com/' },
    verifiedBy: 'محرّك قُدرة', verifiedAt: '2026-10-11',
    countsFor: ['منصة جامعية للمواد والمواعيد'], weight: 20,
  },
]

export const receiptById = (id?: string) => RECEIPTS.find((r) => r.id === id) ?? RECEIPTS[0]

/* الفجوة التالية لسارة (مساحة المهندس): مشتركة بين الرئيسية وملفي حتى تتطابق النسبة */
export const NEXT_GAP = {
  id: 'gap-backend-architecture',
  name: 'Backend Architecture',
  challenge: 'FastAPI High-Concurrency Endpoint',
  gain: 14,
}
