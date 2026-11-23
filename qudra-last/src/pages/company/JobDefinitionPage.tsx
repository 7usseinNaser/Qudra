import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import styles from './JobDefinitionPage.module.css';

export function JobDefinitionPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [team, setTeam] = useState('');
  const [context, setContext] = useState('');
  const [outcomes, setOutcomes] = useState('');

  const [skills, setSkills] = useState('');
  const [levels, setLevels] = useState('');
  const [experience, setExperience] = useState('');
  const [constraints, setConstraints] = useState('');
  const [availability, setAvailability] = useState('');
  const [complexity, setComplexity] = useState('');
  const [requiredEvidence, setRequiredEvidence] = useState('');

  const handleSubmit = () => {
    navigate(ROUTES.REQUIREMENT_ANALYSIS.replace(':id', 'new'));
  };

  return (
    <main id="main" className={pageKit.page} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'لوحة الشركة', onClick: () => navigate(ROUTES.COMPANY_HOME) }}
        eyebrow="توصيف الأدوار"
        title="تعريف الوظيفة"
        description="طبقة إنسانية للوصف الوظيفي وطبقة منظمة للمتطلبات المهارية والأدلة."
      />

      <div className={pageKit.cols2}>
        <section className={pageKit.card} aria-labelledby="human-layer-title">
          <div className={pageKit.cardHead}>
            <div>
              <h2 id="human-layer-title" className={pageKit.h2}>الطبقة الإنسانية</h2>
              <p className={pageKit.sub}>السياق التنظيمي والمسؤوليات المتوقعة</p>
            </div>
            <span className={pageKit.stamp} data-state="neutral">وصف</span>
          </div>

          <div className={styles.fields}>
            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="title">المسمى الوظيفي</label>
              <input
                id="title"
                className={pageKit.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: مهندسة برمجيات أول"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="summary">الملخص</label>
              <textarea
                id="summary"
                className={pageKit.textarea}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={3}
                placeholder="ملخص قصير ومحدد عن طبيعة الدور..."
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="responsibilities">المسؤوليات</label>
              <textarea
                id="responsibilities"
                className={pageKit.textarea}
                value={responsibilities}
                onChange={(e) => setResponsibilities(e.target.value)}
                rows={4}
                placeholder="المسؤوليات اليومية والمهام الرئيسية..."
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="team">الفريق</label>
              <input
                id="team"
                className={pageKit.input}
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="مثال: فريق الـ Backend"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="context">السياق</label>
              <textarea
                id="context"
                className={pageKit.textarea}
                value={context}
                onChange={(e) => setContext(e.target.value)}
                rows={3}
                placeholder="السياق التقني والتجاري وطبيعة المنصة..."
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="outcomes">النتائج المتوقعة</label>
              <textarea
                id="outcomes"
                className={pageKit.textarea}
                value={outcomes}
                onChange={(e) => setOutcomes(e.target.value)}
                rows={3}
                placeholder="ما الذي يجب تحقيقه وقياسه في أول 6 أشهر؟"
              />
            </div>
          </div>
        </section>

        <section className={pageKit.card} aria-labelledby="structured-layer-title">
          <div className={pageKit.cardHead}>
            <div>
              <h2 id="structured-layer-title" className={pageKit.h2}>الطبقة المنظمة</h2>
              <p className={pageKit.sub}>المعايير المهارية والأدلة البرهانية المطلوبة</p>
            </div>
            <span className={pageKit.stamp} data-state="proven">مهاري</span>
          </div>

          <div className={styles.fields}>
            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="skills">المهارات التقنية</label>
              <input
                id="skills"
                className={pageKit.input}
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="مثال: FastAPI, PostgreSQL, Docker"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="levels">المستويات المطلوبة</label>
              <input
                id="levels"
                className={pageKit.input}
                value={levels}
                onChange={(e) => setLevels(e.target.value)}
                placeholder="مثال: متقدم، متوسط، تأسيسي"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="experience">الخبرة</label>
              <input
                id="experience"
                className={pageKit.input}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="مثال: 3-5 سنوات"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="constraints">القيود والمحددات</label>
              <input
                id="constraints"
                className={pageKit.input}
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder="مثال: متاح للعمل عن بعد"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="availability">التوفر</label>
              <input
                id="availability"
                className={pageKit.input}
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder="مثال: فوري"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="complexity">التعقيد</label>
              <input
                id="complexity"
                className={pageKit.input}
                value={complexity}
                onChange={(e) => setComplexity(e.target.value)}
                placeholder="مثال: متوسط إلى عالي"
              />
            </div>

            <div className={pageKit.field}>
              <label className={pageKit.label} htmlFor="requiredEvidence">الأدلة المطلوبة</label>
              <input
                id="requiredEvidence"
                className={pageKit.input}
                value={requiredEvidence}
                onChange={(e) => setRequiredEvidence(e.target.value)}
                placeholder="مثال: مستودع GitHub، تقييم شفاهي، تحدٍّ عملي"
              />
            </div>
          </div>
        </section>
      </div>

      <div className={pageKit.formFoot}>
        <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_HOME)}>
          إلغاء
        </button>
        <button type="button" className="btn" onClick={handleSubmit} disabled={!title}>
          تحليل المتطلبات ←
        </button>
      </div>
      {!title && <p className={pageKit.hint}>أدخل المسمى الوظيفي للمتابعة.</p>}
    </main>
  );
}

export default JobDefinitionPage;
