/** إعدادات FirstRunPanel الجاهزة (UIUX) */
import { FolderGit2, FileQuestion, Swords, UserPen, Users } from 'lucide-react'
import type { FirstRunStep } from './FirstRunPanel'

/** مهندس جديد: لا أدلة بعد */
export const TALENT_FIRST_RUN = {
  title: 'ملفك جاهز لأول دليل',
  description: 'لا قدرات مثبتة بعد. كل دليل تضيفه يرفع درجة القدرة المرتبطة به ويظهرك للشركات المناسبة.',
  steps: [
    { icon: FolderGit2, title: 'اربط GitHub', body: 'نقرأ مستودعاتك ونستخرج المهارات التي يثبتها الكود.', to: '/profile/sources/github', hint: 'الأسرع' },
    { icon: Swords, title: 'حلّ تحدياً عملياً', body: 'أقوى أنواع الأدلة.', to: '/challenges/practice', hint: '40٪ من الدرجة' },
    { icon: UserPen, title: 'أضف مشروعاً أنجزته', body: 'رابط ووصف ودورك فيه.', to: '/projects/portfolio/new', hint: '30٪ من الدرجة' },
  ] satisfies FirstRunStep[],
}

/** شركة جديدة: لا مشكلات بعد */
export const COMPANY_FIRST_RUN = {
  title: 'ابدأ بمشكلة واحدة',
  description: 'لا مشكلات بعد. صف ما تريد حلّه، ونستخرج القدرات المطلوبة ونرتّب من يملك دليلاً عليها.',
  steps: [
    { icon: FileQuestion, title: 'اطرح مشكلتك الأولى', body: 'دقيقتان، ولا تحتاج مسمّى وظيفياً.', to: '/problem/new' },
    { icon: Users, title: 'تصفّح المهندسين', body: 'ابحث بالقدرة والدليل.', to: '/company/find-talent' },
  ] satisfies FirstRunStep[],
}
