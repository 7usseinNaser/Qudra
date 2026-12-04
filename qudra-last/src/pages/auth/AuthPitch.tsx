/**
 * AuthPitch: لوحة «لماذا قُدرة» بجانب نماذج الدخول والتسجيل (UIUX 2026-11-14).
 * عرض فقط، تظهر على ≥1024 وتختفي على الجوال حتى يبقى النموذج أولاً.
 * المحتوى يتبدّل حسب نوع الحساب.
 */
import { Check } from 'lucide-react';
import { ProofStrip } from '../../components/domain/ProofStrip';
import styles from './AuthPitch.module.css';

const COPY = {
  company: {
    kicker: 'للشركات',
    title: 'اطرح مشكلتك، ونرتّب من يملك دليلاً عليها.',
    points: ['تكتب المشكلة بلغتك، ونستخرج القدرات التي تحتاجها.', 'ترى لكل مرشح ما أثبته وما ينقصه، قبل أي مقابلة.', 'يتحول عمل الفريق إلى أدلة في ملفاتهم حين تقبل التسليم.'],
    strip: [
      { id: 'a', label: 'FastAPI', state: 'proven' as const, weight: 30 },
      { id: 'b', label: 'PostgreSQL', state: 'proven' as const, weight: 25 },
      { id: 'c', label: 'React', state: 'claimed' as const, weight: 20 },
      { id: 'd', label: 'Docker', state: 'proven' as const, weight: 15 },
      { id: 'e', label: 'UI/UX', state: 'gap' as const, weight: 10 },
    ],
    caption: 'مثال: مرشحة لمشكلة منصة جامعية، 3 قدرات مثبتة من 5.',
  },
  talent: {
    kicker: 'للمهندسين',
    title: 'ملفك يُبنى مما أثبتّه، لا مما كتبته.',
    points: ['تربط مستودعاً أو تنهي تحدياً، فيصير دليلاً بإيصال.', 'تعرف ما ينقصك لكل فرصة، وأي كورس يسدّه.', 'تظهر للشركات حين يطابق دليلك مشكلتها.'],
    strip: [
      { id: 'a', label: 'FastAPI', state: 'proven' as const },
      { id: 'b', label: 'PostgreSQL', state: 'proven' as const },
      { id: 'c', label: 'React', state: 'proven' as const },
      { id: 'd', label: 'Docker', state: 'proven' as const },
      { id: 'e', label: 'LLM', state: 'proven' as const },
      { id: 'f', label: 'Backend Architecture', state: 'gap' as const },
    ],
    caption: 'مثال: ملف مثبت بنسبة 83%، والفجوة التالية واضحة.',
  },
};

export function AuthPitch({ audience }: { audience: 'company' | 'talent' }) {
  const c = COPY[audience];
  return (
    <aside className={styles.pitch} aria-label="لماذا قُدرة">
      <span className={styles.kicker}>{c.kicker}</span>
      <p className={styles.title}>{c.title}</p>
      <div className={styles.demo}>
        <ProofStrip legend label="مثال على شريط الإثبات" segments={c.strip} />
        <small>{c.caption}</small>
      </div>
      <ul className={styles.points}>
        {c.points.map((p) => (
          <li key={p}><Check size={16} strokeWidth={3} aria-hidden="true" /> {p}</li>
        ))}
      </ul>
    </aside>
  );
}
