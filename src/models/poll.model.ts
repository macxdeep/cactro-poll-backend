import mongoose, {Document, Schema, Types} from 'mongoose';
import {MINIMUN_POLL_OPTIONS} from '../constants/poll';

export interface IPollOption {
  label: string;
  value: string;
  vote: string;
}

export interface IPoll extends Document {
  question: string;
  options: IPollOption[];
}

export type PollDocument = Document<unknown, {}, IPoll> &
  IPoll &
  Required<{
    _id: unknown;
  }>;

const PollSchema: Schema = new Schema(
  {
    question: {type: String, required: true, trim: true},
    options: {
      type: Array<IPollOption>,
      required: true,
      validate: (v: IPollOption[]) => v.length >= MINIMUN_POLL_OPTIONS
    },
    createdAt: {type: Date, default: Date.now}
  },
  {timestamps: true}
);

export default mongoose.model<IPoll>('Poll', PollSchema);
