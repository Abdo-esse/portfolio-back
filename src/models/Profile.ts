import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IProfile extends Document {
  userId: Types.ObjectId;
  bio?: string;
  avatarUrl?: string;
  skills?: string[];
}

const profileSchema = new Schema<IProfile>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  bio: { type: String },
  avatarUrl: { type: String },
  skills: [{ type: String }],
});

export const Profile = mongoose.model<IProfile>('Profile', profileSchema);
