'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

type Status = 'loading' | 'success' | 'error';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token found in the link.');
      return;
    }

    axios
      .get(`/api/auth/verify-email?token=${token}`)
      .then((res) => {
        setStatus('success');
        setMessage(res.data.message || 'Email verified successfully!');
        // Auto-redirect to login after 3 seconds
        setTimeout(() => router.push('/auth/login'), 3000);
      })
      .catch((err) => {
        setStatus('error');
        setMessage(
          axios.isAxiosError(err)
            ? err.response?.data?.error || 'Verification failed.'
            : 'Verification failed.'
        );
      });
  }, [token, router]);

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">

          {/* Logo */}
          <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-2xl">C</span>
          </div>

          {/* Loading */}
          {status === 'loading' && (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin mx-auto" />
              <h2 className="text-xl font-bold text-gray-900">Verifying your email…</h2>
              <p className="text-gray-500 text-sm">Please wait a moment.</p>
            </div>
          )}

          {/* Success */}
          {status === 'success' && (
            <div className="space-y-4 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Email Verified!</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                {message} <br /> Redirecting you to login in 3 seconds…
              </p>
              <div className="pt-2">
                <Link
                  href="/auth/login"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl transition-colors duration-200"
                >
                  Go to Login Now
                </Link>
              </div>
            </div>
          )}

          {/* Error */}
          {status === 'error' && (
            <div className="space-y-4 animate-fade-in">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Verification Failed</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{message}</p>

              <div className="pt-2 space-y-3">
                <Link
                  href="/auth/signup"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl text-center transition-colors duration-200"
                >
                  Back to Signup
                </Link>
                <p className="text-xs text-gray-400">
                  Already have an account?{' '}
                  <Link href="/auth/login" className="text-blue-600 hover:underline font-semibold">
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          )}

        </div>

        <p className="text-center text-white/70 text-xs mt-6">
          Secure email verification powered by CalTracker
        </p>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-white/30 border-t-white animate-spin" />
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  );
}
