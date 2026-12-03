import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

export const ProjectCreatePage: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [techStack, setTechStack] = useState('');
  const [contributions, setContributions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/projects/portfolio/prj-new/result?status=submitted&tier=tier2');
    }, 1000);
  };

  return (
    <div className={styles.container} data-testid="screen-q-0484" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى سجل المشاريع',
          onClick: () => navigate('/projects/portfolio'),
        }}
        eyebrow="توثيق دليل جديد"
        title="توثيق مشروع برمجي في السجل"
        description="أدخل تفاصيل المشروع وروابط الإثبات الرقمية لإسناده كدليل كفاءة خاضع لآلة التحقق المستقلة."
      />

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="project-title" className={styles.label}>
              عنوان المشروع *
            </label>
            <input
              id="project-title"
              type="text"
              className={styles.input}
              placeholder="مثال: نظام إدارة تدفق البيانات الموزعة"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              data-testid="project-title-input"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="project-role" className={styles.label}>
              دورك الهندسي في المشروع *
            </label>
            <input
              id="project-role"
              type="text"
              className={styles.input}
              placeholder="مثال: معماري برمجيات متكامل / قائد الفريق الخلفي"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              data-testid="project-role-input"
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="project-repo" className={styles.label}>
                رابط مستودع الكود (GitHub / GitLab) *
              </label>
              <input
                id="project-repo"
                type="url"
                className={`${styles.input} ${styles.inputLtr}`}
                placeholder="https://github.com/username/project"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                required
                data-testid="project-repo-input"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="project-live" className={styles.label}>
                رابط المعاينة الحية (اختياري)
              </label>
              <input
                id="project-live"
                type="url"
                className={`${styles.input} ${styles.inputLtr}`}
                placeholder="https://my-app.qudra.io"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                data-testid="project-live-input"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="project-tech" className={styles.label}>
              التقنيات واللغات المستخدمة (مفصولة بفاصلة) *
            </label>
            <input
              id="project-tech"
              type="text"
              className={styles.input}
              placeholder="TypeScript, React, FastAPI, PostgreSQL, Docker"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              required
              data-testid="project-tech-input"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="project-desc" className={styles.label}>
              نبذة معمارية عن المشروع *
            </label>
            <textarea
              id="project-desc"
              className={styles.textarea}
              rows={4}
              placeholder="اشرح الهدف الهندسي، التحديات التقنية التي تم التغلب عليها، والنتائج المحققة..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              data-testid="project-desc-input"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="project-tasks" className={styles.label}>
              المهام المحددة التي نفذتها شخصياً *
            </label>
            <textarea
              id="project-tasks"
              className={styles.textarea}
              rows={3}
              placeholder="أذكر أهم المساهمات والوحدات البرمجية التي برمجتها لتسهيل الفحص والتدقيق الآلي..."
              value={contributions}
              onChange={(e) => setContributions(e.target.value)}
              required
              data-testid="project-tasks-input"
            />
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => navigate('/projects/portfolio')}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isSubmitting}
              data-testid="submit-project-btn"
            >
              {isSubmitting ? 'جاري الفحص والإسناد...' : 'إرسال المشروع لآلة التحقق'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
