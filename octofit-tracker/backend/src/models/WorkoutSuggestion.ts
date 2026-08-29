import mongoose, { Schema, type Document } from 'mongoose';

export interface IWorkoutSuggestion extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  category: 'cardio' | 'strength' | 'mobility' | 'recovery';
  difficulty: 'easy' | 'moderate' | 'hard';
  createdAt: Date;
  updatedAt: Date;
}

const workoutSuggestionSchema = new Schema<IWorkoutSuggestion>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['cardio', 'strength', 'mobility', 'recovery'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'moderate', 'hard'],
      default: 'moderate',
    },
  },
  { timestamps: true },
);

const WorkoutSuggestion = mongoose.model<IWorkoutSuggestion>('WorkoutSuggestion', workoutSuggestionSchema);

export default WorkoutSuggestion;
