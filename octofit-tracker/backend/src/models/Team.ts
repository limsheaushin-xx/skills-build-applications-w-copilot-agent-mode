import mongoose, { Schema, type Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  coachId?: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
  points: number;
  createdAt: Date;
  updatedAt: Date;
}

const teamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    coachId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    members: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    points: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Team = mongoose.model<ITeam>('Team', teamSchema);

export default Team;
