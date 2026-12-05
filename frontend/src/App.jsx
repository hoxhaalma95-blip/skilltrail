import { useEffect, useMemo, useState } from 'react';
import * as api from './api';
import Streak from './Streak';

function Ring({ value }) {
  const r = 22, c = 2 * Math.PI * r;
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" className="ring">
      <circle cx="28" cy="28" r={r} className="ring-bg" />
      <circle cx="28" cy="28" r={r} className="ring-fg"
        strokeDasharray={c} strokeDashoffset={c - (c * value) / 100} />
      <text x="28" y="32" textAnchor="middle">{value}%</text>
    </svg>
  );
}

export default function App({ user, onLogout }) {
  const [skills, setSkills] = useState([]);
  const [next, setNext] = useState(null);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0); // refreshes the streak after changes
  const [form, setForm] = useState({ name: '', category: 'Front-end', parent_id: '' });

  const byId = useMemo(() => Object.fromEntries(skills.map((s) => [s.id, s])), [skills]);
  const groups = useMemo(() => {
    const g = {};
    skills.forEach((s) => (g[s.category] ||= []).push(s));
    return g;
  }, [skills]);
  const total = skills.length
    ? Math.round(skills.reduce((a, s) => a + s.progress, 0) / skills.length) : 0;

  const load = async () => {
    try {
      const [s, n] = await Promise.all([api.getSkills(), api.getNext()]);
      setSkills(s); setNext(n); setError('');
    } catch (e) { setError('Cannot reach the API. Is `php artisan serve` running?'); }
  };
  useEffect(() => { load(); }, []);

  const isLocked = (s) => s.parent_id && (byId[s.parent_id]?.progress ?? 100) < 100;

  const setProgress = async (s, progress) => {
    setSkills((list) => list.map((x) => (x.id === s.id ? { ...x, progress } : x))); // optimistic
    await api.updateSkill(s.id, { progress });
    setNext(await api.getNext());
    setTick((t) => t + 1);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    await api.addSkill({ ...form, parent_id: form.parent_id || null });
    setForm({ ...form, name: '' });
    load();
  };

  const remove = async (s) => { await api.deleteSkill(s.id); load(); };

  return (
    <main>
      <header>
        <div>
          <h1>Skill<span>Trail</span></h1>
          <p>Pema e mësimit të {user?.name}.</p>
        </div>
        <div className="head-right">
          <Ring value={total} />
          <button className="logout" onClick={onLogout}>Dil</button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      {next && (
        <section className="next">
          <small>NEXT UP</small>
          <h2>{next.name}</h2>
          <p>
            {next.progress > 0 ? `You're ${next.progress}% in. Keep the momentum.` : 'Unlocked and ready to start.'}
          </p>
        </section>
      )}

      <Streak tick={tick} />

      <div className="board">
        {Object.entries(groups).map(([cat, list]) => (
          <section key={cat} className="col">
            <h3>{cat}</h3>
            {list.map((s) => {
              const locked = isLocked(s);
              return (
                <article key={s.id} className={`card ${locked ? 'locked' : ''} ${s.progress === 100 ? 'done' : ''}`}>
                  <Ring value={s.progress} />
                  <div className="info">
                    <strong>{s.name}</strong>
                    {s.parent_id && <small>needs {byId[s.parent_id]?.name}</small>}
                    <input type="range" min="0" max="100" step="10" value={s.progress}
                      disabled={locked}
                      onChange={(e) => setProgress(s, +e.target.value)} />
                  </div>
                  <button onClick={() => remove(s)} aria-label={`Delete ${s.name}`}>×</button>
                </article>
              );
            })}
          </section>
        ))}
      </div>

      <form onSubmit={submit} className="add">
        <input placeholder="New skill…" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Category" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <select value={form.parent_id} onChange={(e) => setForm({ ...form, parent_id: e.target.value })}>
          <option value="">No prerequisite</option>
          {skills.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <button>Add skill</button>
      </form>
    </main>
  );
}
