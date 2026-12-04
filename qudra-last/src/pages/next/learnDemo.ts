/**
 * learnDemo: كورسات «تعلّم» لسارة (UIUX 2026-11-14). بيانات توضيحية من نفس العالم الواحد.
 * كل كورس مربوط بقدرة في ملفها، وآخر درس فيه تحدٍّ عملي يتحول إلى دليل.
 */
export type CourseKind = 'gap' | 'claimed' | 'done'

export interface Course {
  id: string
  title: string
  /** القدرة التي يخدمها */
  capability: string
  kind: CourseKind
  lessons: string[]
  /** عدد الدروس المكتملة */
  done: number
  /** التحدي الأخير الذي يصنع الدليل */
  challenge: string
  gain: number
  minutes: number
  /** إيصال الدليل حين يكتمل */
  receiptId?: string
  hue: string
}

export const COURSES: Course[] = [
  {
    id: 'backend-arch',
    title: 'خدمات تتحمّل يوم الذروة',
    capability: 'Backend Architecture',
    kind: 'gap',
    lessons: ['لماذا تسقط الخدمات في الذروة', 'الطوابير والعمل غير المتزامن', 'التخزين المؤقت الذكي', 'قياس الحمل قبل أن يقيسك المستخدم', 'التوسع الأفقي بلا ألم', 'التحدي: نقطة نهاية تتحمّل 10 آلاف طلب'],
    done: 2,
    challenge: 'FastAPI High-Concurrency Endpoint',
    gain: 14,
    minutes: 95,
    hue: '#3E7CB1',
  },
  {
    id: 'k8s',
    title: 'Kubernetes من الكتابة إلى الإثبات',
    capability: 'Kubernetes',
    kind: 'claimed',
    lessons: ['ما الذي يحلّه Kubernetes فعلاً', 'Pods وDeployments', 'الشبكات والخدمات', 'الإعدادات والأسرار', 'المراقبة', 'الترقية بلا توقف', 'التحدي: نشر خدمة بثلاث نسخ'],
    done: 0,
    challenge: 'نشر خدمة بثلاث نسخ وترقيتها بلا توقف',
    gain: 9,
    minutes: 120,
    hue: '#6D5BD0',
  },
  {
    id: 'ux-dev',
    title: 'واجهة يفهمها الطالب من أول مرة',
    capability: 'UI/UX Design',
    kind: 'gap',
    lessons: ['اقرأ الشاشة كما يقرؤها مستخدم مستعجل', 'الترتيب قبل الألوان', 'النماذج التي لا تُغضب', 'اختبار مع 5 أشخاص', 'التحدي: أعد تصميم شاشة تسجيل المواد'],
    done: 0,
    challenge: 'إعادة تصميم شاشة تسجيل المواد',
    gain: 6,
    minutes: 70,
    hue: '#C2577A',
  },
  {
    id: 'docker-prod',
    title: 'Docker في الإنتاج',
    capability: 'Docker & Containerization',
    kind: 'done',
    lessons: ['صور صغيرة وآمنة', 'Compose للتطوير', 'الصحة وإعادة التشغيل', 'التحدي: خدمة بثلاث حاويات'],
    done: 4,
    challenge: 'خدمة بثلاث حاويات تعيد تشغيل نفسها',
    gain: 8,
    minutes: 60,
    hue: '#4F7F5A',
  },
]
