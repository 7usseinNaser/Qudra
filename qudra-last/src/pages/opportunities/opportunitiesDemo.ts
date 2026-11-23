/**
 * opportunitiesDemo: فرص سارة (UIUX 2026-11-14). الفرصة الأولى هي مشكلة المنارة نفسها من جهة سارة،
 * فتلتقي القصتان: الجهة ترى سارة مرشحة، وسارة ترى المشكلة فرصة.
 */
import { PROBLEM_DEMO } from '../../components/domain/problemDemo'
import type { ProofState } from '../../components/domain/ProofStrip'

export type OppKind = 'project' | 'challenge' | 'job'

export interface Opportunity {
  id: string
  title: string
  company: string
  verified: boolean
  kind: OppKind
  /** المدة أو الدوام */
  term: string
  reward: string
  deadline: string
  caps: { name: string; weight: number }[]
  /** تغطية سارة لقدرات الفرصة */
  coverage: ProofState[]
  score: number
  /** كورس في «تعلّم» يسدّ الفجوة */
  closeWith?: string
  hue: string
  /** وصف الفرصة بلغة الجهة */
  about: string
}

const sara = PROBLEM_DEMO.candidates[0]

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'o-uni', title: PROBLEM_DEMO.title, company: 'شركة المنارة التقنية', verified: true,
    kind: 'project', term: '8 أسابيع', reward: 'عقد مشروع', deadline: 'خلال 6 أيام',
    caps: PROBLEM_DEMO.caps.map((c) => ({ name: c.name, weight: c.weight })),
    coverage: sara.coverage, score: sara.score, closeWith: 'واجهة يفهمها الطالب من أول مرة', hue: '#0B6B6A',
    about: PROBLEM_DEMO.description,
  },
  {
    id: 'o-peak', title: 'تحدٍّ: نقطة نهاية تتحمّل 10 آلاف طلب في الدقيقة', company: 'شركة المنارة التقنية', verified: true,
    kind: 'challenge', term: '3 ساعات', reward: '300$ + دليل في ملفك', deadline: 'خلال 5 أيام',
    caps: [{ name: 'FastAPI & Microservices', weight: 60 }, { name: 'Backend Architecture', weight: 40 }],
    coverage: ['proven', 'gap'], score: 78, closeWith: 'خدمات تتحمّل يوم الذروة', hue: '#0B6B6A',
    about: 'تحدٍّ عملي مُقيَّم بمعايير مكتوبة مسبقاً. تبني نقطة نهاية تتحمّل 10 آلاف طلب في الدقيقة دون أن يتجاوز زمن الاستجابة 300ms. من ينجح يحصل على دليل في ملفه، وندعو الأفضل للمقابلة.',
  },
  {
    id: 'o-search', title: 'تحسين أداء منصة البحث', company: 'روّاد للبرمجيات', verified: true,
    kind: 'job', term: 'دوام كامل، عن بُعد', reward: 'راتب حسب الخبرة', deadline: 'مفتوحة',
    caps: [{ name: 'PostgreSQL & Database Design', weight: 35 }, { name: 'FastAPI & Microservices', weight: 30 }, { name: 'Docker & DevOps', weight: 20 }, { name: 'Observability', weight: 15 }],
    coverage: ['proven', 'proven', 'proven', 'gap'], score: 85, hue: '#3E7CB1',
    about: 'منصة البحث عندنا تبطؤ مع نمو البيانات. نبحث عمّن أثبت تحسين أداء قواعد البيانات وبناء خدمات خلفية مستقرة، للعمل ضمن فريق صغير عن بُعد.',
  },
  {
    id: 'o-clinic', title: 'لوحة متابعة مواعيد العيادات', company: 'نبض الصحية', verified: false,
    kind: 'project', term: '5 أسابيع', reward: 'عقد مشروع', deadline: 'خلال 12 يوماً',
    caps: [{ name: 'Frontend (React)', weight: 45 }, { name: 'UI/UX Design', weight: 30 }, { name: 'FastAPI & Microservices', weight: 25 }],
    coverage: ['claimed', 'gap', 'proven'], score: 61, closeWith: 'واجهة يفهمها الطالب من أول مرة', hue: '#C2577A',
    about: 'لوحة يتابع فيها موظفو العيادات المواعيد اليومية والإلغاءات. نحتاج واجهة سريعة وواضحة على الجوال، وخدمة خلفية بسيطة.',
  },
]
