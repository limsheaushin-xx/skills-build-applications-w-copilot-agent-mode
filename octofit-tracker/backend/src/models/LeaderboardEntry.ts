import mongoose, { Schema, type Document } from 'mongoose';

export interface ILeaderboardEntry extends Document {
  userId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;
  score: number;
  period: 'weekly' | 'monthly' | 'all-time';
  rank?: number;
  createdAt: Date;
  updatedAt: Date;
}

const leaderboardEntrySchema = new Schema<ILeaderboardEntry>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teamId: {
      type: Schema.Types.ObjectId,
      ref: 'Team',
    },
    score: {
      type: Number,
      default: 0,
      min: 0,
    },
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'all-time'],
      default: 'weekly',
    },
    rank: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const LeaderboardEntry = mongoose.model<ILeaderboardEntry>('LeaderboardEntry', leaderboardEntrySchema);

export default LeaderboardEntry;
