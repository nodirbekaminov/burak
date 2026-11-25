import mongoose, { Schema } from 'mongoose';
import { ViewGroup } from '../libs/enums/view.enum';

const viewSchema = new Schema(
  {
    // A sparse key protects new records without rewriting historical views.
    viewKey: {
      type: String,
      select: false,
    },

    viewGroup: {
      type: String,
      enum: ViewGroup,
      required: true,
    },

    memberId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Member',
    },

    viewRefId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  { timestamps: true }
);

viewSchema.index({ viewKey: 1 }, { unique: true, sparse: true });

export default mongoose.model('View', viewSchema);
