import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './m12.module.css';
import { AlertCircle, CheckCircle2, Plus, Sparkles, Trash2, UserCheck } from 'lucide-react';

const DRAFT_STORAGE_KEY = 'qudra_m12_interview_draft';

type InterviewStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

const EXPERTS = [
  {
    id: 'exp-1',
    name: 'أحمد محمد',
    role: 'قائد فريق الواجهات التقني',
    expertise: ['معمارية الواجهات', 'هندسة الاختبارات', 'TypeScript', 'React'],
    avatar: 'أ.م',
  },
  {
    id: 'exp-2',
    name: 'سارة أحمد',
    role: 'مهندسة بنية خلفية أولى',
    expertise: ['الأنظمة الموزعة', 'قواعد البيانات', 'Node.js', 'الخدمات المصغرة'],
    avatar: 'س.أ',
  },
  {
    id: 'exp-3',
    name: 'د. محمد علي',
    role: 'خبير هندسة وتصميم النظم',
    expertise: ['تصميم النظم', 'ميزانيات الأداء', 'الواجهات المصغرة', 'توسيع البنية'],
    avatar: 'د.م.ع',
  },
  {
    id: 'exp-4',
    name: 'فاطمة الزهراء',
    role: 'قائدة هندسة النشر السحابي',
    expertise: ['خطوط التكامل المستمر', 'الحاويات البرمجية', 'البنية التحتية كرمز', 'الأمان'],
    avatar: 'ف.ز',
  },
];

export const M12CreatePage: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').title || '';
    } catch {
      return '';
    }
  });
  const [selectedGap, setSelectedGap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').selectedGap || '';
    } catch {
      return '';
    }
  });
  const [selectedExpert, setSelectedExpert] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').selectedExpert || '';
    } catch {
      return '';
    }
  });
  const [scheduledAt, setScheduledAt] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').scheduledAt || '';
    } catch {
      return '';
    }
  });
  const [durationMinutes, setDurationMinutes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').durationMinutes || 45;
    } catch {
      return 45;
    }
  });
  const [questions, setQuestions] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').questions || [];
    } catch {
      return [];
    }
  });
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').notes || '';
    } catch {
      return '';
    }
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [aiFilling, setAiFilling] = useState(false);

  const gaps = QudraStore.getGaps();
  const openGaps = gaps.filter((g) => g.status === 'OPEN');

  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          title,
          selectedGap,
          selectedExpert,
          scheduledAt,
          durationMinutes,
          questions,
          notes,
        })
      );
    } catch {
      // Ignore localStorage errors
    }
  }, [title, selectedGap, selectedExpert, scheduledAt, durationMinutes, questions, notes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim() || !selectedGap || !selectedExpert || !scheduledAt) {
      setErrorMsg('يرجى تعبئة الحقول الأساسية المطلوبة: العنوان، الفجوة المستهدفة، الخبير المعتمد، وموعد المقابلة.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    const newInterview = {
      id: `interview-${Date.now()}`,
      title: title.trim(),
      gapAddressed: selectedGap,
      capability:
        gaps.find((g) => g.skill === selectedGap || g.description === selectedGap)?.capabilityName ||
        selectedGap,
      expertId: selectedExpert,
      scheduledAt,
      durationMinutes,
      questions: questions.filter((q) => q.trim().length > 0),
      notes: notes.trim(),
      status: 'SCHEDULED' as InterviewStatus,
      method: 'مقابلة شفهية تقنية بمراجعة خبير معتمد',
      createdAt: new Date().toISOString(),
    };

    QudraStore.addInterview(newInterview);
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setLoading(false);
    setSuccessMsg('تمت جدولة المقابلة الشفهية بنجاح وحفظها في سجلك.');

    setTimeout(() => navigate(ROUTES.M12_RESULTS, { state: { interview: newInterview } }), 900);
  };

  const handleAIFill = async () => {
    if (!selectedGap.trim()) {
      setErrorMsg('يرجى اختيار فجوة نشطة أولاً لتوليد الاقتراحات المناسبة.');
      return;
    }
    setAiFilling(true);
    await new Promise((r) => setTimeout(r, 800));
    setAiFilling(false);

    const gap = gaps.find((g) => g.description === selectedGap);
    const suggestedExpert = EXPERTS[0];

    const suggestions = {
      title: `مقابلة معمارية: ${gap?.description || 'مراجعة المهارات التقنية'}`,
      selectedExpert: suggestedExpert.id,
      durationMinutes: 45,
      questions: [
        `اشرح استراتيجيتك الهندسية في معالجة فجوة «${selectedGap}»`,
        'كيف تتعامل مع التحديات المعمارية المعقدة في هذا السياق؟',
        'اذكر مثالاً لمشروع طبقت فيه أفضل الممارسات الموثقة',
        'ما المعايير والحلول البديلة التي قمت بالمفاضلة بينها ولماذا؟',
      ],
      notes: `مقابلة مجدولة بناءً على الفجوة النشطة: ${selectedGap}. الخبير المقترح: ${suggestedExpert.name}.`,
    };

    setTitle(suggestions.title);
    setSelectedExpert(suggestions.selectedExpert);
    setDurationMinutes(suggestions.durationMinutes);
    setQuestions(suggestions.questions);
    setNotes(suggestions.notes);
  };

  const handleAddQuestion = () => {
    setQuestions([...questions, '']);
  };

  const handleRemoveQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index: number, value: string) => {
    const updated = [...questions];
    updated[index] = value;
    setQuestions(updated);
  };

  const selectedExpertInfo = EXPERTS.find((e) => e.id === selectedExpert);

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة للمقابلات الشفوية',
          onClick: () => navigate(ROUTES.M12_OVERVIEW),
        }}
        title="جدولة جلسة تحقق شفهي جديدة"
        description="اختر فجوة مهارية نشطة، خبيراً معتمداً، وموعداً مناسباً لمراجعة الفهم المعماري والقرارات الهندسية."
      />

      {errorMsg && (
        <div
          role="alert"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line-soft)',
            borderInlineStart: '4px solid var(--danger)',
            color: 'var(--ink)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            fontSize: 'var(--t-small)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
          }}
        >
          <AlertCircle size={18} color="var(--danger)" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          style={{
            background: 'var(--proof-tint)',
            border: '1px solid var(--proof)',
            color: 'var(--proof-text)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            fontSize: 'var(--t-small)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
          }}
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={k.card}>
        <div className={k.cardHead}>
          <h2 className={k.h2}>بيانات الجلسة الشفهية</h2>
          <span className={k.muted}>الحقول المعلمة بـ (*) مطلوبة</span>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="interview-title">
            عنوان المقابلة <span style={{ color: 'var(--gap-text)' }}>*</span>
          </label>
          <input
            id="interview-title"
            className={styles.input}
            type="text"
            placeholder="مثال: مقابلة هندسية: معمارية الواجهات واستراتيجيات الاختبار"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-1)' }}>
            <label htmlFor="interview-gap" style={{ margin: 0 }}>
              الفجوة المهارية المستهدفة <span style={{ color: 'var(--gap-text)' }}>*</span>
            </label>
            {openGaps.length > 0 && (
              <button
                type="button"
                className={k.link}
                onClick={handleAIFill}
                disabled={aiFilling}
                style={{ fontSize: 'var(--t-small)' }}
              >
                <Sparkles size={13} aria-hidden="true" />
                {aiFilling ? 'جاري ملء الاقتراحات...' : 'اقتراح الأسئلة والخبير ذكياً'}
              </button>
            )}
          </div>
          <select
            id="interview-gap"
            className={styles.input}
            value={selectedGap}
            onChange={(e) => setSelectedGap(e.target.value)}
            required
          >
            <option value="">-- اختر فجوة نشطة لسدها --</option>
            {openGaps.map((g) => (
              <option key={g.id} value={g.description}>
                {g.description} ({g.gapType})
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="interview-expert">
            الخبير المراجع المعتمد <span style={{ color: 'var(--gap-text)' }}>*</span>
          </label>
          <select
            id="interview-expert"
            className={styles.input}
            value={selectedExpert}
            onChange={(e) => setSelectedExpert(e.target.value)}
            required
          >
            <option value="">-- اختر خبيراً معتمداً للجلسة --</option>
            {EXPERTS.map((expert) => (
              <option key={expert.id} value={expert.id}>
                {expert.name} — {expert.role} ({expert.expertise.join('، ')})
              </option>
            ))}
          </select>
        </div>

        {selectedExpertInfo && (
          <div
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--line-soft)',
              borderRadius: 'var(--r-md)',
              padding: 'var(--s-3) var(--s-4)',
              marginBottom: 'var(--s-4)',
              fontSize: 'var(--t-small)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', fontWeight: 700, color: 'var(--ink)' }}>
              <UserCheck size={16} color="var(--proof-text)" />
              <span>الخبير المختار: {selectedExpertInfo.name}</span>
            </div>
            <p className={k.text} style={{ margin: 'var(--s-1) 0 0', fontSize: 'var(--t-small)' }}>
              الدور: <strong>{selectedExpertInfo.role}</strong> · التخصص: <strong>{selectedExpertInfo.expertise.join('، ')}</strong><br />
              مستوى التحقق المتوقع: <strong>مراجعة خبير معتمد</strong> (تتطلب مشروعاً تطبيقياً إضافياً للاعتماد النهائي).
            </p>
          </div>
        )}

        <div className={k.cols2}>
          <div className={styles.formGroup}>
            <label htmlFor="interview-datetime">
              الموعد والتاريخ <span style={{ color: 'var(--gap-text)' }}>*</span>
            </label>
            <input
              id="interview-datetime"
              className={styles.input}
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="interview-duration">مدة الجلسة (بالدقائق)</label>
            <input
              id="interview-duration"
              className={styles.input}
              type="number"
              min="15"
              step="15"
              dir="ltr"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(parseInt(e.target.value, 10) || 45)}
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-2)' }}>
            <label style={{ margin: 0 }}>محاور وأسئلة المقابلة المعمارية</label>
            <button
              type="button"
              className={k.link}
              onClick={handleAddQuestion}
              style={{ fontSize: 'var(--t-small)' }}
            >
              <Plus size={14} aria-hidden="true" />
              إضافة سؤال مخصص
            </button>
          </div>

          {questions.length === 0 ? (
            <p className={k.muted} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
              لم تتم إضافة أسئلة مخصصة بعد. يمكنك الضغط على «اقتراح الأسئلة ذكياً» أو إضافة أسئلة يدوياً.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--s-2)' }}>
              {questions.map((q, i) => (
                <div key={i} style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center' }}>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder={`سؤال ${i + 1}`}
                    value={q}
                    onChange={(e) => handleQuestionChange(i, e.target.value)}
                  />
                  <button
                    type="button"
                    className={k.iconBtn}
                    onClick={() => handleRemoveQuestion(i)}
                    aria-label={`حذف سؤال ${i + 1}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="interview-notes">ملاحظات التحضير وسياق المشاريع</label>
          <textarea
            id="interview-notes"
            className={styles.input}
            rows={3}
            placeholder="أضف أي ملاحظات أو روابط لمشاريع تود من الخبير الاطلاع عليها مسبقاً..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className={k.actions} style={{ marginTop: 'var(--s-3)' }}>
          <Button variant="proof" size="md" type="submit" loading={loading}>
            تأكيد وجدولة المقابلة الشفهية
          </Button>
          <Button
            variant="ghost"
            size="md"
            type="button"
            onClick={() => navigate(ROUTES.M12_OVERVIEW)}
          >
            إلغاء والعودة
          </Button>
        </div>
      </form>
    </div>
  );
};

export default M12CreatePage;
