import mongoose from 'mongoose';

const EDUCATION_LEVELS = [
  'B.Tech 1st Year',
  'B.Tech 2nd Year',
  'B.Tech 3rd Year',
  'B.Tech 4th Year',
  'Graduate',
  'Other',
];

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    educationLevel: {
      type: String,
      enum: EDUCATION_LEVELS,
      required: true,
      default: 'B.Tech 3rd Year',
    },
    collegeName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    graduationYear: {
      type: Number,
      required: true,
      min: 1990,
      max: 2040,
    },
    selectedCareerGoal: {
      targetType: {
        type: String,
        enum: ['role', 'exam', null],
        default: null,
      },
      targetId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },
      targetSlug: {
        type: String,
        default: null,
      },
      targetName: {
        type: String,
        default: null,
      },
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerificationToken: {
      type: String,
      select: false,
    },
    emailVerificationExpires: {
      type: Date,
      select: false,
    },
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpires: {
      type: Date,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastActiveAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'Users',
  }
);

userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id,
    fullName: this.fullName,
    email: this.email,
    role: this.role,
    educationLevel: this.educationLevel,
    collegeName: this.collegeName,
    graduationYear: this.graduationYear,
    selectedCareerGoal: this.selectedCareerGoal,
    isEmailVerified: this.isEmailVerified,
    isActive: this.isActive,
    createdAt: this.createdAt,
    lastActiveAt: this.lastActiveAt,
  };
};

export const EDUCATION_LEVEL_OPTIONS = EDUCATION_LEVELS;
export const User = mongoose.model('User', userSchema);
