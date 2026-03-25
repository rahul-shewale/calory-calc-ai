import mongoose, { Schema, Document } from 'mongoose';

export interface IHistory extends Document {
  userId?: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  activityLevel: string;
  goal: string;
  calories: number;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  createdAt: Date;
}

const HistorySchema = new Schema<IHistory>({
  userId: { type: String, default: 'anonymous' },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  height: { type: Number, required: true },
  weight: { type: Number, required: true },
  activityLevel: { type: String, required: true },
  goal: { type: String, required: true },
  calories: { type: Number, required: true },
  bmi: { type: Number, required: true },
  bmiCategory: { type: String, required: true },
  bmr: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

if (mongoose.models.History) {
  delete (mongoose.models as Record<string, unknown>).History;
}
export default mongoose.model<IHistory>('History', HistorySchema);
