import mongoose from 'mongoose';

const companyProcessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String, default: '' },
  tier: { type: String, default: 'Product Giants (FAANG+)' },
  headquarters: { type: String, default: '' },
  averagePackage: { type: String, default: '' },
  rolesHired: [{ type: String }],
  eligibility: {
    cgpa: { type: String, default: '7.0+ CGPA' },
    backlogs: { type: String, default: 'No active backlogs' },
    eligibleBranches: [{ type: String }],
    gapYears: { type: String, default: 'Max 1-2 years gap' }
  },
  examPattern: [{
    roundName: { type: String },
    duration: { type: String },
    questionsCount: { type: String },
    description: { type: String },
    markingScheme: { type: String }
  }],
  rounds: [{
    roundNumber: { type: Number },
    title: { type: String },
    type: { type: String },
    description: { type: String },
    keyAreas: [{ type: String }]
  }],
  frequentlyAskedDSA: [{ type: String }],
  interviewTips: [{ type: String }],
  cultureNotes: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

companyProcessSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    if (ret.createdBy) ret.createdBy = ret.createdBy.toString();
    delete ret.__v;
    return ret;
  }
});

export const CompanyProcess = mongoose.model('CompanyProcess', companyProcessSchema);
