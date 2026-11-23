/**
 * communityDemo: منشورات «المجتمع» (UIUX 2026-11-14). نفس أشخاص العالم الواحد.
 * الترتيب الشهري يُحسب من الأدلة الموثّقة فقط، لا من عدد المنشورات أو التفاعل.
 */
export type PostKind = 'question' | 'evidence' | 'challenge' | 'opportunity'

export interface Post {
  id: string
  kind: PostKind
  author: string
  authorTitle: string
  time: string
  title: string
  body: string
  /** أسماء القدرات المرتبطة */
  tags: string[]
  helpful: number
  replies: number
  pinned?: boolean
  /** منشور دليل: يفتح الإيصال */
  receiptId?: string
  receiptStamp?: 'proven' | 'partial'
  /** منشور تحدٍّ */
  deadline?: string
  joined?: number
}

export const POSTS: Post[] = [
  {
    id: 'p0', kind: 'question', pinned: true,
    author: 'فريق قُدرة', authorTitle: 'مشرف المجتمع', time: 'مثبّت',
    title: 'كيف تحوّل ما تعرفه إلى دليل في 3 خطوات',
    body: 'اربط مستودعاً، أو أنهِ تحدياً عملياً، أو اطلب تقييماً شفهياً. كل خطوة تظهر في ملفك بإيصال يمكن لأي شركة فتحه.',
    tags: [], helpful: 128, replies: 34,
  },
  {
    id: 'p1', kind: 'evidence',
    author: 'سارة المنصوري', authorTitle: 'Senior Backend Engineer', time: 'قبل ساعتين',
    title: 'نظام تسجيل المواد صمد في يوم الذروة',
    body: '8,214 طالباً في يوم واحد، وأقصى زمن استجابة 310ms. كتبت ما تعلمته عن الطوابير والتخزين المؤقت في الإيصال.',
    tags: ['FastAPI & Microservices'], helpful: 47, replies: 12,
    receiptId: 'ev-sara-registration', receiptStamp: 'proven',
  },
  {
    id: 'p2', kind: 'challenge',
    author: 'شركة المنارة التقنية', authorTitle: 'جهة موثّقة', time: 'أمس',
    title: 'تحدٍّ مفتوح: نقطة نهاية تتحمّل 10 آلاف طلب في الدقيقة',
    body: 'تحدٍّ عملي مُقيَّم بمعايير مكتوبة مسبقاً. من ينجح فيه يحصل على دليل في ملفه، وندعو الأفضل للمقابلة.',
    tags: ['FastAPI & Microservices', 'Backend Architecture'], helpful: 31, replies: 8,
    deadline: 'ينتهي بعد 5 أيام', joined: 23,
  },
  {
    id: 'p3', kind: 'question',
    author: 'ماجد الشمري', authorTitle: 'Mid Backend Developer', time: 'أمس',
    title: 'هل يُحتسب تحدي Node.js لقدرة FastAPI؟',
    body: 'أنهيت تحدي Node.js بدرجة 84، لكن الإيصال قال «مثبت جزئياً». ما الذي ينقص ليصير مثبتاً بالكامل؟',
    tags: ['FastAPI & Microservices'], helpful: 19, replies: 6,
  },
  {
    id: 'p4', kind: 'evidence',
    author: 'ريم القحطاني', authorTitle: 'Frontend Developer', time: 'قبل يومين',
    title: 'جدول دراسي يعمل دون اتصال',
    body: 'نشرت التطبيق، 1,200 مستخدم، وLighthouse 96. أبحث عن فريق يحتاج واجهة طلاب.',
    tags: ['Frontend (React)'], helpful: 28, replies: 5,
    receiptId: 'ev-reem-offline', receiptStamp: 'proven',
  },
  {
    id: 'p5', kind: 'opportunity',
    author: 'شركة المنارة التقنية', authorTitle: 'جهة موثّقة', time: 'قبل 3 أيام',
    title: 'نبحث عمّن يملك دليلاً على UI/UX لمنصة جامعية',
    body: 'القدرة الوحيدة الناقصة في فريقنا. إن كان لديك دليل، أو تريد إثباتها بتحدٍّ قصير، اكتب لنا هنا.',
    tags: ['UI/UX Design'], helpful: 15, replies: 9,
  },
]

export const LEADERS = [
  { name: 'سارة المنصوري', proofs: 4 },
  { name: 'ريم القحطاني', proofs: 3 },
  { name: 'محمد الدوسري', proofs: 2 },
  { name: 'سارة العتيبي', proofs: 2 },
  { name: 'ماجد الشمري', proofs: 1 },
]
