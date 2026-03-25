import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { sendVerificationEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const user = await User.findOne({ email });

    // Always return success to avoid email enumeration
    if (!user || user.emailVerified) {
      return NextResponse.json({ success: true, message: 'If this email exists and is unverified, a new link has been sent.' });
    }

    // Rate limit: allow resend only after 1 minute
    const oneMinuteAgo = new Date(Date.now() - 60 * 1000);
    if (user.verificationTokenExpiry && user.verificationTokenExpiry > new Date(Date.now() + 23 * 60 * 60 * 1000)) {
      // Token was just generated (< 1 min ago)
      return NextResponse.json(
        { error: 'Please wait at least 1 minute before requesting a new link.' },
        { status: 429 }
      );
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    user.verificationToken = verificationToken;
    user.verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    await sendVerificationEmail(user.name, email, verificationToken);

    return NextResponse.json({ success: true, message: 'Verification email sent! Please check your inbox.' });
  } catch (err) {
    console.error('Resend verification error:', err);
    return NextResponse.json({ error: 'Failed to resend verification email.' }, { status: 500 });
  }
}
