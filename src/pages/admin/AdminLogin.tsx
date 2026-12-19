import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react';
import { saveStorage } from '@/utils';
import { Field, Logo, Pill } from '@/components/ui';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@farmsetu.demo');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const login = () => {
    if (email === 'admin@farmsetu.demo' && password === 'admin123') {
      saveStorage('farmsetu_admin', true);
      navigate('/admin/dashboard');
    } else {
      setError('Use the demo credentials shown below.');
    }
  };

  return (
    <div className="min-h-screen bg-[#073b2b] px-5 py-6">
      <div className="mx-auto max-w-6xl">
        <Logo light />
        <div className="grid min-h-[calc(100vh-90px)] items-center gap-12 py-10 lg:grid-cols-[1fr_.8fr]">
          <div className="hidden text-white lg:block">
            <Pill tone="amber"><ShieldCheck size={12} /> Operations workspace</Pill>
            <h1 className="mt-5 max-w-lg text-5xl font-black leading-tight">Keep the market moving for every farmer.</h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-emerald-50/70">Review sample farmer activity, price records, alerts and IVR sessions from one clear workspace.</p>
          </div>

          <div className="rounded-[32px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
              <LockKeyhole size={22} />
            </div>
            <h2 className="mt-6 text-3xl font-black">Admin sign in</h2>
            <p className="mt-2 text-sm text-slate-500">Use the demo access to explore the admin portal.</p>
            <div className="mt-7 space-y-5">
              <Field label="Email">
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Password">
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </Field>
              {error && <p className="text-sm font-bold text-rose-600">{error}</p>}
              <button onClick={login} className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-black text-white hover:bg-emerald-700">
                Open admin portal <ArrowRight className="ml-1 inline" size={16} />
              </button>
              <div className="rounded-2xl bg-slate-50 p-4 text-xs leading-6 text-slate-500">
                <strong className="text-slate-700">Demo credentials</strong><br />
                admin@farmsetu.demo<br />
                admin123
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
