const mongoose = require('mongoose');

const schemeMappingSchema = new mongoose.Schema({
  name: String,
  description: String,
  eligibility: String,
  applyLink: String,
}, { _id: false });

const locationSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  address: { type: String, required: true },
}, { _id: false });

const updateHistorySchema = new mongoose.Schema({
  status: { type: String, enum: ['submitted', 'in-progress', 'resolved', 'escalated'] },
  remark: String,
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedByName: String,
  updatedAt: { type: Date, default: Date.now },
}, { _id: false });

const grievanceSchema = new mongoose.Schema({
  grievanceId: {
    type: String,
    unique: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 200,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
  },
  category: {
    type: String,
    enum: ['Water', 'Sanitation', 'Roads', 'Health', 'Agriculture', 'Food & Ration', 'Housing', 'Others'],
    required: true,
  },
  status: {
    type: String,
    enum: ['submitted', 'in-progress', 'resolved', 'escalated'],
    default: 'submitted',
  },
  priority: {
    type: String,
    enum: ['HIGH', 'MEDIUM', 'LOW'],
    default: 'MEDIUM',
  },
  citizen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  citizenName: String,
  department: {
    type: String,
    required: true,
  },
  location: {
    type: locationSchema,
    required: true,
  },
  clusterId: String,
  remarks: String,
  scheme: schemeMappingSchema,
  aiConfidence: { type: Number, default: 0 },
  aiDetectedLanguage: { type: String, default: 'English' },
  attachments: [String],
  updateHistory: [updateHistorySchema],
  assignedOfficer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  resolvedAt: { type: Date, default: null },
}, { timestamps: true });

// Auto-generate grievanceId
grievanceSchema.pre('save', async function(next) {
  if (!this.grievanceId) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Grievance').countDocuments() + 1;
    this.grievanceId = `GRV-${year}-${String(count).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Grievance', grievanceSchema);
