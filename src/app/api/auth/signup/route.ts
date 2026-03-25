import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { sendVerificationEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields required' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      // If user exists but hasn't verified, allow resending
      if (!exists.emailVerified) {
        return NextResponse.json(
          { error: 'Account exists but email not verified. Use resend verification.' },
          { status: 400 }
        );
      }
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 12);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await User.create({
      name,
      email,
      password: hashed,
      emailVerified: false,
      verificationToken,
      verificationTokenExpiry,
    });

    await sendVerificationEmail(name, email, verificationToken);

    return NextResponse.json({
      success: true,
      message: 'Account created. Please check your email to verify your account.',
    });
  } catch (err) {
    console.error('Signup error:', err);
    return NextResponse.json({ error: 'Signup failed. Please try again.' }, { status: 500 });
  }
}
