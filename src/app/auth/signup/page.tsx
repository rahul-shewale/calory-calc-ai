'use client';

import { useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim() || form.name.length < 2)
      newErrors.name = 'Name must be at least 2 characters';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email address';
    if (!form.password || form.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm)
      newErrors.confirm = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post('/api/auth/signup', {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setSubmittedEmail(form.email);
      setSubmitted(true);
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.error
        : 'Signup failed';
      toast.error(message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await axios.post('/api/auth/resend-verification', { email: submittedEmail });
      toast.success('Verification email resent! Check your inbox.');
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.error
        : 'Failed to resend';
      toast.error(message || 'Failed to resend email');
    } finally {
      setResending(false);
    }
  };

  // ── Success state: "Check your inbox" ──────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center animate-fade-in">

            {/* Animated envelope */}
            <div className="relative mx-auto w-24 h-24 mb-6">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your inbox!</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-1">
              We sent a verification link to
            </p>
            <p className="font-semibold text-blue-600 text-base mb-5 break-all">
              {submittedEmail}
            </p>

            {/* Steps */}
            <div className="bg-blue-50 rounded-2xl p-4 text-left space-y-3 mb-6">
              {[
                { step: '1', text: 'Open the email from CalTracker' },
                { step: '2', text: 'Click the "Verify Email Address" button' },
                { step: '3', text: 'You\'ll be redirected to login' },
              ].map(({ step, text }) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {step}
                  </span>
                  <span className="text-sm text-blue-800">{text}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-400 mb-4">
              Link expires in <strong className="text-gray-600">24 hours</strong>. Check spam/junk if you don't see it.
            </p>

            {/* Resend button */}
            <Button
              variant="ghost"
              size="sm"
              loading={resending}
              onClick={handleResend}
              className="w-full border border-gray-200 mb-3"
            >
              Resend verification email
            </Button>

            <Link
              href="/auth/login"
              className="block text-sm text-center text-blue-600 font-semibold hover:underline"
            >
              Back to Login
            </Link>
          </div>

          <p className="text-center text-white/70 text-xs mt-6">
            Didn&apos;t sign up? You can safely ignore this email.
          </p>
        </div>
      </div>
    );
  }

  // ── Default state: signup form ──────────────────────────────────
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8">

          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-500 text-sm mt-1">
              Start tracking your health journey for free
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              error={errors.name}
              autoComplete="name"
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
              autoComplete="new-password"
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={(e) => handleChange('confirm', e.target.value)}
              error={errors.confirm}
              autoComplete="new-password"
            />

            {/* Email verification notice */}
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <svg className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              <p className="text-xs text-amber-700 leading-relaxed">
                A <strong>verification email</strong> will be sent to your address. You must verify before logging in.
              </p>
            </div>

            <Button type="submit" loading={loading} size="lg" className="w-full mt-2">
              Create Free Account
            </Button>
          </form>

          {/* Benefits */}
          <div className="mt-5 p-4 bg-blue-50 rounded-xl">
            <p className="text-xs font-semibold text-blue-700 mb-2">What you get:</p>
            <ul className="space-y-1">
              {[
                'Personalized calorie & macro calculations',
                'History tracking & trend charts',
                'Food nutrition database access',
                'PDF health report exports',
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-xs text-blue-600">
                  <span className="text-green-500">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-blue-600 font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>

        <p className="text-center text-white/70 text-xs mt-6">
          By creating an account, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
