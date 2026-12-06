
import mongoose, { Schema, Model } from "mongoose";

export interface NoticeDocument {
  title: string;
  author: string;
  content: string;
  createdAt: Date;
  views: number;
}

const noticeSchema = new Schema<NoticeDocument>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  views: {
    type: Number,
    default: 0,
  },
});

const Notice: Model<NoticeDocument> =
  mongoose.models.Notice ||
  mongoose.model<NoticeDocument>("Notice", noticeSchema);

export default Notice;
