import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { Badge } from '../../../components/ui/Badge';
import styles from './M23ResultsPage.module.css';
import { ArrowLeftRight, ArrowRight, BarChart3, FileText, Paperclip, Sparkles, TrendingUp, Users } from 'lucide-react';

interface CommunityStats {
  totalPosts: number;
  totalMembers: number;
  totalResources: number;
  totalExchanges: number;
  topTags: { tag: string; count: number }[];
  topContributors: { name: string; avatar: string; posts: number; likes: number }[];
  engagementRate: number;
}

const stats: CommunityStats = {
  totalPosts: 1247,
  totalMembers: 3421,
  totalResources: 89,
  totalExchanges: 156,
  topTags: [
    { tag: 'React', count: 234 },
    { tag: 'TypeScript', count: 198 },
    { tag: 'PostgreSQL', count: 167 },
    { tag: 'FastAPI', count: 145 },
    { tag: 'Docker', count: 132 },
    { tag: 'Kubernetes', count: 98 },
    { tag: 'DevOps', count: 87 },
    { tag: 'AI/ML', count: 76 },
  ],
  topContributors: [
    { name: 'سارة المطيري', avatar: 'س', posts: 23, likes: 1240 },
    { name: 'نورة القحطاني', avatar: 'ن', posts: 18, likes: 980 },
    { name: 'خالد العتيبي', avatar: 'خ', posts: 15, likes: 760 },
    { name: 'أحمد الزهراني', avatar: 'أ', posts: 12, likes: 540 },
    { name: 'فهد الدوسري', avatar: 'ف', posts: 10, likes: 430 },
  ],
  engagementRate: 12.5,
};

export function M23ResultsPage() {
  const navigate = useNavigate();

  return (
    <main id="main" className="wrap" tabIndex={-1} dir="rtl" style={{ padding: 'clamp(1.5rem,4vw,2.75rem) 0 5rem' }}>
      <div className={styles.header}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M23_OVERVIEW)}
        >
          <ArrowRight size={15} aria-hidden="true" /> العودة للمجتمع
        </button>
        <h1 className="scr-t">إحصائيات المجتمع</h1>
        <p className={styles.subtitle}>نظرة هادئة على تفاعل المهندسين وتبادل الأدلة والخبرات العملية</p>
      </div>

      <div className={styles.summary}>
        <div className={`box ${styles.summarycard}`}>
          <span className={styles.summaryicon} style={{ color: 'var(--proof-text)', display: 'grid', placeItems: 'center' }}>
            <FileText size={24} aria-hidden="true" />
          </span>
          <div>
            <span className={styles.summarynum}>{stats.totalPosts.toLocaleString('ar-u-nu-latn')}</span>
            <span className={styles.summarylabel}>مشاركة تقنية</span>
          </div>
        </div>

        <div className={`box ${styles.summarycard}`}>
          <span className={styles.summaryicon} style={{ color: 'var(--proof-text)', display: 'grid', placeItems: 'center' }}>
            <Users size={24} aria-hidden="true" />
          </span>
          <div>
            <span className={styles.summarynum}>{stats.totalMembers.toLocaleString('ar-u-nu-latn')}</span>
            <span className={styles.summarylabel}>مهندس موثق</span>
          </div>
        </div>

        <div className={`box ${styles.summarycard}`}>
          <span className={styles.summaryicon} style={{ color: 'var(--gap-text)', display: 'grid', placeItems: 'center' }}>
            <Paperclip size={24} aria-hidden="true" />
          </span>
          <div>
            <span className={styles.summarynum}>{stats.totalResources}</span>
            <span className={styles.summarylabel}>مرجع ومصدر موثق</span>
          </div>
        </div>

        <div className={`box ${styles.summarycard}`}>
          <span className={styles.summaryicon} style={{ color: 'var(--proof-text)', display: 'grid', placeItems: 'center' }}>
            <ArrowLeftRight size={24} aria-hidden="true" />
          </span>
          <div>
            <span className={styles.summarynum}>{stats.totalExchanges}</span>
            <span className={styles.summarylabel}>تبادل قدرات وخبرات</span>
          </div>
        </div>

        <div className={`box ${styles.summarycard}`}>
          <span className={styles.summaryicon} style={{ color: 'var(--proof-text)', display: 'grid', placeItems: 'center' }}>
            <BarChart3 size={24} aria-hidden="true" />
          </span>
          <div>
            <span className={styles.summarynum}>{stats.engagementRate}%</span>
            <span className={styles.summarylabel}>معدل الفائدة المثبتة</span>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.maincol}>
          <div className={`box ${styles.panel}`}>
            <h2 className={styles.paneltitle}>أكثر الوسوم نشاطاً</h2>
            <div className={styles.tagcloud}>
              {stats.topTags.map((item, idx) => (
                <span key={idx} className={styles.tagclouditem}>
                  <Badge variant="neutral">
                    <bdi dir="ltr">{item.tag}</bdi> <span className="num">({item.count})</span>
                  </Badge>
                </span>
              ))}
            </div>
          </div>

          <div className={`box ${styles.panel}`}>
            <h2 className={styles.paneltitle}>أكثر المساهمين إفادة بأدلتهم</h2>
            <div className={styles.contributors}>
              {stats.topContributors.map((contributor, idx) => (
                <div key={idx} className={styles.contributor}>
                  <div className={styles.rank}>#{idx + 1}</div>
                  <div className={styles.contributoravatar} aria-hidden="true">{contributor.avatar}</div>
                  <div className={styles.contributorinfo}>
                    <span className={styles.contributorname}>{contributor.name}</span>
                    <span className={styles.contributormeta}>
                      <span className="num">{contributor.posts}</span> مشاركات موثقة · <span className="num">{contributor.likes}</span> تأكيد فائدة
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sidecol}>
          <div className={`box ${styles.panel}`}>
            <h2 className={styles.paneltitle} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <TrendingUp size={16} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
              النمو خلال آخر 30 يوماً
            </h2>
            <div className={styles.growth}>
              <div className={styles.growthitem}>
                <span className={styles.growthlabel}>مشاركات جديدة</span>
                <span className={`${styles.growthvalue} ${styles.proof}`}>+127</span>
              </div>
              <div className={styles.growthitem}>
                <span className={styles.growthlabel}>أعضاء جدد</span>
                <span className={`${styles.growthvalue} ${styles.proof}`}>+342</span>
              </div>
              <div className={styles.growthitem}>
                <span className={styles.growthlabel}>أدلة ومراجع مضافة</span>
                <span className={`${styles.growthvalue} ${styles.proof}`}>+12</span>
              </div>
              <div className={styles.growthitem}>
                <span className={styles.growthlabel}>تحديات مكتملة</span>
                <span className={`${styles.growthvalue} ${styles.proof}`}>+23</span>
              </div>
            </div>
          </div>

          <div className={`box ${styles.panel}`}>
            <h2 className={styles.paneltitle} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
              أعلى المشاركات إفادة
            </h2>
            <div className={styles.toppests}>
              <div className={styles.toppost}>
                <span className={styles.toppostrank}>1</span>
                <div>
                  <span className={styles.topposttitle}>تحسين أداء PostgreSQL بنسبة 40%</span>
                  <span className={styles.toppostmeta}>42 تأكيد فائدة · 12 رداً عملياً</span>
                </div>
              </div>
              <div className={styles.toppost}>
                <span className={styles.toppostrank}>2</span>
                <div>
                  <span className={styles.topposttitle}>بناء حاويات Docker متعددة المراحل</span>
                  <span className={styles.toppostmeta}>67 تأكيد فائدة · 8 ردود عملية</span>
                </div>
              </div>
              <div className={styles.toppost}>
                <span className={styles.toppostrank}>3</span>
                <div>
                  <span className={styles.topposttitle}>معمارية إدارة الحالة في الواجهات الكبيرة</span>
                  <span className={styles.toppostmeta}>31 تأكيد فائدة · 45 رداً عملياً</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default M23ResultsPage;
