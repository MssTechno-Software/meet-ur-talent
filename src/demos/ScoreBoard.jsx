import { motion } from 'motion/react';
import { Avatar, SampleNote } from '../components/ui';
import { Stages, useAuto } from '../components/lux';

const criteria = ['Overall match', 'Skills', 'Experience', 'Qualifications', 'Role compatibility'];
const people = [
  ['Alex Morgan', 96, 97, 95, 92, 96],
  ['Jordan Lee', 89, 88, 82, 90, 94],
  ['Mina Park', 86, 92, 78, 96, 84],
  ['Elena Rossi', 85, 80, 97, 81, 88],
  ['Ravi Menon', 74, 83, 69, 88, 66],
];

/** The same five people, reordered by whichever hiring criterion is in view. */
export default function ScoreBoard() {
  const auto = useAuto(criteria.length);
  const k = auto.phase + 1;
  const rows = [...people].sort((a, b) => b[k] - a[k]);
  return (
    <div className="sr" ref={auto.ref}>
      <Stages auto={auto} names={criteria} label="ranking demonstration" />
      <ol>
        {rows.map((p, i) => (
          <motion.li key={p[0]} layout="position" className={i === 0 ? 'is-top' : ''} transition={{ type: 'spring', stiffness: 120, damping: 22 }}>
            <span className="sr-fill" style={{ transform: `scaleX(${p[k] / 100})` }} />
            <span className="sr-rank">{i + 1}</span>
            <Avatar name={p[0]} size={46} />
            <p><b>{p[0]}</b><span>Senior Software Engineer</span></p>
            <strong>{p[k]}%</strong>
          </motion.li>
        ))}
      </ol>
      <SampleNote>Illustrative scores for sample candidates. Choose a criterion to see the order change.</SampleNote>
    </div>
  );
}
