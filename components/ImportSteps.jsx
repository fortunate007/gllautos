import { STEPS } from '@/lib/import-data';

export default function ImportSteps() {
  return (
    <div className="jp-steps">
      {STEPS.map(([t, d], i) => <div className="jp-step" key={t}><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
    </div>
  );
}
