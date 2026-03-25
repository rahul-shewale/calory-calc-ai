import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  emailVerified: boolean;
  verificationToken: string | null;
  verificationTokenExpiry: Date | null;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  emailVerified: { type: Boolean, default: false },
  verificationToken: { type: String, default: null },
  verificationTokenExpiry: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
});

// Always delete cached model so schema field changes take effect after hot reload
if (mongoose.models.User) {
  delete (mongoose.models as Record<string, unknown>).User;
}
export default mongoose.model<IUser>('User', UserSchema);
