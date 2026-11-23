import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Briefcase,
  Layers,
  PlusCircle,
  Users,
  Compass
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { useRole } from '../../contexts/useRole';
import { MasterProfileService } from '../../services/master-profile.service';
import { MasterProfileData } from '../../services/types';
import { ProfileHeader } from '../../components/domain/ProfileHeader';
import { Button } from '../../components/ui/Button';
import { TalentHome } from './TalentHome';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useRole();
  const [profile, setProfile] = useState<MasterProfileData | null>(null);

  useEffect(() => {
    MasterProfileService.getProfile().then(setProfile);
  }, []);

  // UIUX 2026-11-14: رئيسية الشركة الجديدة هي /company، فلا نعرض النسخة القديمة هنا
  if (role === 'c') return <Navigate to={ROUTES.COMPANY_HOME} replace />;

  if (!profile) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }} dir="rtl">
        <p>جاري تحميل لوحة تحكم قُدرة...</p>
      </div>
    );
  }

  // UIUX 2026-11-13: رئيسية الفرد صارت مكوّناً مستقلاً باتجاه «شريط الإثبات»
  if (role === 'u') return <TalentHome profile={profile} />;

  return (
    <div className={styles.homePage} dir="rtl">
      {/* Profile Header with Role Switcher Context */}
      <ProfileHeader
        user={profile.user}
        trustScore={profile.trustScore}
        actions={
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/profile/edit')}
              leftIcon={<Briefcase size={15} />}
            >
              البروفايل المهني (LinkedIn)
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/profile/passport')}
              leftIcon={<Sparkles size={15} />}
            >
              جواز القدرات
            </Button>
          </div>
        }
      />

      {/* ======================================================== */}
      {/* 1. TALENT VIEW (دور المطور والكفاءة) */}
      {/* ======================================================== */}
      {/* ======================================================== */}
      {/* 2. ORGANIZATION VIEW (دور المنشأة وأصحاب المشكلات) */}
      {/* ======================================================== */}
      {role === 'c' && (
        <>
          {/* Organization Hero Banner */}
          {/* UIUX: كانت كتلة داكنة ثابتة اللون، فاختفى العنوان والزر الثانوي (نص داكن على داكن). صارت سطحاً يتبع الثيم. */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--line-soft)',
            borderRadius: 'var(--r-xl)',
            padding: 'clamp(1.25rem, 3vw, 2rem)',
            boxShadow: 'var(--sh-1)'
          }}>
            <span style={{ fontSize: 'var(--t-small)', color: 'var(--proof-text)', fontWeight: 600 }}>
              مساحة حل المشكلات والمطابقة الذكية
            </span>
            <h2 style={{ fontSize: 'var(--t-h1)', fontWeight: 700, margin: '0.5rem 0 0.75rem', color: 'var(--ink)', lineHeight: 1.35 }}>
              اطرح مشكلتك التقنية، والذكاء الاصطناعي يطابقها مع أفضل الكفاءات بأدلة مفسرة
            </h2>
            <p style={{ color: 'var(--ink-2)', fontSize: 'var(--t-body)', maxWidth: '44rem', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
              قُدرة لا تبحث عن مجرد مسميات سيرة ذاتية، بل تبحث في قاعدة أدلة الكود والمشاريع الحقيقية لترشيح مهندسين أثبتوا قدرتهم على حل نفس المشكلة.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate(ROUTES.PROBLEM)}
                leftIcon={<PlusCircle size={18} />}
              >
                طرح مشكلة جديدة للتحليل
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => navigate(ROUTES.CANDIDATES)}
                leftIcon={<Users size={18} />}
              >
                استعراض المرشحين المطابقين
              </Button>
            </div>
          </div>

          {/* Quick Problem Actions Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}>
            <div
              onClick={() => navigate(ROUTES.PROBLEM)}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: '14px',
                padding: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--proof)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--line)')}
            >
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'color-mix(in srgb, var(--proof) 12%, transparent)', color: 'var(--proof-text)', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>
                <Layers size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.4rem', color: 'var(--ink)' }}>
                1. تفكيك المشكلة بالذكاء الاصطناعي
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-3)', margin: 0, lineHeight: 1.5 }}>
                أدخل وصف المشكلة البرمجية أو التحدي ليقوم النظام باستخراج القدرات المطلوبة.
              </p>
            </div>

            <div
              onClick={() => navigate(ROUTES.PROBLEM_MATCH_REPORT)}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: '14px',
                padding: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--proof)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--line)')}
            >
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'color-mix(in srgb, var(--proof) 12%, transparent)', color: 'var(--proof-text)', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>
                <Users size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.4rem', color: 'var(--ink)' }}>
                2. المطابقة المفسرة
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-3)', margin: 0, lineHeight: 1.5 }}>
                رؤية المرشحين مع كارت التفسير: لماذا رُشح هذا المهندس وما هي الأدلة المثبتة والفجوات المتبقية.
              </p>
            </div>

            <div
              onClick={() => navigate(ROUTES.COMPARE)}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: '14px',
                padding: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--proof)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--line)')}
            >
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'color-mix(in srgb, var(--gap) 12%, transparent)', color: 'var(--gap-text)', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>
                <Compass size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.4rem', color: 'var(--ink)' }}>
                3. مقارنة الكفاءات وبناء الفرق
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-3)', margin: 0, lineHeight: 1.5 }}>
                مقارنة كفاءات مرشحين متعددين لتغطية كافة جوانب المشكلة وتشكيل فريق متكامل هندسياً.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
