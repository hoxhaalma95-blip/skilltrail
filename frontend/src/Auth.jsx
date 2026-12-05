import { useState } from 'react';
import * as api from './api';

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const res = mode === 'login'
        ? await api.login({ email: form.email, password: form.password })
        : await api.register(form);
      api.setSession(res.token, res.user);
      onAuth(res.user);
    } catch (err) {
      setError(err.message);
    } finally { setBusy(false); }
  };

  return (
    <main className="auth">
      <h1>Skill<span>Trail</span></h1>
      <p>{mode === 'login' ? 'Hyr në llogarinë tënde.' : 'Krijo llogari dhe nis pemën tënde.'}</p>
      <form onSubmit={submit} className="auth-card">
        {mode === 'register' && (
          <input placeholder="Emri" value={form.name} onChange={set('name')} required />
        )}
        <input type="email" placeholder="Email" value={form.email} onChange={set('email')} required />
        <input type="password" placeholder="Fjalëkalimi (min. 8 karaktere)" value={form.password}
          onChange={set('password')} required minLength={8} />
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{mode === 'login' ? 'Hyr' : 'Regjistrohu'}</button>
        <button type="button" className="link"
          onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
          {mode === 'login' ? 'Nuk ke llogari? Regjistrohu' : 'Ke llogari? Hyr'}
        </button>
      </form>
    </main>
  );
}
