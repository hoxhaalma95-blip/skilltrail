import { useEffect, useState } from 'react';
import * as api from './api';

const WEEKS = 26;
const key = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const level = (n) => (n >= 4 ? 4 : n >= 3 ? 3 : n >= 2 ? 2 : n >= 1 ? 1 : 0);

export default function Streak({ tick }) {
  const [data, setData] = useState(null);

  const load = () => api.getActivity().then(setData).catch(() => {});
  useEffect(() => { load(); }, [tick]);

  const doCheckIn = async () => setData(await api.checkIn());

  if (!data) return null;

  const counts = Object.fromEntries(data.days.map((d) => [d.date, d.count]));
  const total = WEEKS * 7 - 1;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - total);
  const blanks = (start.getDay() + 6) % 7; // week starts on Monday

  const cells = [];
  for (let i = 0; i < blanks; i++) cells.push(<i key={`b${i}`} className="cell blank" />);
  for (let i = 0; i <= total; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const k = key(d);
    const n = counts[k] || 0;
    cells.push(<i key={k} className={`cell l${level(n)}`} title={`${k}: ${n} aktivitet${n === 1 ? '' : 'e'}`} />);
  }

  return (
    <section className="streak">
      <div className="streak-top">
        <div>
          <strong>🔥 {data.current} {data.current === 1 ? 'ditë' : 'ditë'} radhazi</strong>
          <small>Rekordi: {data.longest} ditë</small>
        </div>
        <button onClick={doCheckIn}>{data.today ? '✓ Mësova sot' : 'Mësova sot'}</button>
      </div>
      <div className="heat">{cells}</div>
    </section>
  );
}
