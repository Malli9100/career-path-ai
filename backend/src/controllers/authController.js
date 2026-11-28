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
      isEmailVerified: false,
      emailVerificationToken: hashToken(rawVerifyToken),
      emailVerificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    await UserProgress.create({ userId: user._id });

    const verifyUrl = `${env.clientUrl}/verify-email?token=${rawVerifyToken}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #4f46e5; margin: 0; font-size: 26px;">CareerPath AI</h1>
          <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Personalized Career Preparation & Readiness Platform</p>
        </div>
        <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; margin-bottom: 24px;">
          <h2 style="color: #0f172a; margin-top: 0; font-size: 18px;">Hello, ${user.fullName}!</h2>
          <p style="color: #334155; font-size: 15px; line-height: 1.6;">
            Thank you for registering. To access your student dashboard, customized practice quizzes, and mock interviews, please confirm your email address.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verifyUrl}" style="background-color: #4f46e5; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 15px; display: inline-block;">
              Confirm Email Address
            </a>
          </div>
          <p style="color: #64748b; font-size: 13px; line-height: 1.5;">
            You can verify your email on your phone, tablet, or desktop browser. If the button above does not work, copy and paste this link into your browser:
          </p>
          <p style="word-break: break-all; color: #4f46e5; font-size: 13px;">
            <a href="${verifyUrl}" style="color: #4f46e5;">${verifyUrl}</a>
          </p>
        </div>
        <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
          This link will expire in 24 hours. If you did not create an account, you can ignore this email.
        </p>
      </div>
    `;

    const emailResult = await sendEmail({
      to: user.email,
      subject: 'Action Required: Confirm your CareerPath AI account',
      text: `Hello ${user.fullName}!\n\nPlease confirm your email address by visiting this link: ${verifyUrl}\n\nThis confirmation works on both mobile and desktop. Once confirmed, you can log in to your account.`,
      html: emailHtml,
    });

    return res.status(201).json({
      message: 'Registration successful! A confirmation email has been sent to your inbox. Please confirm your email before logging in.',
      requiresVerification: true,
      email: user.email,
      verificationTokenPreview: rawVerifyToken,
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

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: 'Your email address is not verified yet. Please check your inbox and click the confirmation link to activate your account.',
        requiresVerification: true,
        email: user.email,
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
