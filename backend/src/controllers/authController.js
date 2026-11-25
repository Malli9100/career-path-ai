import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { User, EDUCATION_LEVEL_OPTIONS } from '../models/User.js';
import { UserProgress } from '../models/UserProgress.js';
import { signToken } from '../utils/jwt.js';
import { sendEmail } from '../utils/email.js';
import { env } from '../config/env.js';

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
    email: z.string().trim().email('Valid email address is required').toLowerCase(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'Password must include at least one letter')
      .regex(/[0-9]/, 'Password must include at least one number'),
    confirmPassword: z.string(),
    educationLevel: z.enum(EDUCATION_LEVEL_OPTIONS, {
      errorMap: () => ({ message: 'Select a valid education level' }),
    }),
    collegeName: z.string().trim().min(2, 'College name is required').max(150),
    graduationYear: z.coerce.number().int().min(1990).max(2040),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(10, 'Reset token is required'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'Password must include at least one letter')
      .regex(/[0-9]/, 'Password must include at least one number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  educationLevel: z.enum(EDUCATION_LEVEL_OPTIONS).optional(),
  collegeName: z.string().trim().min(2).max(150).optional(),
  graduationYear: z.coerce.number().int().min(1990).max(2040).optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'New password must include a letter')
      .regex(/[0-9]/, 'New password must include a number'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export async function register(req, res, next) {
  try {
    const { fullName, email, password, educationLevel, collegeName, graduationYear } =
      req.validatedBody;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const rawVerifyToken = crypto.randomBytes(32).toString('hex');

    const user = await User.create({
      fullName,
      email,
      passwordHash,
      role: 'student',
      educationLevel,
      collegeName,
      graduationYear,
      isEmailVerified: !env.requireEmailVerification,
      emailVerificationToken: hashToken(rawVerifyToken),
      emailVerificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    await UserProgress.create({ userId: user._id });

    const verifyUrl = `${env.clientUrl}/verify-email?token=${rawVerifyToken}`;
    const emailResult = await sendEmail({
      to: user.email,
      subject: 'Verify your CareerPath AI account',
      text: `Welcome to CareerPath AI, ${user.fullName}! Verify your email here: ${verifyUrl}`,
      html: `<p>Welcome to <strong>CareerPath AI</strong>, ${user.fullName}!</p><p><a href="${verifyUrl}">Click here to verify your email</a></p>`,
    });

    const token = signToken(user);

    return res.status(201).json({
      message: env.requireEmailVerification
        ? 'Registration successful. Please verify your email address.'
        : 'Registration successful! Welcome to CareerPath AI.',
      token,
      user: user.toSafeJSON(),
      ...(emailResult.previewLogged && env.nodeEnv !== 'production'
        ? { verificationTokenPreview: rawVerifyToken }
        : {}),
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.validatedBody;
    const user = await User.findOne({ email }).select('+passwordHash');

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'This account has been deactivated. Contact admin.' });
    }

    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (env.requireEmailVerification && !user.isEmailVerified) {
      return res.status(403).json({
        message: 'Please verify your email address before logging in.',
        requiresVerification: true,
      });
    }

    user.lastActiveAt = new Date();
    await user.save();

    const token = signToken(user);
    return res.json({
      message: 'Login successful.',
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}

export async function verifyEmail(req, res, next) {
  try {
    const token = req.query.token || req.body?.token;
    if (!token) {
      return res.status(400).json({ message: 'Verification token is required.' });
    }

    const hashed = hashToken(String(token));
    const user = await User.findOne({
      emailVerificationToken: hashed,
      emailVerificationExpires: { $gt: new Date() },
    }).select('+emailVerificationToken +emailVerificationExpires');

    if (!user) {
      return res.status(400).json({ message: 'Verification token is invalid or expired.' });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    return res.json({ message: 'Email verified successfully. You can now log in.' });
  } catch (err) {
    next(err);
  }
}

export async function resendVerification(req, res, next) {
  try {
    const { email } = req.validatedBody;
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: 'If an account exists, a verification email has been sent.' });
    }
    if (user.isEmailVerified) {
      return res.json({ message: 'Your email is already verified.' });
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    user.emailVerificationToken = hashToken(rawToken);
    user.emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    const verifyUrl = `${env.clientUrl}/verify-email?token=${rawToken}`;
    const emailResult = await sendEmail({
      to: user.email,
      subject: 'Verify your CareerPath AI account',
      text: `Verify your email: ${verifyUrl}`,
      html: `<p><a href="${verifyUrl}">Verify your CareerPath AI email</a></p>`,
    });

    return res.json({
      message: 'Verification instructions sent.',
      ...(emailResult.previewLogged && env.nodeEnv !== 'production'
        ? { verificationTokenPreview: rawToken }
        : {}),
    });
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.validatedBody;
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    }

    const rawResetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = hashToken(rawResetToken);
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    const resetUrl = `${env.clientUrl}/reset-password?token=${rawResetToken}`;
    const emailResult = await sendEmail({
      to: user.email,
      subject: 'CareerPath AI Password Reset',
      text: `Reset your password (valid for 1 hour): ${resetUrl}`,
      html: `<p>Reset your CareerPath AI password (valid for 1 hour):</p><p><a href="${resetUrl}">Reset Password</a></p>`,
    });

    return res.json({
      message: 'If an account with that email exists, a password reset link has been sent.',
      ...(emailResult.previewLogged && env.nodeEnv !== 'production'
        ? { resetTokenPreview: rawResetToken }
        : {}),
    });
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(req, res, next) {
  try {
    const { token, password } = req.validatedBody;
    const hashed = hashToken(token);

    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires +passwordHash');

    if (!user) {
      return res.status(400).json({ message: 'Reset token is invalid or has expired.' });
    }

    user.passwordHash = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.json({ message: 'Password reset successful. Please log in with your new password.' });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  return res.json({ user: req.user.toSafeJSON() });
}

export async function updateProfile(req, res, next) {
  try {
    const updates = req.validatedBody;
    Object.assign(req.user, updates);
    await req.user.save();
    return res.json({
      message: 'Profile updated successfully.',
      user: req.user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.validatedBody;
    const user = await User.findById(req.user._id).select('+passwordHash');

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return res.status(400).json({ message: 'Current password is incorrect.' });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    return res.json({ message: 'Password changed successfully.' });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req, res) {
  return res.json({ message: 'Logged out successfully.' });
}
