import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { CLASSES } from '../data/classCatalog';
import { getClassDetail } from '../data/classDetails';
import { SKILL_COEFFICIENTS, type SkillCoefficient } from '../data/skillCoefficients';
import { useI18n } from '../i18n/useI18n';

const MAX_LEVEL = 50;

/** Mirrors SkillCoefficients.scaled / linear / value in the plugin. */
function coefficientAt(c: SkillCoefficient, level: number): number {
  if (c.kind === 'scaled') return c.base * (1 + level * c.step);
  if (c.kind === 'linear') return c.base + level * c.step;
  return c.base;
}

function formulaOf(c: SkillCoefficient): string {
  if (c.kind === 'scaled') return `${c.base} × (1 + Lv × ${c.step})`;
  if (c.kind === 'linear') return `${c.base} + Lv × ${c.step}`;
  return String(c.base);
}

function format(value: number): string {
  return String(Number(value.toFixed(4)));
}

export function SimulatorPage() {
  const { locale, t } = useI18n();
  const s = t.simulator;
  const loc = locale === 'ko' ? 'ko' : 'en';
  const classes = CLASSES.filter((cls) => SKILL_COEFFICIENTS[cls.id]);

  const [params, setParams] = useSearchParams();
  const classId = classes.find((cls) => cls.id === params.get('class'))?.id ?? classes[0].id;
  const readLevel = (key: string, fallback: number) => {
    const raw = params.get(key);
    return raw && /^\d+$/.test(raw) ? Math.min(MAX_LEVEL, Number(raw)) : fallback;
  };
  const level = readLevel('level', MAX_LEVEL);
  const from = readLevel('from', 1);
  const rawAttack = params.get('attack') ?? '10';
  const attack = Number.isFinite(+rawAttack) && +rawAttack >= 0 ? +rawAttack : 10;
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true });
  }

  const skills = getClassDetail(classId)?.skillSections.flatMap((section) => section.skills) ?? [];
  const skillName = (prefix: string) =>
    skills.find((skill) => skill.id.toLowerCase() === prefix.toLowerCase())?.[loc].name ?? prefix;
  const rows = SKILL_COEFFICIENTS[classId] ?? [];

  return (
    <>
      <PageHeader title={s.pageTitle} description={s.pageDescription} />

      <section className="doc-section">
        <p>{s.intro}</p>
        <p className="meta">{s.disclaimer}</p>
        <p>
          {s.example}{' '}
          <Link to="?class=swordman&from=10&level=20&attack=10">{s.exampleLink} →</Link>
        </p>
      </section>

      <section className="doc-section">
        <div className="sim-controls">
          <label>
            {s.classLabel}
            <select className="input" value={classId} onChange={(e) => update('class', e.target.value)}>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls[loc].name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {s.compareLabel}: {from}
            <input
              type="range"
              min={0}
              max={MAX_LEVEL}
              value={from}
              onChange={(e) => update('from', e.target.value)}
            />
          </label>
          <label>
            {s.levelLabel}: {level}
            <input
              type="range"
              min={0}
              max={MAX_LEVEL}
              value={level}
              onChange={(e) => update('level', e.target.value)}
            />
          </label>
          <label>
            {s.attackLabel}
            <input
              className="input"
              type="number"
              min={0}
              step={0.5}
              value={rawAttack === '' ? '' : attack}
              onChange={(e) => update('attack', e.target.value)}
            />
          </label>
        </div>
        <p>
          <Link to={`/classes/${classId}/`}>{s.classPageLink}</Link>
        </p>

        <div className="sim-results" tabIndex={0} role="region" aria-label={s.pageTitle}>
          <table className="command-table">
            <thead>
              <tr>
                <th>{s.skillCol}</th>
                <th>{s.keyCol}</th>
                <th>{s.formulaCol}</th>
                <th>{s.valueCol.replace('{level}', String(from))}</th>
                <th>{s.valueCol.replace('{level}', String(level))}</th>
                <th>{s.changeCol}</th>
                <th>{s.estimateCol} (Lv.{from} → {level})</th>
                <th>{s.noteCol}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c, i) => {
                const prefix = c.key.split('.')[0];
                const firstOfSkill = i === 0 || rows[i - 1].key.split('.')[0] !== prefix;
                const baseline = coefficientAt(c, from);
                const value = coefficientAt(c, level);
                // Scaled damage coefficients are ports of atk1 (D × coefficient); other kinds use other formulas.
                const showEstimate = c.kind === 'scaled' && c.note === '피해';
                return (
                  <tr key={c.key}>
                    <td>{firstOfSkill ? skillName(prefix) : ''}</td>
                    <td>
                      <code>{c.key}</code>
                    </td>
                    <td>{formulaOf(c)}</td>
                    <td>{format(baseline)}</td>
                    <td>{format(value)}</td>
                    <td>{value > baseline ? '+' : ''}{format(value - baseline)}</td>
                    <td>{showEstimate ? `${format(baseline * attack)} → ${format(value * attack)}` : '—'}</td>
                    <td>{s.noteLabels[c.note] ?? c.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
