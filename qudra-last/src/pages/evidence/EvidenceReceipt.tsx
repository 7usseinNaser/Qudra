/**
 * EvidenceReceipt: «إيصال الدليل» (UIUX 2026-11-14، المسار الذهبي).
 *
 * قلب المنتج: كل جملة دليل في الموقع تفتح هذا الإيصال. يجيب عن سؤال واحد: «لماذا أثق بهذا؟»
 * - الادعاء في جملة، وأرقام من الدليل نفسه.
 * - كيف تحققنا خطوة بخطوة (ما نجح وما لم ينجح، بصراحة).
 * - المصدر، ومن تحقق، ومتى، وأين يُحتسب.
 * الشكل ورقة إيصال بحافة مثقّبة وختم: هذا مستند، لا بطاقة تسويقية.
 */
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, CircleDashed, ExternalLink } from 'lucide-react';
import { hueFor, type Receipt, type ReceiptMethod } from '../../components/domain/problemDemo';
import styles from './EvidenceReceipt.module.css';

const METHOD: Record<ReceiptMethod, string> = {
  challenge: 'تحدٍّ عملي مُقيَّم',
  repo: 'مستودع منشور',
  project: 'مشروع منجز',
  oral: 'تقييم شفهي',
};

const fullDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });

export function EvidenceReceipt({ receipt: r }: { receipt: Receipt }) {
  const navigate = useNavigate();
  const partial = r.checks.some((c) => !c.ok);
  const passed = r.checks.filter((c) => c.ok).length;

  return (
    <div className={styles.page} dir="rtl">
      <button type="button" className={styles.back} onClick={() => navigate(-1)}>
        <ArrowRight size={15} aria-hidden="true" /> رجوع
      </button>

      <article className={styles.paper} aria-labelledby="receipt-title">
        <span className={styles.stamp} data-partial={partial ? '' : undefined} aria-hidden="true">
          {partial ? 'مثبت جزئياً' : 'مثبت'}
        </span>

        <header className={styles.head}>
          <span className={styles.kicker}>
            إيصال دليل <span className={styles.no} dir="ltr">#{r.id.replace('ev-', '').toUpperCase()}</span>
          </span>
          <h1 id="receipt-title" className={styles.claim}>«{r.claim}»</h1>
          <div className={styles.who}>
            <span className={styles.av} style={{ '--hue': hueFor(r.person) } as React.CSSProperties} aria-hidden="true">
              {r.person.charAt(0)}
            </span>
            <span className={styles.whoText}>
              <b>{r.person}</b>
              <small dir="ltr">{r.personTitle}</small>
            </span>
            <span className={styles.meta}>
              <span className={styles.cap} dir="ltr">{r.capability}</span>
              <span>{METHOD[r.method]}</span>
            </span>
          </div>
        </header>

        <dl className={styles.facts}>
          {r.facts.map((f) => (
            <div key={f.label}>
              <dd className="num">{f.value}</dd>
              <dt>{f.label}</dt>
            </div>
          ))}
        </dl>

        <section className={styles.section} aria-labelledby="checks-title">
          <h2 id="checks-title" className={styles.h2}>
            كيف تحققنا <span className={styles.count}><span className="num">{passed}</span> من <span className="num">{r.checks.length}</span></span>
          </h2>
          <ol className={styles.checks}>
            {r.checks.map((c) => (
              <li key={c.label} data-ok={c.ok ? '' : undefined}>
                <span className={styles.mark} aria-hidden="true">
                  {c.ok ? <Check size={14} strokeWidth={3} /> : <CircleDashed size={14} />}
                </span>
                <span>
                  <b>{c.label}</b>
                  <small>{c.detail}</small>
                </span>
                <span className="sronly">{c.ok ? 'تحقق' : 'لم يتحقق بالكامل'}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-label="المصدر">
          <dl className={styles.source}>
            <div>
              <dt>المصدر</dt>
              <dd>
                <a href={r.artifact.href} target="_blank" rel="noreferrer" className={styles.link} dir="ltr">
                  {r.artifact.label} <ExternalLink size={13} aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div><dt>تحقق منه</dt><dd>{r.verifiedBy}</dd></div>
            <div><dt>بتاريخ</dt><dd>{fullDate(r.verifiedAt)}</dd></div>
          </dl>
        </section>

        <footer className={styles.foot}>
          <span className={styles.footLabel}>يُحتسب في</span>
          <ul className={styles.counts}>
            {r.countsFor.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <span className={styles.weight}>
            وزن <bdi dir="ltr">{r.capability}</bdi> في المنصة الجامعية: <b className="num">{r.weight}%</b>
          </span>
        </footer>
      </article>

      <p className={styles.note}>لا نقبل ادّعاءً بلا مصدر. كل دليل هنا يمكن فتحه والتحقق منه بنفسك.</p>
    </div>
  );
}
