import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'candidate', 'admin'], default: 'candidate' },
  avatarUrl: { type: String, default: '' },
  college: { type: String, default: 'Engineering University' },
  company: { type: String, default: '' },
  degree: { type: String, default: 'B.Tech' },
  branch: { type: String, default: 'Computer Science' },
  gradYear: { type: String, default: '2026' },
  cgpa: { type: String, default: '8.5' },
  phone: { type: String, default: '' },
  skills: [{ type: String }],
  targetRoles: [{ type: String }],
  resumeName: { type: String, default: '' },
  resumeUrl: { type: String, default: '' },
  portfolioUrl: { type: String, default: '' },
  solvedDsaIds: [{ type: String }],
  bookmarkedDsaIds: [{ type: String }],
  dsaNotes: { type: Map, of: String, default: {} },
  savedJobIds: [{ type: String }]
}, {
  timestamps: true
});

userSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    ret.role = ret.role === 'admin' ? 'admin' : 'candidate';
    if (ret.dsaNotes instanceof Map) {
      ret.dsaNotes = Object.fromEntries(ret.dsaNotes);
    }
    delete ret.password;
    delete ret.__v;
    return ret;
  }
});

export const User = mongoose.model('User', userSchema);
