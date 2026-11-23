import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M23EmptyPage.module.css';
import { ArrowLeftRight, ArrowRight, BarChart3, FileText, Paperclip, Plus } from 'lucide-react';

interface EmptyStateConfig {
  icon: typeof FileText;
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const EMPTY_STATES: Record<string, EmptyStateConfig> = {
  feed: {
    icon: FileText,
    title: 'لا توجد مشاركات بعد',
    description: 'كن أول من يشارك تجربة تقنية أو يطرح سؤالاً عملياً في المجتمع.',
    actionLabel: 'إنشاء مشاركة جديدة',
    actionRoute: ROUTES.M23_CREATE,
  },
  resources: {
    icon: Paperclip,
    title: 'لا توجد مصادر مشتركة',
    description: 'شارك أدوات، مراجع هندسية، أو أدلة معمارية مفيدة مع المهندسين.',
    actionLabel: 'إضافة مرجع',
    actionRoute: ROUTES.M23_CREATE,
  },
  exchange: {
    icon: ArrowLeftRight,
    title: 'لا توجد طلبات تبادل خبرات',
    description: 'ابدأ بمشاركة قدراتك أو التعاون في مشاريع وتحديات مع أعضاء المجتمع.',
    actionLabel: 'ابدأ نقاشاً',
    actionRoute: ROUTES.M23_CREATE,
  },
  stats: {
    icon: BarChart3,
    title: 'لا توجد إحصائيات متاحة حالياً',
    description: 'ستظهر الإحصائيات التفصيلية فور بدء التفاعل وتوثيق الأدلة.',
    actionLabel: 'العودة للمجتمع',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
};

export function M23EmptyPage({ type = 'feed' }: { type?: string }) {
  const navigate = useNavigate();
  const config = EMPTY_STATES[type] || EMPTY_STATES.feed;
  const Icon = config.icon;

  return (
    <main id="main" className="wrap" tabIndex={-1} dir="rtl" style={{ padding: 'clamp(2rem,5vw,4rem) 0', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className={styles.empty}>
        <div className={styles.icon} aria-hidden="true" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--proof-text)', margin: '0 auto 1.25rem' }}>
          <Icon size={30} aria-hidden="true" />
        </div>
        <h1 className="scr-t">{config.title}</h1>
        <p className={styles.desc}>{config.description}</p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          {config.actionLabel && config.actionRoute && (
            <button
              type="button"
              className="btn"
              onClick={() => navigate(config.actionRoute!)}
            >
              <Plus size={16} aria-hidden="true" /> {config.actionLabel}
            </button>
          )}
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M23_OVERVIEW)}
          >
            <ArrowRight size={15} aria-hidden="true" /> العودة للمجتمع
          </button>
        </div>
      </div>
    </main>
  );
}

export default M23EmptyPage;
