import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/toastContext';
import { useAuth } from '../features/auth/useAuth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (name.trim().length < 2) throw new Error('Name must be at least 2 characters.');
      if (!email.trim()) throw new Error('Email is required.');
      if (password.length < 6) throw new Error('Password must be at least 6 characters.');
      register({ name: name.trim(), email: email.trim(), password });
      toast('Account created. Welcome!', { type: 'success' });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err?.message ?? 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Create account</h1>
      <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
        Demo auth stored locally in your browser.
      </p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Name
          </label>
          <Input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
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
          <div className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Minimum 6 characters.
          </div>
        </div>

        {error ? <div className="text-sm font-semibold text-red-600 dark:text-red-300">{error}</div> : null}

        <Button className="w-full" disabled={submitting} type="submit">
          {submitting ? 'Creating…' : 'Create account'}
        </Button>
      </form>

      <div className="mt-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
        Already have an account?{' '}
        <Link className="text-indigo-600 dark:text-indigo-300 hover:underline" to="/login">
          Sign in
        </Link>
        .
      </div>
    </div>
  );
}

