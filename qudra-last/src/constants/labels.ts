/**
 * labels — قاموس العرض العربي الموحّد (UIUX_PLAN.md · دفعة C).
 *
 * طبقة عرض فقط: القيم في البيانات والـ API تبقى كما هي (ADVANCED...)،
 * وتُترجم عند العرض. لا تغيّر منطق المقارنة أو الحساب.
 */

const LEVELS: Record<string, string> = {
  EXPERT: 'خبير',
  ADVANCED: 'متقدم',
  INTERMEDIATE: 'متوسط',
  BEGINNER: 'مبتدئ',
  NOVICE: 'مبتدئ',
}

const STATUSES: Record<string, string> = {
  COVERED: 'مغطّاة',
  PARTIAL: 'جزئية',
  GAP: 'فجوة',
  EASY: 'سهل',
  MEDIUM: 'متوسط',
  HARD: 'صعب',
}

/** قيم الباك إند (app/db/models/*) — UIUX-W */
const BACKEND_ENUMS: Record<string, string> = {
  // ProblemStatus
  DRAFT: 'مسودة',
  ANALYZING: 'قيد التحليل',
  ANALYZED: 'تم التحليل',
  FAILED: 'تعذّر التحليل',
  // EvidenceType
  PROJECT: 'مشروع',
  ORAL: 'تقييم شفهي',
  PRACTICAL: 'تحدٍّ عملي',
  // VerificationStatus
  PENDING: 'بانتظار التحقق',
  VERIFIED: 'موثّق',
  REJECTED: 'مرفوض',
  // ProjectStatus / TaskStatus
  IN_PROGRESS: 'قيد التنفيذ',
  COMPLETED: 'مكتمل',
  TODO: 'للتنفيذ',
  DONE: 'منجز',
  BLOCKED: 'متوقف',
  CANCELLED: 'ملغى',
  // Priority / required_level
  CRITICAL: 'حرج',
  HIGH: 'عالٍ',
  LOW: 'منخفض',
  NONE: '—',
  // AllocationType / Team
  HUMAN: 'إنسان',
  AI: 'ذكاء اصطناعي',
  HUMAN_AI: 'إنسان + ذكاء اصطناعي',
  PROPOSED: 'مقترح',
}

const DICTIONARY: Record<string, string> = { ...BACKEND_ENUMS, ...LEVELS, ...STATUSES }

/** يترجم مستوى/حالة معروفة؛ أي نص آخر يُعاد كما هو */
export function displayLabel(value: string): string {
  const key = value.trim().toUpperCase()
  return DICTIONARY[key] ?? value
}

/** للاستخدام داخل المكونات: يترجم فقط إذا كان المحتوى نصاً */
export function displayNode<T>(node: T): T | string {
  return typeof node === 'string' ? displayLabel(node) : node
}
