import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  GraduationCap,
  Award,
  FolderGit2,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Globe,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  X,
  Share2,
  Camera,
  Upload,
  RefreshCw,
  Check,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import {
  ProfileEditorService,
  EditableProfileData,
  type WorkExperience
} from '../../services/profile-editor.service';
import { GitHubService } from '../../services/github.service';
import { Button, GithubIcon, LinkedinIcon } from '../../components/ui';
import { ProofStrip } from '../../components/domain/ProofStrip';
import styles from './LinkedInProfilePage.module.css';

/** صيغ العدد العربية: 1 / 2 / 3–10 / 11+ */
const countOf = (n: number, one: string, two: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${many}`;

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80'
];

const BANNER_PRESETS = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&h=450&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&h=450&q=80',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&h=450&q=80',
  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1600&h=450&q=80',
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1600&h=450&q=80',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&h=450&q=80'
];

export const LinkedInProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<EditableProfileData>(ProfileEditorService.getProfile());

  // Modal states
  const [activeModal, setActiveModal] = useState<
    'basic' | 'exp' | 'edu' | 'cert' | 'proj' | 'skill' | 'avatar' | 'banner' | 'github-sync' | null
  >(null);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [skillFilter, setSkillFilter] = useState<'all' | 'proven' | 'claimed'>('all');

  // Sync notification toast
  const [syncToast, setSyncToast] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'error' | 'loading';
  }>({
    show: false,
    message: '',
    type: 'success'
  });

  // Avatar & Banner input states
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [customBannerUrl, setCustomBannerUrl] = useState('');
  const avatarFileInputRef = useRef<HTMLInputElement | null>(null);
  const bannerFileInputRef = useRef<HTMLInputElement | null>(null);

  // GitHub sync states
  const [syncUsername, setSyncUsername] = useState(profile.githubUsername || 'sara_dev');
  const [isSyncingGitHub, setIsSyncingGitHub] = useState(false);

  // Form states for modals
  const [basicForm, setBasicForm] = useState({
    fullName: profile.fullName,
    headline: profile.headline,
    bio: profile.bio,
    location: profile.location,
    websiteUrl: profile.websiteUrl || '',
    githubUsername: profile.githubUsername || '',
    linkedinUrl: profile.linkedinUrl || '',
    openToWork: profile.openToWork
  });

  const [expForm, setExpForm] = useState({
    title: '',
    company: '',
    employmentType: 'دوام كامل' as WorkExperience['employmentType'],
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    description: '',
    skillsStr: ''
  });

  const [eduForm, setEduForm] = useState({
    school: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: '',
    grade: '',
    description: ''
  });

  const [certForm, setCertForm] = useState({
    name: '',
    issuingOrg: '',
    issueDate: '',
    credentialId: '',
    credentialUrl: ''
  });

  const [projForm, setProjForm] = useState({
    title: '',
    description: '',
    githubUrl: '',
    url: '',
    technologiesStr: '',
    role: ''
  });

  const [newSkillName, setNewSkillName] = useState('');

  // UIUX 2026-11-14: Esc يغلق أي نافذة مفتوحة
  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveModal(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  // ----------------------------------------------------
  // Handlers
  // ----------------------------------------------------

  const showToast = (message: string, type: 'success' | 'error' | 'loading' = 'success', duration = 4000) => {
    setSyncToast({ show: true, message, type });
    if (duration > 0) {
      setTimeout(() => {
        setSyncToast(prev => ({ ...prev, show: false }));
      }, duration);
    }
  };

  const handleSaveBasic = () => {
    const updated = ProfileEditorService.updateBasicInfo(basicForm);
    setProfile(updated);
    setActiveModal(null);
    showToast('تم تحديث البيانات الأساسية بنجاح وحفظها في قاعدة البيانات.');
  };

  // Avatar Handlers
  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('يرجى اختيار ملف صورة صالح (PNG, JPG, WebP)', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const updated = ProfileEditorService.updateAvatar(reader.result);
        setProfile(updated);
        setActiveModal(null);
        showToast('تم تغيير صورتك الشخصية بنجاح!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectAvatarPreset = (url: string) => {
    const updated = ProfileEditorService.updateAvatar(url);
    setProfile(updated);
    setActiveModal(null);
    showToast('تم تطبيق الصورة الرمزية المختارة!');
  };

  const handleApplyCustomAvatar = () => {
    if (!customAvatarUrl.trim()) return;
    const updated = ProfileEditorService.updateAvatar(customAvatarUrl.trim());
    setProfile(updated);
    setCustomAvatarUrl('');
    setActiveModal(null);
    showToast('تم تحديث الصورة الشخصية من الرابط!');
  };

  // Banner Handlers
  const handleBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('يرجى اختيار ملف صورة صالح (PNG, JPG, WebP)', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const updated = ProfileEditorService.updateBanner(reader.result);
        setProfile(updated);
        setActiveModal(null);
        showToast('تم تغيير غلاف الحساب (البنر) بنجاح!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectBannerPreset = (url: string) => {
    const updated = ProfileEditorService.updateBanner(url);
    setProfile(updated);
    setActiveModal(null);
    showToast('تم تطبيق غلاف الحساب المختار!');
  };

  const handleApplyCustomBanner = () => {
    if (!customBannerUrl.trim()) return;
    const updated = ProfileEditorService.updateBanner(customBannerUrl.trim());
    setProfile(updated);
    setCustomBannerUrl('');
    setActiveModal(null);
    showToast('تم تحديث غلاف الحساب بنجاح!');
  };

  // Live GitHub Sync Handler
  const handleSyncGitHubNow = async (usernameToSync = profile.githubUsername || '7usseinNaser') => {
    if (!usernameToSync.trim()) {
      showToast('يرجى كتابة اسم مستخدم GitHub للمزامنة', 'error');
      return;
    }

    setIsSyncingGitHub(true);
    showToast(`جارٍ الاتصال الحقيقي بـ GitHub API لحساب @${usernameToSync}...`, 'loading', 0);

    try {
      const repos = await GitHubService.fetchRealUserRepos(usernameToSync);
      const updated = ProfileEditorService.importGitHubReposAsProjects(repos);
      // Also update username if changed
      if (profile.githubUsername !== usernameToSync) {
        ProfileEditorService.updateBasicInfo({ githubUsername: usernameToSync });
      }
      setProfile({ ...updated, githubUsername: usernameToSync });
      setActiveModal(null);
      showToast(`تمت مزامنة ${repos.length} مستودعاً حقيقياً من GitHub وإضافتها لمشاريعك وأدلة مهاراتك بنجاح!`, 'success', 5000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'فشلت مزامنة مستودعات GitHub';
      showToast(msg, 'error', 5000);
    } finally {
      setIsSyncingGitHub(false);
    }
  };

  // Experience handlers
  const handleOpenAddExp = () => {
    setEditingExpId(null);
    setExpForm({
      title: '',
      company: '',
      employmentType: 'دوام كامل',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
      skillsStr: ''
    });
    setActiveModal('exp');
  };

  const handleOpenEditExp = (exp: WorkExperience) => {
    setEditingExpId(exp.id);
    setExpForm({
      title: exp.title,
      company: exp.company,
      employmentType: exp.employmentType,
      location: exp.location,
      startDate: exp.startDate,
      endDate: exp.endDate,
      isCurrent: exp.isCurrent,
      description: exp.description,
      skillsStr: exp.skills.join(', ')
    });
    setActiveModal('exp');
  };

  const handleSaveExp = () => {
    const skills = expForm.skillsStr
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    if (editingExpId) {
      const updated = ProfileEditorService.updateExperience(editingExpId, {
        title: expForm.title,
        company: expForm.company,
        employmentType: expForm.employmentType,
        location: expForm.location,
        startDate: expForm.startDate,
        endDate: expForm.endDate,
        isCurrent: expForm.isCurrent,
        description: expForm.description,
        skills
      });
      setProfile(updated);
    } else {
      const updated = ProfileEditorService.addExperience({
        title: expForm.title,
        company: expForm.company,
        employmentType: expForm.employmentType,
        location: expForm.location,
        startDate: expForm.startDate,
        endDate: expForm.endDate,
        isCurrent: expForm.isCurrent,
        description: expForm.description,
        skills,
        isVerified: true
      });
      setProfile(updated);
    }
    setActiveModal(null);
    showToast('تم حفظ تفاصيل الخبرة المهنية بنجاح.');
  };

  const handleDeleteExp = (id: string) => {
    const updated = ProfileEditorService.deleteExperience(id);
    setProfile(updated);
    showToast('تم حذف الخبرة المهنية.');
  };

  // Education handlers
  const handleSaveEdu = () => {
    const updated = ProfileEditorService.addEducation({
      school: eduForm.school,
      degree: eduForm.degree,
      fieldOfStudy: eduForm.fieldOfStudy,
      startDate: eduForm.startDate,
      endDate: eduForm.endDate,
      grade: eduForm.grade,
      description: eduForm.description,
      isVerified: true
    });
    setProfile(updated);
    setActiveModal(null);
    showToast('تمت إضافة المؤهل التعليمي بنجاح.');
  };

  const handleDeleteEdu = (id: string) => {
    const updated = ProfileEditorService.deleteEducation(id);
    setProfile(updated);
  };

  // Certification handlers
  const handleSaveCert = () => {
    const updated = ProfileEditorService.addCertification({
      name: certForm.name,
      issuingOrg: certForm.issuingOrg,
      issueDate: certForm.issueDate,
      credentialId: certForm.credentialId,
      credentialUrl: certForm.credentialUrl,
      isVerified: true
    });
    setProfile(updated);
    setActiveModal(null);
    showToast('تمت إضافة الشهادة المهنية بنجاح.');
  };

  const handleDeleteCert = (id: string) => {
    const updated = ProfileEditorService.deleteCertification(id);
    setProfile(updated);
  };

  // Project handlers
  const handleSaveProj = () => {
    const technologies = projForm.technologiesStr
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const updated = ProfileEditorService.addProject({
      title: projForm.title,
      description: projForm.description,
      githubUrl: projForm.githubUrl,
      url: projForm.url,
      technologies,
      role: projForm.role,
      isVerified: true
    });
    setProfile(updated);
    setActiveModal(null);
    showToast('تمت إضافة المشروع بنجاح إلى ملفك الشخصي.');
  };

  const handleDeleteProj = (id: string) => {
    const updated = ProfileEditorService.deleteProject(id);
    setProfile(updated);
  };

  // Skills handlers
  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const updated = ProfileEditorService.addSkill(newSkillName.trim());
    setProfile(updated);
    setNewSkillName('');
    setActiveModal(null);
    showToast(`تمت إضافة المهارة "${newSkillName.trim()}" (Claimed).`);
  };

  const handleDeleteSkill = (id: string) => {
    const updated = ProfileEditorService.deleteSkill(id);
    setProfile(updated);
  };

  const handleShareProfile = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    showToast('تم نسخ رابط بروفايلك للمشاركة!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Filter skills
  const provenSkills = profile.skills.filter(s => s.isProven);
  const claimedSkills = profile.skills.filter(s => !s.isProven);
  const displayedSkills =
    skillFilter === 'proven'
      ? provenSkills
      : skillFilter === 'claimed'
      ? claimedSkills
      : profile.skills;

  // UIUX 2026-11-14: فتح نموذج البيانات الأساسية من أكثر من مكان
  const openBasic = () => {
    setBasicForm({
      fullName: profile.fullName,
      headline: profile.headline,
      bio: profile.bio,
      location: profile.location,
      websiteUrl: profile.websiteUrl || '',
      githubUsername: profile.githubUsername || '',
      linkedinUrl: profile.linkedinUrl || '',
      openToWork: profile.openToWork
    });
    setActiveModal('basic');
  };
  const openProj = () => {
    setProjForm({ title: '', description: '', githubUrl: '', url: '', technologiesStr: '', role: '' });
    setActiveModal('proj');
  };
  const openEdu = () => {
    setEduForm({ school: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', grade: '', description: '' });
    setActiveModal('edu');
  };
  const openCert = () => {
    setCertForm({ name: '', issuingOrg: '', issueDate: '', credentialId: '', credentialUrl: '' });
    setActiveModal('cert');
  };

  const ghUser = profile.githubUsername || '7usseinNaser';
  const NAV = [
    { id: 'about', label: 'نبذة', n: null as number | null },
    { id: 'projects', label: 'المشاريع', n: profile.projects.length },
    { id: 'skills', label: 'المهارات', n: profile.skills.length },
    { id: 'experience', label: 'الخبرات', n: profile.experiences.length },
    { id: 'education', label: 'التعليم', n: profile.education.length },
    { id: 'certs', label: 'الشهادات', n: profile.certifications.length },
  ];

  return (
    <div className={styles.page} dir="rtl">
      {/* Hidden File Inputs for Avatar and Banner */}
      <input type="file" ref={avatarFileInputRef} onChange={handleAvatarFileChange} accept="image/*" hidden />
      <input type="file" ref={bannerFileInputRef} onChange={handleBannerFileChange} accept="image/*" hidden />

      {/* ═══ رأس الصفحة ═══ */}
      <header className={styles.head}>
        <Link to={ROUTES.MASTER_PROFILE} className={styles.back}>
          <ArrowRight size={15} aria-hidden="true" /> ملفي
        </Link>
        <div className={styles.headRow}>
          <div className={styles.headText}>
            <h1 className={styles.title}>تعديل ملفي</h1>
            <p className={styles.lead}>ما تكتبه هنا ادعاء حتى يُثبته دليل. اربط GitHub لتتحوّل مشاريعك إلى أدلة.</p>
          </div>
          <div className={styles.headActions}>
            <button type="button" className="btn ghost sm" onClick={handleShareProfile}>
              {copiedLink ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}
              {copiedLink ? 'نُسخ الرابط' : 'مشاركة'}
            </button>
            <Link to={ROUTES.MASTER_PROFILE} className="btn ghost sm">
              <Eye size={15} aria-hidden="true" /> كما يراه الآخرون
            </Link>
          </div>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.main}>
          {/* ═══ الهوية ═══ */}
          <section className={styles.identity} aria-label="البيانات الأساسية">
            <div className={styles.banner} style={{ backgroundImage: `url(${profile.bannerUrl})` }}>
              <button type="button" className={styles.bannerBtn} onClick={() => setActiveModal('banner')}>
                <Camera size={14} aria-hidden="true" /> تغيير الغلاف
              </button>
            </div>
            <div className={styles.idBody}>
              <button type="button" className={styles.avatarBtn} onClick={() => setActiveModal('avatar')} aria-label="تغيير الصورة الشخصية">
                <img src={profile.avatarUrl} alt="" className={styles.avatar} />
                <span className={styles.avatarHint} aria-hidden="true"><Camera size={18} /></span>
              </button>
              <div className={styles.idText}>
                <div className={styles.nameRow}>
                  <h2 className={styles.name}>{profile.fullName}</h2>
                  <button type="button" className="btn ghost sm" onClick={openBasic}>
                    <Edit2 size={14} aria-hidden="true" /> تعديل البيانات
                  </button>
                </div>
                <p className={styles.headline} dir="auto">{profile.headline}</p>
                <ul className={styles.meta}>
                  <li><MapPin size={14} aria-hidden="true" /> {profile.location}</li>
                  {profile.githubUsername && (
                    <li><a href={`https://github.com/${profile.githubUsername}`} target="_blank" rel="noreferrer"><GithubIcon size={14} /> <bdi dir="ltr">@{profile.githubUsername}</bdi></a></li>
                  )}
                  {profile.linkedinUrl && (
                    <li><a href={profile.linkedinUrl} target="_blank" rel="noreferrer"><LinkedinIcon size={14} /> LinkedIn</a></li>
                  )}
                  {profile.websiteUrl && (
                    <li><a href={profile.websiteUrl} target="_blank" rel="noreferrer"><Globe size={14} aria-hidden="true" /> موقعي</a></li>
                  )}
                </ul>
              </div>
            </div>
            <div className={styles.openRow} data-on={profile.openToWork || undefined}>
              <span className={styles.openDot} aria-hidden="true" />
              <span>
                <b>{profile.openToWork ? 'متاح لفرص جديدة' : 'غير متاح حالياً'}</b>
                <small>{profile.openToWork ? 'تظهر للشركات حين يطابق دليلك مشكلتها.' : 'لن تظهر في نتائج المطابقة.'}</small>
              </span>
              <button type="button" className={styles.textBtn} onClick={openBasic}>غيّر</button>
            </div>
          </section>

          {/* ═══ نبذة ═══ */}
          <section id="pe-about" className={styles.card} aria-labelledby="h-about">
            <div className={styles.cardHead}>
              <h2 id="h-about" className={styles.h2}>نبذة</h2>
              <button type="button" className={styles.iconBtn} onClick={openBasic} aria-label="تعديل النبذة"><Edit2 size={15} /></button>
            </div>
            {profile.bio ? <p className={styles.bio}>{profile.bio}</p> : <p className={styles.empty}>اكتب سطرين عن نوع المشكلات التي تحب حلّها.</p>}
          </section>

          {/* ═══ المشاريع ═══ */}
          <section id="pe-projects" className={styles.card} aria-labelledby="h-projects">
            <div className={styles.cardHead}>
              <div>
                <h2 id="h-projects" className={styles.h2}>المشاريع</h2>
                <p className={styles.sub}>المشروع المربوط بمستودع يُحلَّل ويصير دليلاً.</p>
              </div>
              <button type="button" className="btn sm" onClick={openProj}><Plus size={15} aria-hidden="true" /> أضف مشروعاً</button>
            </div>
            {profile.projects.length === 0 ? (
              <p className={styles.empty}>لا مشاريع بعد. زامن GitHub أو أضف مشروعاً بيدك.</p>
            ) : (
              <ul className={styles.list}>
                {profile.projects.map(proj => (
                  <li key={proj.id} className={styles.item}>
                    <span className={styles.itemIcon} data-proof={proj.isVerified || undefined} aria-hidden="true">
                      {proj.isVerified ? <ShieldCheck size={18} /> : <FolderGit2 size={18} />}
                    </span>
                    <div className={styles.itemBody}>
                      <div className={styles.itemTitle}>
                        <bdi>{proj.title}</bdi>
                        <span className={styles.stamp} data-state={proj.isVerified ? 'proven' : 'claimed'}>
                          {proj.isVerified ? 'دليل مثبت' : 'ادعاء'}
                        </span>
                      </div>
                      {proj.role && <div className={styles.itemSub}>{proj.role}</div>}
                      {proj.description && <p className={styles.itemDesc}>{proj.description}</p>}
                      {proj.technologies.length > 0 && (
                        <div className={styles.tags}>{proj.technologies.map((t, i) => <bdi key={i} dir="ltr" className={styles.tag}>{t}</bdi>)}</div>
                      )}
                      <div className={styles.links}>
                        {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noreferrer"><GithubIcon size={13} /> الكود</a>}
                        {proj.url && <a href={proj.url} target="_blank" rel="noreferrer"><ExternalLink size={13} aria-hidden="true" /> المعاينة</a>}
                        <Link to={`/evidence/github/inspector?repo=${encodeURIComponent(proj.title)}`}><Sparkles size={13} aria-hidden="true" /> تحليل الكود</Link>
                      </div>
                    </div>
                    <div className={styles.itemActions}>
                      <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDeleteProj(proj.id)} aria-label={`حذف ${proj.title}`}><Trash2 size={15} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* ═══ المهارات ═══ */}
          <section id="pe-skills" className={styles.card} aria-labelledby="h-skills">
            <div className={styles.cardHead}>
              <div>
                <h2 id="h-skills" className={styles.h2}>المهارات</h2>
                <p className={styles.sub}>المهارة التي تضيفها بيدك تبقى ادعاءً حتى تُثبتها بتحدٍّ أو مشروع.</p>
              </div>
              <button type="button" className="btn ghost sm" onClick={() => setActiveModal('skill')}><Plus size={15} aria-hidden="true" /> أضف مهارة</button>
            </div>
            <div className={styles.filters} role="tablist" aria-label="تصفية المهارات">
              {([
                ['all', 'الكل', profile.skills.length],
                ['proven', 'مثبتة', provenSkills.length],
                ['claimed', 'ادعاءات', claimedSkills.length],
              ] as const).map(([id, label, n]) => (
                <button key={id} type="button" role="tab" aria-selected={skillFilter === id} className={styles.filter} onClick={() => setSkillFilter(id)}>
                  {id !== 'all' && <i className={styles.dot} data-state={id} aria-hidden="true" />}
                  {label} <span className="num">{n}</span>
                </button>
              ))}
            </div>
            <ul className={styles.skills}>
              {displayedSkills.map(skill => (
                <li key={skill.id} className={styles.skill} data-state={skill.isProven ? 'proven' : 'claimed'}>
                  <span className={styles.skillMain}>
                    {skill.isProven ? <CheckCircle2 size={16} className={styles.skillIcon} aria-hidden="true" /> : <i className={styles.dot} data-state="claimed" aria-hidden="true" />}
                    <bdi dir="ltr" className={styles.skillName}>{skill.name}</bdi>
                  </span>
                  <span className={styles.skillSide}>
                    {skill.isProven ? (
                      <small>{countOf(skill.evidenceCount || 1, 'دليل واحد', 'دليلان', 'أدلة')}</small>
                    ) : (
                      <Link to={ROUTES.CHALLENGES} className={styles.proveLink}>أثبتها</Link>
                    )}
                    <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDeleteSkill(skill.id)} aria-label={`حذف ${skill.name}`}><X size={14} /></button>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* ═══ الخبرات ═══ */}
          <section id="pe-experience" className={styles.card} aria-labelledby="h-exp">
            <div className={styles.cardHead}>
              <h2 id="h-exp" className={styles.h2}>الخبرات</h2>
              <button type="button" className="btn ghost sm" onClick={handleOpenAddExp}><Plus size={15} aria-hidden="true" /> أضف خبرة</button>
            </div>
            <ul className={styles.list}>
              {profile.experiences.map(exp => (
                <li key={exp.id} className={styles.item}>
                  <span className={styles.itemIcon} aria-hidden="true"><Briefcase size={18} /></span>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTitle}>
                      <bdi>{exp.title}</bdi>
                      {exp.isVerified && <span className={styles.stamp} data-state="proven">موثّقة</span>}
                    </div>
                    <div className={styles.itemSub}>{exp.company} · {exp.employmentType}</div>
                    <div className={styles.itemMeta}>{exp.startDate} – {exp.isCurrent ? 'حتى الآن' : exp.endDate}{exp.location ? ` · ${exp.location}` : ''}</div>
                    {exp.description && <p className={styles.itemDesc}>{exp.description}</p>}
                    {exp.skills.length > 0 && (
                      <div className={styles.tags}>{exp.skills.map((s, i) => <bdi key={i} dir="ltr" className={styles.tag}>{s}</bdi>)}</div>
                    )}
                  </div>
                  <div className={styles.itemActions}>
                    <button type="button" className={styles.iconBtn} onClick={() => handleOpenEditExp(exp)} aria-label={`تعديل ${exp.title}`}><Edit2 size={15} /></button>
                    <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDeleteExp(exp.id)} aria-label={`حذف ${exp.title}`}><Trash2 size={15} /></button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ═══ التعليم ═══ */}
          <section id="pe-education" className={styles.card} aria-labelledby="h-edu">
            <div className={styles.cardHead}>
              <h2 id="h-edu" className={styles.h2}>التعليم</h2>
              <button type="button" className="btn ghost sm" onClick={openEdu}><Plus size={15} aria-hidden="true" /> أضف مؤهلاً</button>
            </div>
            <ul className={styles.list}>
              {profile.education.map(edu => (
                <li key={edu.id} className={styles.item}>
                  <span className={styles.itemIcon} aria-hidden="true"><GraduationCap size={18} /></span>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTitle}><bdi>{edu.school}</bdi></div>
                    <div className={styles.itemSub}>{edu.degree}{edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ''}</div>
                    <div className={styles.itemMeta}>{edu.startDate} – {edu.endDate}{edu.grade ? ` · ${edu.grade}` : ''}</div>
                    {edu.description && <p className={styles.itemDesc}>{edu.description}</p>}
                  </div>
                  <div className={styles.itemActions}>
                    <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDeleteEdu(edu.id)} aria-label={`حذف ${edu.school}`}><Trash2 size={15} /></button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ═══ الشهادات ═══ */}
          <section id="pe-certs" className={styles.card} aria-labelledby="h-certs">
            <div className={styles.cardHead}>
              <h2 id="h-certs" className={styles.h2}>الشهادات</h2>
              <button type="button" className="btn ghost sm" onClick={openCert}><Plus size={15} aria-hidden="true" /> أضف شهادة</button>
            </div>
            <ul className={styles.list}>
              {profile.certifications.map(cert => (
                <li key={cert.id} className={styles.item}>
                  <span className={styles.itemIcon} aria-hidden="true"><Award size={18} /></span>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTitle}>
                      <bdi>{cert.name}</bdi>
                      {cert.isVerified && <span className={styles.stamp} data-state="proven">موثّقة</span>}
                    </div>
                    <div className={styles.itemSub}>{cert.issuingOrg}</div>
                    <div className={styles.itemMeta}>صدرت {cert.issueDate}</div>
                    {cert.credentialUrl && (
                      <div className={styles.links}><a href={cert.credentialUrl} target="_blank" rel="noreferrer"><ExternalLink size={13} aria-hidden="true" /> عرض الشهادة</a></div>
                    )}
                  </div>
                  <div className={styles.itemActions}>
                    <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDeleteCert(cert.id)} aria-label={`حذف ${cert.name}`}><Trash2 size={15} /></button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ═══ العمود الجانبي ═══ */}
        <aside className={styles.rail} aria-label="ملخص الملف">
          <div className={styles.summary}>
            <span className={styles.railLabel}>كم من مهاراتك مثبت؟</span>
            <p className={styles.summaryNum}>
              <span className="num">{provenSkills.length}</span> من <span className="num">{profile.skills.length}</span>
            </p>
            {profile.skills.length > 0 && (
              <ProofStrip
                size="sm"
                label="المهارات: المثبتة والمدّعاة"
                segments={[...provenSkills, ...claimedSkills].map(s => ({ id: s.id, label: s.name, state: s.isProven ? 'proven' as const : 'claimed' as const }))}
              />
            )}
            <ul className={styles.counts}>
              <li>{countOf(profile.projects.length, 'مشروع واحد', 'مشروعان', 'مشاريع')}</li>
              <li>{countOf(profile.experiences.length, 'خبرة واحدة', 'خبرتان', 'خبرات')}</li>
              <li>{countOf(profile.certifications.length, 'شهادة واحدة', 'شهادتان', 'شهادات')}</li>
            </ul>
            <Link to={ROUTES.PASSPORT} className={styles.railLink}>جواز القدرات <ArrowLeft size={14} aria-hidden="true" /></Link>
          </div>

          {/* الكتلة القوية الوحيدة: GitHub يحوّل الادعاء إلى دليل */}
          <div className={styles.github}>
            <span className={styles.ghTag}><GithubIcon size={15} /> <bdi dir="ltr">@{ghUser}</bdi></span>
            <p className={styles.ghTitle}>حوّل مستودعاتك إلى أدلة</p>
            <p className={styles.ghText}>نسحب مستودعاتك العامة ونحلّلها، فتتحوّل المشاريع إلى أدلة في ملفك.</p>
            <button type="button" className="btn" onClick={() => handleSyncGitHubNow(ghUser)} disabled={isSyncingGitHub}>
              <RefreshCw size={15} className={isSyncingGitHub ? 'spin' : ''} aria-hidden="true" />
              {isSyncingGitHub ? 'جارٍ السحب…' : 'زامن الآن'}
            </button>
            <button type="button" className={styles.ghAlt} onClick={() => setActiveModal('github-sync')}>حساب آخر؟</button>
          </div>

          <nav className={styles.jump} aria-label="أقسام الملف">
            {NAV.map(s => (
              <a key={s.id} href={`#pe-${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`pe-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                {s.label} {s.n !== null && <span className="num">{s.n}</span>}
              </a>
            ))}
          </nav>
        </aside>
      </div>

      {createPortal(
        <div dir="rtl">
          {/* إشعار المزامنة */}
          {syncToast.show && (
            <div className={styles.toast} role="status" data-type={syncToast.type}>
              {syncToast.type === 'loading' && <RefreshCw size={17} className="spin" aria-hidden="true" />}
              {syncToast.type === 'success' && <CheckCircle2 size={17} aria-hidden="true" />}
              {syncToast.type === 'error' && <AlertCircle size={17} aria-hidden="true" />}
              <span>{syncToast.message}</span>
              <button type="button" className={styles.iconBtn} onClick={() => setSyncToast(prev => ({ ...prev, show: false }))} aria-label="إغلاق"><X size={15} /></button>
            </div>
          )}


      {/* Avatar Customization Modal */}
      {activeModal === 'avatar' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>تغيير الصورة الشخصية</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              {/* Current Preview */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <img
                  src={profile.avatarUrl}
                  alt="Avatar Preview"
                  style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--proof)' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink)' }}>معاينة صورتك الحالية</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-2)' }}>يمكنك رفع صورة من جهازك أو اختيار صورة رمزية حديثة.</div>
                </div>
              </div>

              {/* Upload from PC */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>رفع صورة من جهازك</label>
                <div
                  className={styles.uploadTrigger}
                  onClick={() => avatarFileInputRef.current?.click()}
                >
                  <Upload size={20} style={{ color: 'var(--proof)' }} />
                  <span>انقر لاختيار ملف صورة من حاسوبك (PNG, JPG, WebP)</span>
                </div>
              </div>

              {/* Presets */}
              <div className={styles.formGroup} style={{ marginTop: '1.25rem' }}>
                <label className={styles.formLabel}>أو اختر من النماذج الاحترافية الجاهزة:</label>
                <div className={styles.avatarPresetGrid}>
                  {AVATAR_PRESETS.map((preset, idx) => (
                    <img
                      key={idx}
                      src={preset}
                      alt={`Avatar Preset ${idx}`}
                      className={`${styles.avatarThumb} ${profile.avatarUrl === preset ? styles.selected : ''}`}
                      onClick={() => handleSelectAvatarPreset(preset)}
                    />
                  ))}
                </div>
              </div>

              {/* Direct URL */}
              <div className={styles.formGroup} style={{ marginTop: '1.25rem' }}>
                <label className={styles.formLabel}>أو أدخل رابط صورة مباشر:</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="url"
                    className={styles.formInput}
                    placeholder="https://example.com/avatar.jpg"
                    value={customAvatarUrl}
                    onChange={e => setCustomAvatarUrl(e.target.value)}
                  />
                  <Button variant="proof" size="sm" onClick={handleApplyCustomAvatar} disabled={!customAvatarUrl.trim()}>
                    تطبيق
                  </Button>
                </div>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إغلاق</Button>
            </div>
          </div>
        </div>
      )}

      {/* Banner Customization Modal */}
      {activeModal === 'banner' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>تغيير غلاف الحساب</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              {/* Current Preview */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-2)', marginBottom: '0.4rem' }}>
                  معاينة الغلاف الحالي:
                </div>
                <div
                  style={{
                    height: '110px',
                    borderRadius: '12px',
                    backgroundImage: `url(${profile.bannerUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid var(--line)'
                  }}
                />
              </div>

              {/* Upload from PC */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>رفع غلاف من جهازك</label>
                <div
                  className={styles.uploadTrigger}
                  onClick={() => bannerFileInputRef.current?.click()}
                >
                  <Upload size={20} style={{ color: 'var(--proof)' }} />
                  <span>انقر لاختيار صورة غلاف عريضة من حاسوبك</span>
                </div>
              </div>

              {/* Presets */}
              <div className={styles.formGroup} style={{ marginTop: '1.25rem' }}>
                <label className={styles.formLabel}>أو اختر من خلفيات قُدرة التكنولوجية الفاخرة:</label>
                <div className={styles.presetGrid}>
                  {BANNER_PRESETS.map((preset, idx) => (
                    <div
                      key={idx}
                      className={`${styles.presetThumb} ${profile.bannerUrl === preset ? styles.selected : ''}`}
                      style={{ backgroundImage: `url(${preset})` }}
                      onClick={() => handleSelectBannerPreset(preset)}
                    />
                  ))}
                </div>
              </div>

              {/* Direct URL */}
              <div className={styles.formGroup} style={{ marginTop: '1.25rem' }}>
                <label className={styles.formLabel}>أو أدخل رابط صورة مباشر:</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="url"
                    className={styles.formInput}
                    placeholder="https://example.com/cover.jpg"
                    value={customBannerUrl}
                    onChange={e => setCustomBannerUrl(e.target.value)}
                  />
                  <Button variant="proof" size="sm" onClick={handleApplyCustomBanner} disabled={!customBannerUrl.trim()}>
                    تطبيق
                  </Button>
                </div>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إغلاق</Button>
            </div>
          </div>
        </div>
      )}

      {/* GitHub Sync Modal */}
      {activeModal === 'github-sync' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                <span style={{ verticalAlign: 'middle', marginLeft: '0.5rem', display: 'inline-flex' }}>
                  <GithubIcon size={20} />
                </span>
                مزامنة مستودعات GitHub الحية
              </h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>اسم مستخدم GitHub</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: 7usseinNaser"
                  value={syncUsername}
                  onChange={e => setSyncUsername(e.target.value)}
                />
              </div>
              <div style={{ background: 'var(--proof-tint)', border: '1px solid var(--proof-line)', borderRadius: '10px', padding: '0.85rem', marginTop: '1rem', fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--ink)' }}>
                <strong>كيف تعمل المزامنة الحية؟</strong><br />
                يقوم النظام بالاتصال مباشرة بواجهة <code>api.github.com</code> لسحب مستودعاتك العامة الحقيقية، وتحليل اللغات البرمجية والنجوم والمساهمات، ودمجها مباشرة في ملفك كأدلة مشاريع هندسية معتمدة.
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button
                variant="proof"
                size="sm"
                onClick={() => handleSyncGitHubNow(syncUsername)}
                disabled={isSyncingGitHub || !syncUsername.trim()}
                leftIcon={<RefreshCw size={14} className={isSyncingGitHub ? 'spin' : ''} />}
              >
                {isSyncingGitHub ? 'جارٍ السحب الحقيقي...' : 'بدء المزامنة الفورية'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Basic Info Modal */}
      {activeModal === 'basic' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>تعديل البيانات الأساسية</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الاسم الكامل</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={basicForm.fullName}
                  onChange={e => setBasicForm({ ...basicForm, fullName: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>المسمى الوظيفي والعنوان المهني</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={basicForm.headline}
                  onChange={e => setBasicForm({ ...basicForm, headline: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الموقع الجغرافي</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={basicForm.location}
                  onChange={e => setBasicForm({ ...basicForm, location: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>نبذة عنك</label>
                <textarea
                  rows={4}
                  className={styles.formTextarea}
                  value={basicForm.bio}
                  onChange={e => setBasicForm({ ...basicForm, bio: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>اسم مستخدم GitHub</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    value={basicForm.githubUsername}
                    onChange={e => setBasicForm({ ...basicForm, githubUsername: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>رابط LinkedIn</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    value={basicForm.linkedinUrl}
                    onChange={e => setBasicForm({ ...basicForm, linkedinUrl: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>رابط موقعك الشخصي</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={basicForm.websiteUrl}
                  onChange={e => setBasicForm({ ...basicForm, websiteUrl: e.target.value })}
                />
              </div>
              <div className={styles.formGroup} style={{ marginTop: '0.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--ink)' }}>
                  <input
                    type="checkbox"
                    checked={basicForm.openToWork}
                    onChange={e => setBasicForm({ ...basicForm, openToWork: e.target.checked })}
                    style={{ accentColor: 'var(--proof)', width: '16px', height: '16px' }}
                  />
                  <span>إظهار شارة متاح لفرص العمل والمشاريع</span>
                </label>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleSaveBasic}>حفظ التغييرات</Button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Experience Modal */}
      {activeModal === 'exp' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>{editingExpId ? 'تعديل الخبرة المهنية' : 'إضافة خبرة مهنية جديدة'}</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>المسمى الوظيفي *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: Senior Full-Stack Engineer"
                  value={expForm.title}
                  onChange={e => setExpForm({ ...expForm, title: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>الشركة أو المنظمة *</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="اسم الشركة"
                    value={expForm.company}
                    onChange={e => setExpForm({ ...expForm, company: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>نوع التوظيف</label>
                  <select
                    className={styles.formSelect}
                    value={expForm.employmentType}
                    onChange={e => setExpForm({ ...expForm, employmentType: e.target.value as WorkExperience['employmentType'] })}
                  >
                    <option value="دوام كامل">دوام كامل</option>
                    <option value="دوام جزئي">دوام جزئي</option>
                    <option value="عمل حر">عمل حر (Freelance)</option>
                    <option value="عقد">عقد مؤقت</option>
                  </select>
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الموقع الجغرافي</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: الرياض، السعودية (عن بُعد)"
                  value={expForm.location}
                  onChange={e => setExpForm({ ...expForm, location: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>تاريخ البدء</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="مثال: 2022-01"
                    value={expForm.startDate}
                    onChange={e => setExpForm({ ...expForm, startDate: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>تاريخ الانتهاء</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="مثال: 2023-12"
                    disabled={expForm.isCurrent}
                    value={expForm.isCurrent ? 'حتى الآن' : expForm.endDate}
                    onChange={e => setExpForm({ ...expForm, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.88rem', color: 'var(--ink)' }}>
                  <input
                    type="checkbox"
                    checked={expForm.isCurrent}
                    onChange={e => setExpForm({ ...expForm, isCurrent: e.target.checked })}
                    style={{ accentColor: 'var(--proof)', width: '16px', height: '16px' }}
                  />
                  <span>أعمل حالياً في هذه الوظيفة</span>
                </label>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الوصف والمسؤوليات والإنجازات</label>
                <textarea
                  rows={4}
                  className={styles.formTextarea}
                  placeholder="اذكر أهم ما أنجزته والتقنيات المعمارية التي استخدمتها..."
                  value={expForm.description}
                  onChange={e => setExpForm({ ...expForm, description: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>المهارات المستخدمة (مفصولة بفواصل)</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="React, TypeScript, Docker, CI/CD"
                  value={expForm.skillsStr}
                  onChange={e => setExpForm({ ...expForm, skillsStr: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleSaveExp} disabled={!expForm.title || !expForm.company}>
                حفظ الخبرة
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Education Modal */}
      {activeModal === 'edu' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>إضافة مؤهل تعليمي</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>المؤسسة التعليمية / الجامعة *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="اسم الجامعة أو المعهد"
                  value={eduForm.school}
                  onChange={e => setEduForm({ ...eduForm, school: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>الدرجة العلمية</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="مثال: بكالوريوس"
                    value={eduForm.degree}
                    onChange={e => setEduForm({ ...eduForm, degree: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>التخصص / مجال الدراسة</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="مثال: هندسة البرمجيات"
                    value={eduForm.fieldOfStudy}
                    onChange={e => setEduForm({ ...eduForm, fieldOfStudy: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>سنة البدء</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="2018"
                    value={eduForm.startDate}
                    onChange={e => setEduForm({ ...eduForm, startDate: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>سنة التخرج</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="2022"
                    value={eduForm.endDate}
                    onChange={e => setEduForm({ ...eduForm, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>التقدير / الدرجة</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: ممتاز مع مرتبة الشرف"
                  value={eduForm.grade}
                  onChange={e => setEduForm({ ...eduForm, grade: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleSaveEdu} disabled={!eduForm.school}>
                حفظ المؤهل
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Certification Modal */}
      {activeModal === 'cert' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>إضافة شهادة مهنية</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>اسم الشهادة أو الترخيص *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: AWS Certified Solutions Architect"
                  value={certForm.name}
                  onChange={e => setCertForm({ ...certForm, name: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الجهة المصدرة للشهادة *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: Amazon Web Services"
                  value={certForm.issuingOrg}
                  onChange={e => setCertForm({ ...certForm, issuingOrg: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>تاريخ الإصدار</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="2023-05"
                    value={certForm.issueDate}
                    onChange={e => setCertForm({ ...certForm, issueDate: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>معرف الاعتماد (Credential ID)</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="اختياري"
                    value={certForm.credentialId}
                    onChange={e => setCertForm({ ...certForm, credentialId: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>رابط التحقق الرسمي من الشهادة</label>
                <input
                  type="url"
                  className={styles.formInput}
                  placeholder="https://..."
                  value={certForm.credentialUrl}
                  onChange={e => setCertForm({ ...certForm, credentialUrl: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleSaveCert} disabled={!certForm.name || !certForm.issuingOrg}>
                حفظ الشهادة
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {activeModal === 'proj' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>إضافة مشروع مميز للبورتفوليو</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>اسم المشروع *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="اسم التطبيق أو المنصة"
                  value={projForm.title}
                  onChange={e => setProjForm({ ...projForm, title: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>دورك في المشروع</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: Full-Stack Developer"
                  value={projForm.role}
                  onChange={e => setProjForm({ ...projForm, role: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>وصف المشروع والإنجاز التقني</label>
                <textarea
                  rows={3}
                  className={styles.formTextarea}
                  placeholder="ما المشكلة التي يحلها المشروع وما التقنيات المستخدمة؟"
                  value={projForm.description}
                  onChange={e => setProjForm({ ...projForm, description: e.target.value })}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>رابط GitHub</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="https://github.com/..."
                    value={projForm.githubUrl}
                    onChange={e => setProjForm({ ...projForm, githubUrl: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>رابط المعاينة الحية</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="https://..."
                    value={projForm.url}
                    onChange={e => setProjForm({ ...projForm, url: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>التقنيات المستخدمة (مفصولة بفواصل)</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="React, TypeScript, FastAPI, Docker"
                  value={projForm.technologiesStr}
                  onChange={e => setProjForm({ ...projForm, technologiesStr: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleSaveProj} disabled={!projForm.title}>
                حفظ المشروع
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Skill Modal */}
      {activeModal === 'skill' && (
        <div className={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>إضافة مهارة جديدة</h3>
              <button className={styles.iconBtn} onClick={() => setActiveModal(null)}><X size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>اسم المهارة أو التقنية *</label>
                <input
                  type="text"
                  className={styles.formInput}
                  placeholder="مثال: Next.js, Docker, Kubernetes"
                  value={newSkillName}
                  onChange={e => setNewSkillName(e.target.value)}
                  autoFocus
                />
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-2)', lineHeight: 1.5 }}>
                💡 المهارة ستُضاف مبدئياً كـ <strong>ادعاء ذاتي</strong>، ويمكنك ترقيتها إلى <strong>مثبتة بالأدلة</strong> بربط مستودع كود أو إنجاز تحدي عملي في المنصة.
              </p>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="ghost" size="sm" onClick={() => setActiveModal(null)}>إلغاء</Button>
              <Button variant="proof" size="sm" onClick={handleAddSkill} disabled={!newSkillName.trim()}>
                إضافة المهارة
              </Button>
            </div>
          </div>
        </div>
      )}
        </div>,
        document.body
      )}
    </div>
  );
};

export default LinkedInProfilePage;
