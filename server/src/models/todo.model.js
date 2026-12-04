import mongoose from 'mongoose';

export const PRIORITIES = ['low', 'medium', 'high'];

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: PRIORITIES, default: 'medium' },
    dueDate: { type: Date, default: null },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        delete ret._id;
        return ret;
      },
    },
  },
);

todoSchema.index({ completed: 1, createdAt: -1 });

export const Todo = mongoose.model('Todo', todoSchema);
