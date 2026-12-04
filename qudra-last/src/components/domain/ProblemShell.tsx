/**
 * ProblemShell: «المشكلة كائن واحد» (الجولة 1، UIUX 2026-11-13).
 *
 * رأس ثابت لكل تبويبات المشكلة: كتلة فيروزية عميقة (السطح القوي الوحيد في الشاشة)
 * فيها العنوان، والمرحلة، وشريط تغطية القدرات بالدليل. تحتها تبويبات بين المسارات الموجودة:
 * الوصف، ثم القدرات، ثم المرشحون، ثم الفريق، ثم المشروع (معطّل حتى يُختار الفريق).
 *
 * العنوان هنا هو H1 الصفحة؛ محتوى كل تبويب يبدأ بـH2.
 */
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { Tabs, type TabItem } from '../patterns'
import { ProofStrip } from './ProofStrip'
import { PROBLEM_DEMO, problemCoverage } from './problemDemo'
import styles from './ProblemShell.module.css'

export type ProblemTab = 'brief' | 'capabilities' | 'candidates' | 'team' | 'project'

const STAGES = ['الوصف', 'القدرات', 'المرشحون', 'الفريق']

export function ProblemShell({ active, children }: { active: ProblemTab; children: ReactNode }) {
  const navigate = useNavigate()
  const p = PROBLEM_DEMO
  const coverage = problemCoverage(p.caps)
  const proven = coverage.filter((c) => c === 'proven').length
  const teamChosen = p.done >= 4

  const tabs: TabItem[] = [
    { id: 'brief', label: 'الوصف', href: `${ROUTES.PROBLEM_CREATION}?edit=1` },
    { id: 'capabilities', label: 'القدرات', count: p.caps.length, href: ROUTES.PROBLEM_ANALYSIS },
    { id: 'candidates', label: 'المرشحون', count: p.candidates.length, href: ROUTES.PROBLEM_CANDIDATES },
    { id: 'team', label: 'الفريق', href: ROUTES.TEAM_BUILDER },
    { id: 'project', label: 'المشروع', href: '/workspace/m21', disabled: !teamChosen },
  ]

  return (
    <div className={styles.page} dir="rtl">
      <button type="button" className={styles.back} onClick={() => navigate('/problem/m15')}>
        <ArrowRight size={15} aria-hidden="true" /> مشاكلي
      </button>

      <header className={styles.block}>
        <div className={styles.text}>
          <span className={styles.kicker}>
            مشكلة نشطة <span aria-hidden="true">·</span> المرحلة: {STAGES[Math.min(p.done, STAGES.length - 1)]}
          </span>
          <h1 className={styles.title}>{p.title}</h1>
          <p className={styles.desc}>{p.description}</p>
          <ol className={styles.stages} aria-label={`${p.done} من ${STAGES.length} مراحل مكتملة`}>
            {STAGES.map((s, i) => (
              <li key={s} data-state={i < p.done ? 'done' : i === p.done ? 'current' : 'todo'}>{s}</li>
            ))}
          </ol>
        </div>

        <div className={styles.coverage}>
          <div className={styles.covHead}>
            <span>القدرات التي عليها دليل</span>
            <b><span className="num">{proven}</span> من <span className="num">{p.caps.length}</span></b>
          </div>
          <ProofStrip
            legend
            label="تغطية قدرات المشكلة بدليل لدى المرشحين"
            segments={p.caps.map((c, i) => ({ id: c.name, label: c.name, state: coverage[i], weight: c.weight }))}
          />
          <p className={styles.covNote}>عرض كل قطعة يساوي وزن القدرة في المطابقة.</p>
        </div>
      </header>

      <Tabs
        items={tabs}
        value={active}
        label={`أقسام المشكلة: ${p.title}`}
        sticky
        trailing={!teamChosen ? <span className={styles.hint}>المشروع يُفتح بعد اختيار الفريق</span> : undefined}
      />

      <div className={styles.body}>{children}</div>
    </div>
  )
}
