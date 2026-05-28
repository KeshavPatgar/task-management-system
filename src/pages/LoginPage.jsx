import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/toastContext';
import { useAuth } from '../features/auth/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (!email.trim() || !password) throw new Error('Email and password are required.');
      login({ email: email.trim(), password });
      toast('Welcome back!', { type: 'success' });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err?.message ?? 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Sign in</h1>
      <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
        Use your local demo account to access the dashboard.
      </p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Email
          </label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </div>
        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Password
          </label>
          <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </div>

        {error ? <div className="text-sm font-semibold text-red-600 dark:text-red-300">{error}</div> : null}

        <Button className="w-full" disabled={submitting} type="submit">
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="mt-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
        No account?{' '}
        <Link className="text-indigo-600 dark:text-indigo-300 hover:underline" to="/register">
          Create one
        </Link>
        .
      </div>
    </div>
  );
}

