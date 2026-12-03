/**
 * M20DetailsPage: تفاصيل الفريق ومصفوفة التغطية (سجل الأدلة والتكامل).
 */
import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProofStrip, type ProofSegment } from '../../../components/domain/ProofStrip';
import { Badge } from '../../../components/ui/Badge';
import { Bar } from '../../../components/ui/Bar';
import { EmptyState } from '../../../components/ui/EmptyState';
import { hueFor } from '../../../components/domain/problemDemo';
import styles from './m20.module.css';
import {
  Users,
  Target,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  UserCheck
} from 'lucide-react';

const ROLE_LABEL: Record<string, string> = {
  lead: 'قائد تقني',
  backend: 'مطور خلفي',
  frontend: 'مطور واجهات',
  fullstack: 'شامل Full Stack',
  devops: 'هندسة سحابية DevOps',
  designer: 'مصمم واجهات وتجربة',
  pm: 'مدير منتج',
  qa: 'مهندس جودة واختبار',
  ai_ml: 'مهندس ذكاء اصطناعي',
  data: 'مهندس بيانات',
};

const STATUS_LABEL: Record<string, string> = {
  invited: 'مدعو',
  active: 'نشط',
  completed: 'مكتمل',
  left: 'غادر',
};

const STATUS_VARIANT: Record<string, 'proof' | 'gap' | 'claimed' | 'neutral'> = {
  invited: 'claimed',
  active: 'proof',
  completed: 'neutral',
  left: 'gap',
};

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export const M20DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const team = useMemo(
    () => QudraStore.getTeams().find((t) => t.id === id),
    [id],
  );

  if (!team) {
    return (
      <div className={styles.container} dir="rtl">
        <EmptyState
          title="لم نعثر على هذا الفريق"
          description="ربما تم حذفه أو أن الرابط غير صحيح."
          action={<button type="button" className="btn" onClick={() => navigate(ROUTES.M20_OVERVIEW)}>العودة للفرق</button>}
        />
      </div>
    );
  }

  const activeMembers = team.members.filter((m) => m.status === 'active');
  const totalCapabilities = team.requiredCapabilities.length;
  const coveredCapabilities = team.requiredCapabilities.filter((cap) =>
    team.members.some((m) => m.verifiedCapabilities.includes(cap) || m.capabilities.includes(cap))
  ).length;
  const gapCapabilities = team.requiredCapabilities.filter(
    (cap) => !team.members.some((m) => m.verifiedCapabilities.includes(cap) || m.capabilities.includes(cap))
  );

  const proofSegments: ProofSegment[] = team.requiredCapabilities.map((cap, i) => {
    const hasVerified = team.members.some((m) => m.verifiedCapabilities.includes(cap));
    const hasClaimed = team.members.some((m) => m.capabilities.includes(cap));
    return {
      id: `det-cap-${i}`,
      label: cap,
      state: hasVerified ? 'proven' : hasClaimed ? 'claimed' : 'gap',
      weight: 1,
    };
  });

  return (
    <div className={styles.container} dir="rtl">
      {/* ═══ الرأس الموحد ═══ */}
      <PageHeader
        title={team.name}
        description={team.description}
        eyebrow="مصفوفة التغطية والتناغم"
        back={{
          label: 'العودة للفرق',
          onClick: () => navigate(ROUTES.M20_OVERVIEW),
        }}
        actions={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => navigate(ROUTES.TEAM_BUILDER)}
            >
              <Users size={14} aria-hidden="true" />
              تعديل الفريق
            </button>
            <button
              type="button"
              className="btn sm"
              onClick={() => navigate('/workspace/m21')}
            >
              <ArrowRight size={14} aria-hidden="true" />
              فتح مساحة العمل
            </button>
          </div>
        }
      />

      {/* ═══ شريط الإثبات للفريق ═══ */}
      <section className={styles.card} aria-label="شريط إثبات الفريق">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-3)', fontWeight: 600 }}>
              تحليل التغطية المعتمدة
            </span>
            <h2 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--ink)' }}>
              تغطية قدرات الفريق (<span className="num">{team.coveragePercentage}%</span>)
            </h2>
          </div>
          <Badge variant={team.harmonyScore >= 80 ? 'proof' : 'claimed'} size="md">
            تناغم الفريق: {team.harmonyScore}%
          </Badge>
        </div>
        <ProofStrip
          segments={proofSegments}
          size="lg"
          legend
          label={`تغطية قدرات فريق ${team.name}`}
        />
      </section>

      <div className={styles.grid}>
        <div className={styles.main}>
          {/* أعضاء الفريق */}
          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>
              <Users size={18} style={{ color: 'var(--proof)' }} aria-hidden="true" />
              أعضاء الفريق ({team.members.length})
            </h3>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {team.members.map((member) => (
                <div key={member.id} className={styles.memberDetail}>
                  <div className={styles.memberHead}>
                    <div className={styles.memberAvatarLarge} style={av(member.name)}>
                      <span>{member.name.charAt(0)}</span>
                    </div>
                    <div className={styles.memberInfo}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className={styles.memberName}>{member.name}</span>
                        <Badge variant={STATUS_VARIANT[member.status]} size="xs">
                          {STATUS_LABEL[member.status]}
                        </Badge>
                        <span style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>
                          {ROLE_LABEL[member.role] || member.role}
                        </span>
                      </div>
                      <span className={styles.memberUsername}>@{member.username}</span>
                    </div>
                    <div className={styles.memberScore}>
                      <span className={styles.scoreLabel}>مطابقة</span>
                      <span className={`${styles.scoreValue} ${member.matchScore >= 80 ? styles.highScore : styles.midScore}`}>
                        <span className="num">{member.matchScore}%</span>
                      </span>
                    </div>
                  </div>

                  <div className={styles.memberCaps}>
                    <div className={styles.capGroup}>
                      <span className={styles.capGroupLabel}>قدرات مثبتة ({member.verifiedCapabilities.length}):</span>
                      <div className={styles.capTags}>
                        {member.verifiedCapabilities.map((cap) => (
                          <Badge key={cap} variant="proof" size="xs">
                            <bdi dir="ltr">{cap}</bdi>
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {member.claimedCapabilities.length > 0 && (
                      <div className={styles.capGroup}>
                        <span className={styles.capGroupLabel}>قدرات مدعاة ({member.claimedCapabilities.length}):</span>
                        <div className={styles.capTags}>
                          {member.claimedCapabilities.map((cap) => (
                            <Badge key={cap} variant="claimed" size="xs">
                              <bdi dir="ltr">{cap}</bdi>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {member.contributionScore !== undefined && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '0.25rem' }}>
                      <span className={styles.capGroupLabel}>نسبة المساهمة:</span>
                      <div style={{ flex: 1 }}>
                        <Bar value={member.contributionScore} max={100} label="" variant="proof" size="xs" />
                      </div>
                      <span className="num" style={{ fontSize: '0.8rem', color: 'var(--ink)' }}>{member.contributionScore}%</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* مصفوفة التغطية الكاملة */}
          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>
              <Target size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
              مصفوفة التغطية الكاملة ({coveredCapabilities} من {totalCapabilities})
            </h3>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {team.requiredCapabilities.map((cap) => {
                const responsible = team.members.find(
                  (m) => m.verifiedCapabilities.includes(cap) || m.capabilities.includes(cap)
                );
                const isVerified = !!team.members.find((m) => m.verifiedCapabilities.includes(cap));
                return (
                  <div key={cap} className={styles.coverageRow}>
                    <div className={styles.coverageCap}>
                      <Badge variant={isVerified ? 'proof' : responsible ? 'claimed' : 'gap'} size="sm">
                        <bdi dir="ltr">{cap}</bdi>
                      </Badge>
                    </div>
                    <div className={styles.coverageStatus}>
                      {responsible ? (
                        <span className={isVerified ? styles.covered : styles.claimed}>
                          {isVerified ? 'مثبت بدليل ✓' : 'ادعاء فقط ⚠'}
                        </span>
                      ) : (
                        <span className={styles.uncovered}>فجوة غير مغطاة ✗</span>
                      )}
                    </div>
                    <div className={styles.coverageOwner}>
                      {responsible ? responsible.name : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فجوات الفريق إن وجدت */}
          {gapCapabilities.length > 0 && (
            <div className={`${styles.panel} ${styles.gapPanel}`}>
              <h3 className={styles.panelTitle}>
                <AlertTriangle size={18} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
                فجوات الفريق ({gapCapabilities.length}) — إجراءات سد الفجوة
              </h3>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {gapCapabilities.map((cap) => (
                  <div key={cap} className={styles.gapAction}>
                    <span className={styles.gapCap}>
                      <Badge variant="gap" size="sm">
                        <bdi dir="ltr">{cap}</bdi>
                      </Badge>
                    </span>
                    <div className={styles.gapActions}>
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => navigate(ROUTES.TEAM_BUILDER)}
                      >
                        <UserCheck size={12} aria-hidden="true" /> البحث عن عضو يمتلك الدليل
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* العمود الجانبي */}
        <aside className={styles.side}>
          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>ملخص الفريق</h3>
            <div className={styles.infoRows}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>حالة الفريق</span>
                <Badge variant={STATUS_VARIANT[team.status]}>{STATUS_LABEL[team.status]}</Badge>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>تناغم الأعضاء</span>
                <span className={styles.infoValue}><strong className="num">{team.harmonyScore}%</strong></span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>تغطية القدرات</span>
                <span className={styles.infoValue}><strong className="num">{team.coveragePercentage}%</strong></span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>الأعضاء النشطون</span>
                <span className={styles.infoValue}><strong className="num">{activeMembers.length}</strong> / <span className="num">{team.members.length}</span></span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>إجمالي المتطلبات</span>
                <span className={styles.infoValue}><strong className="num">{totalCapabilities}</strong></span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>تاريخ التشكيل</span>
                <span className={styles.infoValue}>{new Date(team.createdAt).toLocaleDateString('ar-u-nu-latn')}</span>
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>
              <TrendingUp size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
              مؤشرات الجاهزية
            </h3>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <span>تناغم الفريق</span>
                  <span className="num">{team.harmonyScore}%</span>
                </div>
                <Bar value={team.harmonyScore} max={100} label="" variant={team.harmonyScore >= 80 ? 'proof' : 'gap'} size="xs" />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <span>تغطية القدرات المثبتة</span>
                  <span className="num">{team.coveragePercentage}%</span>
                </div>
                <Bar value={team.coveragePercentage} max={100} label="" variant={team.coveragePercentage >= 80 ? 'proof' : 'gap'} size="xs" />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default M20DetailsPage;
