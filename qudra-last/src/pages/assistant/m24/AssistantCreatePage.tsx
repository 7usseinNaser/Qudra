import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ExplainDrawer } from '../../../components/patterns/ExplainDrawer';
import styles from './AssistantM24.module.css';

type QueryType = 'CAPABILITY' | 'MATCH' | 'EVIDENCE' | 'TEAM' | 'TASK_ALLOCATION';

interface QueryResult {
  id: string;
  topic: string;
  targetType: QueryType;
  confidence: number;
  conclusion: string;
  inferences: string[];
  unknowns: string[];
  evidence: Array<{ id: string; title: string; type: string; status: string; strength: number }>;
  nextAction?: { label: string; href?: string };
}

export const AssistantCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [queryType, setQueryType] = useState<QueryType>('CAPABILITY');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const queryTypes: { value: QueryType; label: string }[] = [
    { value: 'CAPABILITY', label: 'تصنيف الكفاءة' },
    { value: 'MATCH', label: 'درجة المطابقة' },
    { value: 'EVIDENCE', label: 'قوة الدليل' },
    { value: 'TEAM', label: 'تركيبة الفريق' },
    { value: 'TASK_ALLOCATION', label: 'تخصيص المهام' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsProcessing(true);
    setTimeout(() => {
      const mockResult: QueryResult = {
        id: `exp-${Date.now()}`,
        topic: `تفسير: ${query}`,
        targetType: queryType,
        confidence: 87,
        conclusion: `بناءً على تحليل الأدلة المتاحة، تم تحديد النتيجة بـ 87% ثقة ويقين.`,
        inferences: [
          'الأدلة العملية تظهر اتساقاً عالياً في الأداء الهندسي.',
          'المشاريع المسندة تدعم الاستنتاج بمستوى تحقق معتمد فأعلى.',
        ],
        unknowns: [
          'لم يتم تقييم الأداء تحت ضغط إنتاجي حقيقي يفوق 10 آلاف طلب متزامن.',
          'حجم الفريق الفعلي في المشاريع المرجعية غير موثق بالكامل.',
        ],
        evidence: [
          { id: 'ev-1', title: 'FinStream Core', type: 'PROJECT', status: 'VERIFIED', strength: 95 },
          { id: 'ev-2', title: 'Async Challenge', type: 'CHALLENGE', status: 'CLAIMED', strength: 92 },
        ],
        nextAction: {
          label: 'تقديم اعتراض على هذا الاستنتاج',
          href: `/assistant/dispute?targetId=exp-${Date.now()}&type=${queryType}`,
        },
      };
      setResult(mockResult);
      setIsProcessing(false);
      setIsDrawerOpen(true);
    }, 1500);
  };

  return (
    <div className={styles.container} data-testid="screen-q-0924" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى المساعد الذكي',
          onClick: () => navigate('/assistant'),
        }}
        eyebrow="استفسار وتفسير جديد"
        title="استفسار المساعد الذكي وتوليد التفسير"
        description="اطرح سؤالاً حول أي قرار أو تقييم صادر من المنصة، للحصول على تفسير كامل بالأدلة، الاستنتاجات، المجاهيل، والخطوة التالية المقترحة."
      />

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>نوع الاستفسار *</label>
            <div className={styles.chipsGrid}>
              {queryTypes.map((qt) => (
                <button
                  key={qt.value}
                  type="button"
                  className={`${styles.chipBtn} ${queryType === qt.value ? styles.chipBtnActive : ''}`}
                  onClick={() => setQueryType(qt.value)}
                  aria-pressed={queryType === qt.value}
                >
                  {qt.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="assistant-query" className={styles.label}>
              نص الاستفسار أو التقييم المطلوب مراجعته *
            </label>
            <textarea
              id="assistant-query"
              className={styles.textarea}
              rows={4}
              placeholder="مثال: كيف تم احتساب نسبة المطابقة مع فرصة كبير مهندسي الحلول، وما هي الفجوات التي يوصى بسدها؟"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              required
            />
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => navigate('/assistant')}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isProcessing}
            >
              {isProcessing ? 'جاري تحليل الأدلة...' : 'طلب تحليل ومراجعة الدليل'}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <ExplainDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          title={result.topic}
          conclusion={result.conclusion}
          confidence={result.confidence}
          inferences={result.inferences}
          unknowns={result.unknowns}
          evidence={result.evidence}
        />
      )}
    </div>
  );
};
