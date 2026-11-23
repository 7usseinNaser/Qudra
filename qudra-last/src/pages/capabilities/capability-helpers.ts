/**
 * capability-helpers.ts
 * مساعد توحيد أسماء وتسميات القدرات باللغة العربية الرسمية.
 */

export const CAPABILITY_ARABIC_MAP: Record<string, string> = {
  'UI/UX': 'تصميم واجهة وتجربة المستخدم',
  'Mobile Development': 'تطوير تطبيقات الجوال',
  'Backend': 'هندسة الأنظمة الخلفية',
  'Database': 'إدارة وتصميم قواعد البيانات',
  'Product Thinking': 'تفكير ومنطق المنتج',
  'Problem Solving': 'حل المشكلات البرمجية',
}

export function toArabicCapability(name: string): string {
  return CAPABILITY_ARABIC_MAP[name] || name
}
