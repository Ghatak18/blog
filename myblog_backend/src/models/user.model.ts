import mongoose,{Schema} from "mongoose";
import bcrypt from 'bcryptjs'
import type {IUserDocument, IUserModel, UserRole} from '../types'

const userSchema = new Schema<IUserDocument, IUserModel>(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, 'Username must be at least 3 characters'],
      maxlength: [30, 'Username cannot exceed 30 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Never returned by default in queries
    },
    displayName: {
      type: String,
      required: [true, 'Display name is required'],
      trim: true,
      maxlength: [50, 'Display name cannot exceed 50 characters'],
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
    },
    avatar: {
      type: String, // Cloudinary URL
    },
    role: {
      type: String,
      enum: {
        values: ['admin', 'author'] as UserRole[],
        message: 'Role must be admin or author',
      },
      default: 'admin',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret:any) {
        delete ret.password; // Never leak password in JSON
        delete ret.__v;
        return ret;
      },
    },
  }
);

userSchema.pre<IUserDocument>('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  // No next() needed! Mongoose sees the resolved Promise.
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

const User = mongoose.model<IUserDocument, IUserModel>('User', userSchema);
export default User; 