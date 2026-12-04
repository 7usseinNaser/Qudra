/**
 * projectsDemo: «المشاريع / مشاريعي» (UIUX 2026-11-14). نفس العالم الواحد:
 * المشروع الجاري هو مشكلة المنارة بعد اختيار الفريق، والمشروع السابق هو دليل سارة الأقوى.
 * هنا تُغلق الحلقة: التسليم المقبول يتحول إلى أدلة في ملفات الفريق.
 */
import { PROBLEM_DEMO } from '../../components/domain/problemDemo'

export const ACTIVE = {
  id: 'pr-uni',
  title: PROBLEM_DEMO.title,
  company: 'شركة المنارة التقنية',
  week: 3,
  weeks: 8,
  milestones: [
    { title: 'تصميم البيانات', state: 'done' as const },
    { title: 'خدمة التسجيل', state: 'done' as const },
    { title: 'واجهة الجدول', state: 'current' as const },
    { title: 'التنبيهات', state: 'todo' as const },
    { title: 'الإطلاق', state: 'todo' as const },
  ],
  team: [
    { name: 'سارة المنصوري', role: 'قائدة الخدمات الخلفية', earns: ['FastAPI & Microservices', 'PostgreSQL & Database Design'] },
    { name: 'ريم القحطاني', role: 'الواجهة', earns: ['Frontend (React)'] },
    { name: 'محمد الدوسري', role: 'الخدمات الخلفية', earns: ['Docker & DevOps'] },
  ],
}

export const MY_TASKS = [
  { id: 't1', title: 'نقطة نهاية جدول الطالب', due: 'اليوم', done: false },
  { id: 't2', title: 'فهرس المواعيد في PostgreSQL', due: 'غداً', done: false },
  { id: 't3', title: 'مراجعة كود واجهة ريم', due: 'الخميس', done: true },
]

export const TO_REVIEW = [
  { id: 'r1', who: 'سارة المنصوري', what: 'سلّمت مرحلة «خدمة التسجيل»', time: 'قبل ساعتين' },
  { id: 'r2', who: 'ريم القحطاني', what: 'رفعت أول نسخة من واجهة الجدول', time: 'أمس' },
]

export const PAST = [
  {
    id: 'pp1', title: 'نظام تسجيل المواد', client: 'جامعة أهلية', finished: 'سبتمبر 2026',
    result: '8,214 طالباً في يوم الذروة دون توقف', receiptId: 'ev-sara-registration',
    earned: ['FastAPI & Microservices'],
  },
  {
    id: 'pp2', title: 'لوحة متابعة الصيانة', client: 'مصنع الأمل', finished: 'يونيو 2026',
    result: 'خفّضت وقت الاستجابة للأعطال من يومين إلى 6 ساعات', receiptId: undefined,
    earned: ['Docker & DevOps'],
  },
]
