import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please provide first name'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Please provide last name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Please provide phone number'],
    },
    propertyType: {
      type: String,
      enum: ['residential', 'commercial', 'land', 'industrial'],
      default: null,
    },
    budget: {
      min: Number,
      max: Number,
    },
    city: {
      type: String,
      default: '',
    },
    message: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      enum: ['website', 'email', 'phone', 'social', 'other'],
      default: 'website',
    },
    assignedAgentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'negotiating', 'converted', 'lost'],
      default: 'new',
    },
    notes: {
      type: String,
      default: '',
    },
    followUpDate: {
      type: Date,
      default: null,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);
