/**
 * M20OverviewPage: فرق العمل ومصفوفات التغطية (مركّب الفرق).
 *
 * يعرض كل فريق بتغطية قدراته عبر ProofStrip (مثبت / ادعاء / فجوة)،
 * وأعضاء الفريق وما يكتسبه كل عضو عند التسليم، مع زر رئيسي واحد («شكّل فريقاً»).
 */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProofStrip, type ProofSegment } from '../../../components/domain/ProofStrip';
import { StatStrip } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import { QudraStore } from '../../../services/store';
import type { Team } from '../../../services/types';
import { ROUTES } from '../../../constants/routes';
import { hueFor } from '../../../components/domain/problemDemo';
import { M20EmptyPage } from './M20EmptyPage';
import styles from './m20.module.css';
import {
  PlusCircle,
  Sparkles,
  Info,
  Users,
  Target,
  CheckCircle,
  AlertTriangle,
  Trophy,
  TrendingUp,
  ArrowRight,
  GitFork,
  Award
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
  forming: 'قيد التشكيل',
  active: 'نشط',
  completed: 'مكتمل',
  archived: 'مؤرشف',
};

const STATUS_VARIANT: Record<string, 'proof' | 'gap' | 'claimed' | 'neutral'> = {
  forming: 'claimed',
  active: 'proof',
  completed: 'neutral',
  archived: 'gap',
};

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export const M20OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExplain, setShowExplain] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'forming' | 'completed'>('all');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 200));
      setTeams(QudraStore.getTeams());
      setLoading(false);
    };
    loadData();
  }, []);

  const activeTeams = teams.filter((t) => t.status === 'active' || t.status === 'forming');
  const completedTeams = teams.filter((t) => t.status === 'completed');
  const avgHarmony =
    teams.length > 0
      ? Math.round(teams.reduce((sum, t) => sum + t.harmonyScore, 0) / teams.length)
      : 0;
  const avgCoverage =
    teams.length > 0
      ? Math.round(teams.reduce((sum, t) => sum + t.coveragePercentage, 0) / teams.length)
      : 0;
  const totalActiveMembers = teams.reduce(
    (sum, t) => sum + t.members.filter((m) => m.status === 'active').length,
    0
  );

  const displayedTeams = teams.filter((t) => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  if (loading) {
    return (
      <div className={styles.container} dir="rtl">
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <span>جاري تحميل فرق العمل ومصفوفات التغطية...</span>
        </div>
      </div>
    );
  }

  if (teams.length === 0) {
    return (
      <div className={styles.container} dir="rtl">
        <M20EmptyPage />
      </div>
    );
  }

  return (
    <div className={styles.container} dir="rtl">
      {/* ═══ الرأس الموحد ═══ */}
      <PageHeader
        title="فرق العمل ومصفوفات التغطية"
        description="تكامل الأدوار ونسبة تغطية المتطلبات بقدرات مثبتة بأدلة حقيقية — لا مكان للادعاءات في تشكيل الفرق."
        eyebrow="مركّب الفرق"
        actions={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setShowExplain(!showExplain)}
            >
              <Sparkles size={14} aria-hidden="true" />
              {showExplain ? 'إخفاء التفسير' : 'كيف يعمل التركيب؟'}
            </button>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => navigate(ROUTES.M20_RESULTS)}
            >
              <Trophy size={14} aria-hidden="true" />
              نتائج التركيب
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => navigate(ROUTES.TEAM_BUILDER)}
            >
              <PlusCircle size={15} aria-hidden="true" />
              شكّل فريقاً
            </button>
          </div>
        }
      />

      {/* ═══ درج الشرح (تفسير الخوارزمية) ═══ */}
      {showExplain && (
        <section className={styles.explainDrawer} aria-label="شرح خوارزمية تركيب الفرق">
          <h2 className={styles.explainTitle}>
            <Info size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
            معيار قُدرة: كيف يُحسب تناغم الفريق وتغطية المتطلبات؟
          </h2>
          <p className={styles.explainText}>
            عند اختيار فرصة أو مشكلة، يستخرج المحرك <strong>المتطلبات المنظمة</strong> بدقة،
            ثم يبحث عن مرشحين يمتلكون <strong>قدرات مثبتة بأدلة معتمدة</strong> لتغطية هذه المتطلبات:
            <br />• <strong>نسبة التغطية (Coverage %)</strong>: تُحسب من القدرات المثبتة فقط — الادعاءات الذاتية لا تدخل في نسبة التغطية.
            <br />• <strong>درجة التناغم (Harmony Score)</strong>: تقيس تكامل الأدوار وتنوع الخبرات وسجل العمل المشترك.
            <br />• <strong>أثر التسليم</strong>: كل فجوة يغطيها العضو في مشروع ناجح تتحول إلى دليل رسمي في جواز قدراته.
          </p>
          <div className={styles.grid3}>
            <div className={styles.metricBox}>
              <span className={styles.metricLabel}>القدرة المثبتة مقابل الادعاء</span>
              <span className={styles.metricHint}>التغطية المعتمدة تتطلب دليلاً قابلاً للتحقق</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricLabel}>توزيع الأدوار</span>
              <span className={styles.metricHint}>منع التكرار وسد النواقص التقنية</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricLabel}>مسار سد الفجوات</span>
              <span className={styles.metricHint}>تحويل فجوة الفريق إلى فرصة إثبات في مساحة العمل</span>
            </div>
          </div>
        </section>
      )}

      {/* ═══ شريط الإحصائيات (StatStrip) ═══ */}
      <StatStrip
        stats={[
          { label: 'إجمالي الفرق', value: teams.length, hint: `${activeTeams.length} نشطة · ${completedTeams.length} مكتملة` },
          { label: 'متوسط التغطية المثبتة', value: `${avgCoverage}%`, emphasis: true, hint: 'بناءً على أدلة موثقة' },
          { label: 'متوسط التناغم', value: `${avgHarmony}%`, hint: 'تكامل الأدوار' },
          { label: 'المساهمون النشطون', value: totalActiveMembers, hint: 'في جميع الفرق' },
        ]}
        label="إحصائيات الفرق"
      />

      {/* ═══ شريط الفلترة ═══ */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--line-soft)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} role="group" aria-label="تصفية الفرق">
          {[
            { id: 'all', label: `جميع الفرق (${teams.length})` },
            { id: 'active', label: `نشطة (${activeTeams.length})` },
            { id: 'forming', label: `قيد التشكيل (${teams.filter((t) => t.status === 'forming').length})` },
            { id: 'completed', label: `مكتملة (${completedTeams.length})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className="btn ghost sm"
              style={{
                borderColor: filter === f.id ? 'var(--border-selected)' : undefined,
                background: filter === f.id ? 'var(--bg-selected)' : undefined,
                fontWeight: filter === f.id ? 700 : 500,
              }}
              onClick={() => setFilter(f.id as typeof filter)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ شبكة بطاقات الفرق ═══ */}
      <div className={styles.teamGrid}>
        {displayedTeams.map((team) => {
          // إعداد أجزاء شريط الإثبات ProofStrip
          const proofSegments: ProofSegment[] = team.requiredCapabilities.map((cap, i) => {
            const hasVerified = team.members.some((m) => m.verifiedCapabilities.includes(cap));
            const hasClaimed = team.members.some((m) => m.capabilities.includes(cap));
            const state = hasVerified ? 'proven' : hasClaimed ? 'claimed' : 'gap';
            return {
              id: `cap-${i}`,
              label: cap,
              state,
              weight: 1,
            };
          });

          return (
            <article key={team.id} className={styles.teamCard} aria-labelledby={`team-title-${team.id}`}>
              <div className={styles.teamCardHead}>
                <div>
                  <h3 id={`team-title-${team.id}`} className={styles.teamTitle}>
                    {team.name}
                  </h3>
                  <p className={styles.teamDesc}>{team.description}</p>
                </div>
                <Badge variant={STATUS_VARIANT[team.status]} size="sm">
                  {STATUS_LABEL[team.status]}
                </Badge>
              </div>

              {/* شريط الإثبات والتغطية لكل فريق */}
              <div className={styles.coveragePreview}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={styles.coverageLabel}>شريط تغطية القدرات:</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink)' }}>
                    <b className="num">{team.coveragePercentage}%</b> مغطاة بأدلة
                  </span>
                </div>
                <ProofStrip
                  segments={proofSegments}
                  size="sm"
                  legend
                  label={`تغطية قدرات فريق ${team.name}`}
                />
              </div>

              {/* مصفوفة التناغم والأرقام */}
              <div className={styles.teamMetrics}>
                <div className={styles.metricItem}>
                  <Target size={15} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
                  <div>
                    <div className={styles.metricValueSmall}><span className="num">{team.coveragePercentage}%</span></div>
                    <div className={styles.metricLabelSmall}>تغطية الأدلة</div>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <Trophy size={15} style={{ color: 'var(--proof)' }} aria-hidden="true" />
                  <div>
                    <div className={styles.metricValueSmall}><span className="num">{team.harmonyScore}%</span></div>
                    <div className={styles.metricLabelSmall}>تناغم الأدوار</div>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <Users size={15} style={{ color: 'var(--ink-2)' }} aria-hidden="true" />
                  <div>
                    <div className={styles.metricValueSmall}><span className="num">{team.members.length}</span></div>
                    <div className={styles.metricLabelSmall}>أعضاء الفريق</div>
                  </div>
                </div>
              </div>

              {/* أعضاء الفريق وما يكتسبه كل عضو */}
              <div className={styles.teamMembers}>
                <span className={styles.coverageLabel}>أعضاء الفريق ومكاسب الأدلة:</span>
                <ul className={styles.membersList}>
                  {team.members.map((member) => {
                    const topCap = member.verifiedCapabilities[0] || member.capabilities[0] || 'إنجاز مرحلي';
                    return (
                      <li key={member.id} className={styles.memberRow}>
                        <div className={styles.memberMeta}>
                          <span
                            className={styles.memberAvatar}
                            style={av(member.name)}
                            aria-hidden="true"
                          >
                            {member.name.charAt(0)}
                          </span>
                          <div>
                            <span style={{ fontWeight: 600, color: 'var(--ink)', display: 'block' }}>
                              {member.name}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--ink-3)' }}>
                              {ROLE_LABEL[member.role] || member.role}
                            </span>
                          </div>
                        </div>

                        <span className={styles.memberGain}>
                          يكتسب إثبات: <bdi dir="ltr">{topCap}</bdi>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* أزرار الإجراءات للبطاقة */}
              <div className={styles.teamActions}>
                <button
                  type="button"
                  className="btn ghost sm"
                  style={{ flex: 1 }}
                  onClick={() => navigate(ROUTES.M20_DETAILS.replace(':id', team.id))}
                >
                  <GitFork size={14} aria-hidden="true" />
                  مصفوفة التغطية والتفاصيل
                </button>
                <button
                  type="button"
                  className="btn ghost sm"
                  style={{ flex: 1 }}
                  onClick={() => navigate(`/workspace/m21`)}
                >
                  <ArrowRight size={14} aria-hidden="true" />
                  مساحة العمل
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* ═══ الرؤى والتوجيه ═══ */}
      <section className={styles.insightCard} aria-labelledby="insights-heading">
        <h2 id="insights-heading" style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <TrendingUp size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
          مؤشرات الجاهزية وسد الفجوات
        </h2>
        <div className={styles.insightGrid}>
          <div className={styles.insightItem}>
            <CheckCircle size={18} style={{ color: 'var(--proof-text)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 700, color: 'var(--ink)' }}>
                {teams.filter((t) => t.coveragePercentage === 100).length} فرق بتغطية مثبتة 100%
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>جاهزة للتنفيذ الفوري وإغلاق حلقة الإثبات</div>
            </div>
          </div>

          <div className={styles.insightItem}>
            <AlertTriangle size={18} style={{ color: 'var(--gap-text)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 700, color: 'var(--ink)' }}>
                {teams.filter((t) => t.coveragePercentage < 80).length} فرق تحتاج سد فجوات
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>يمكن دعوة أعضاء إضافيين أو تدريب الفريق عبر التحديات</div>
            </div>
          </div>

          <div className={styles.insightItem}>
            <Award size={18} style={{ color: 'var(--proof)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 700, color: 'var(--ink)' }}>
                أعلى تناغم: {teams.reduce((max, t) => (t.harmonyScore > max.harmonyScore ? t : max), teams[0])?.name || '—'}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>
                تناغم <span className="num">{Math.max(...teams.map((t) => t.harmonyScore))}%</span> بين تخصصات الفريق
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default M20OverviewPage;
