import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import styles from './FindTalentPage.module.css';

export function FindTalentPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [seniority, setSeniority] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [preferredSkills, setPreferredSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [team, setTeam] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [availability, setAvailability] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = () => {
    navigate(ROUTES.REQUIREMENT_ANALYSIS.replace(':id', 'new'));
  };

  const seniorityOptions = [
    { value: 'تأسيسي', label: 'تأسيسي' },
    { value: 'متوسط', label: 'متوسط' },
    { value: 'متقدم', label: 'متقدم' },
    { value: 'قائد تقني', label: 'قائد تقني' },
    { value: 'خبير', label: 'خبير' },
  ];
  const employmentOptions = ['دوام كامل', 'دوام جزئي', 'عقد حر', 'تدريب'];
  const availabilityOptions = ['فوري', 'خلال شهر', 'خلال شهرين', 'مرن'];
  const locationOptions = ['عن بعد', 'حضوري', 'هجين'];

  return (
    <main id="main" className={`${pageKit.page} ${pageKit.narrow}`} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'لوحة الشركة', onClick: () => navigate(ROUTES.COMPANY_HOME) }}
        eyebrow="استقطاب الكفاءات"
        title="بحث عن مواهب"
        description="حدد متطلبات الدور وسنطابقك مع أفضل المرشحين بالاعتماد على أدلتهم العملية."
      />

      <form className={`${pageKit.card} ${styles.form}`} onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        <div className={pageKit.field}>
          <label className={pageKit.label} htmlFor="role">المسمى الوظيفي</label>
          <input
            id="role"
            className={pageKit.input}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="مثال: مهندسة برمجيات أول"
          />
        </div>

        <div className={pageKit.cols2}>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="seniority">المستوى</label>
            <select
              id="seniority"
              className={pageKit.select}
              value={seniority}
              onChange={(e) => setSeniority(e.target.value)}
            >
              <option value="">اختر المستوى...</option>
              {seniorityOptions.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="employmentType">نوع التوظيف</label>
            <select
              id="employmentType"
              className={pageKit.select}
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
            >
              <option value="">اختر نوع التوظيف...</option>
              {employmentOptions.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={pageKit.field}>
          <label className={pageKit.label} htmlFor="requiredSkills">المهارات المطلوبة</label>
          <input
            id="requiredSkills"
            className={pageKit.input}
            value={requiredSkills}
            onChange={(e) => setRequiredSkills(e.target.value)}
            placeholder="مثال: FastAPI, PostgreSQL, Docker"
          />
        </div>

        <div className={pageKit.field}>
          <label className={pageKit.label} htmlFor="preferredSkills">المهارات المفضلة</label>
          <input
            id="preferredSkills"
            className={pageKit.input}
            value={preferredSkills}
            onChange={(e) => setPreferredSkills(e.target.value)}
            placeholder="مثال: Kubernetes, Redis"
          />
        </div>

        <div className={pageKit.cols2}>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="experience">سنوات الخبرة</label>
            <input
              id="experience"
              className={pageKit.input}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="مثال: 3-5"
            />
          </div>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="budget">الميزانية</label>
            <input
              id="budget"
              className={pageKit.input}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="مثال: 20,000 ريال/شهر"
            />
          </div>
        </div>

        <div className={pageKit.cols2}>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="location">الموقع</label>
            <select
              id="location"
              className={pageKit.select}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="">اختر نمط العمل...</option>
              {locationOptions.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className={pageKit.field}>
            <label className={pageKit.label} htmlFor="availability">التوفر</label>
            <select
              id="availability"
              className={pageKit.select}
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            >
              <option value="">اختر الجاهزية...</option>
              {availabilityOptions.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={pageKit.field}>
          <label className={pageKit.label} htmlFor="team">الفريق</label>
          <input
            id="team"
            className={pageKit.input}
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            placeholder="مثال: فريق الـ Backend، 5 أعضاء"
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
            placeholder="اكتب المسؤوليات الرئيسية لهذا الدور..."
          />
        </div>

        <div className={pageKit.formFoot}>
          <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_HOME)}>
            إلغاء
          </button>
          <button type="submit" className="btn" disabled={!role || !seniority}>
            تحليل المتطلبات ←
          </button>
        </div>
        {(!role || !seniority) && (
          <p className={pageKit.hint}>أدخل المسمى والمستوى للمتابعة.</p>
        )}
      </form>
    </main>
  );
}

export default FindTalentPage;
