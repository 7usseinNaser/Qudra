import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { ROUTES } from '../../../constants/routes';
import { OPPORTUNITIES, type Opportunity } from '../opportunitiesDemo';
import { OpportunityDetail } from './OpportunityDetail';
import { ArrowRight, Compass } from 'lucide-react';
import styles from './OpportunityDetail.module.css';

export const M17DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const opp = useMemo(() => {
    const demo = OPPORTUNITIES.find((o) => o.id === id);
    if (demo) return demo;

    const storeOpp = QudraStore.getOpportunities().find((o) => o.id === id);
    if (!storeOpp) return null;

    const reqs = storeOpp.structuredRequirements ?? [];
    const hasStructured = reqs.length > 0;
    const plainReqs = storeOpp.requirements ?? [];

    const adapted: Opportunity = {
      id: storeOpp.id,
      title: storeOpp.title,
      company: storeOpp.organization,
      verified: storeOpp.isVerifiedOrg ?? false,
      kind:
        storeOpp.type === 'challenge' || storeOpp.type === 'company_challenge'
          ? 'challenge'
          : storeOpp.type === 'job' || storeOpp.type === 'fulltime'
          ? 'job'
          : 'project',
      term: storeOpp.duration || 'حسب الاتفاق',
      reward: storeOpp.compensation || 'محدد مع الجهة',
      deadline: storeOpp.deadline || 'مفتوحة',
      caps: hasStructured
        ? reqs.map((r) => ({
            name: r.skill,
            weight: r.importance === 'critical' ? 60 : 40,
          }))
        : plainReqs.map((req) => ({ name: req, weight: 50 })),
      coverage: hasStructured
        ? reqs.map(() => (storeOpp.matchScore >= 80 ? 'proven' : 'gap'))
        : plainReqs.map(() => (storeOpp.matchScore >= 80 ? 'proven' : 'gap')),
      score: storeOpp.matchScore || 85,
      hue: 'var(--proof)',
      about: storeOpp.description ?? '',
    };
    return adapted;
  }, [id]);

  if (!opp) {
    return (
      <div className={styles.page} dir="rtl" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--ink-2)', marginBottom: '1.25rem' }}>
          <Compass size={28} aria-hidden="true" />
        </div>
        <h1 style={{ fontFamily: 'var(--f-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.5rem' }}>
          لم نعثر على هذه الفرصة
        </h1>
        <p style={{ color: 'var(--ink-2)', maxWidth: '45ch', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          ربما انتهت مدة تقديم الفرصة، أو تم نقلها، أو أن الرابط غير صحيح.
        </p>
        <button type="button" className="btn" onClick={() => navigate(ROUTES.M17_OVERVIEW)}>
          <ArrowRight size={16} aria-hidden="true" /> العودة لقائمة الفرص
        </button>
      </div>
    );
  }

  return <OpportunityDetail opp={opp} />;
};

export default M17DetailsPage;
