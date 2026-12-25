import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  jobId: { type: String, required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  applicantUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  jobTitle: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  applicantName: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  appliedDate: { type: String, default: 'Just now' },
  status: { 
    type: String, 
    enum: ['Applied', 'Reviewing', 'Interview Round', 'Offer', 'Archived'], 
    default: 'Applied' 
  },
  resumeName: { type: String, default: 'Resume.pdf' },
  portfolioUrl: { type: String, default: '' },
  applicantDegree: { type: String, default: 'B.Tech' },
  applicantCgpa: { type: String, default: '8.5' },
  recruiterNotes: { type: String, default: '' }
}, {
  timestamps: true
});

applicationSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    if (ret.recruiterId) ret.recruiterId = ret.recruiterId.toString();
    if (ret.applicantUserId) ret.applicantUserId = ret.applicantUserId.toString();
    delete ret.__v;
    return ret;
  }
});

export const Application = mongoose.model('Application', applicationSchema);
