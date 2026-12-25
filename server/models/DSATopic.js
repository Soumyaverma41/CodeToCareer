import mongoose from 'mongoose';

const dsaProblemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  topicId: { type: String, required: true },
  companies: [{ type: String }],
  leetCodeUrl: { type: String, default: '' },
  description: { type: String, default: '' },
  explanation: { type: String, default: '' },
  timeComplexity: { type: String, default: 'O(N)' },
  spaceComplexity: { type: String, default: 'O(1)' },
  createdBy: { type: String, default: '' },
  solutions: {
    cpp: { type: String, default: '' },
    java: { type: String, default: '' },
    python: { type: String, default: '' },
    javascript: { type: String, default: '' }
  }
});

const dsaTopicSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  iconName: { type: String, default: 'LayoutGrid' },
  order: { type: Number, default: 0 },
  problems: [dsaProblemSchema]
}, {
  timestamps: true
});

dsaTopicSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export const DSATopic = mongoose.model('DSATopic', dsaTopicSchema);
