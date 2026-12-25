import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  companyLogo: { type: String, default: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop' },
  location: { type: String, required: true },
  type: { type: String, enum: ['Full-time', 'Internship', 'Contract', 'Remote'], default: 'Full-time' },
  experience: { type: String, enum: ['Freshers (0-1 yr)', '1-3 years', '3-5 years', '5+ years'], default: 'Freshers (0-1 yr)' },
  salary: { type: String, required: true },
  skills: [{ type: String }],
  postedDate: { type: String, default: 'Just now' },
  deadline: { type: String, default: 'In 3 weeks' },
  category: { type: String, default: 'Software Engineering' },
  openings: { type: Number, default: 1 },
  featured: { type: Boolean, default: false },
  description: { type: String, default: '' },
  responsibilities: [{ type: String }],
  requirements: [{ type: String }],
  benefits: [{ type: String }],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

jobSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    if (ret.postedBy) ret.postedBy = ret.postedBy.toString();
    delete ret.__v;
    return ret;
  }
});

export const Job = mongoose.model('Job', jobSchema);
