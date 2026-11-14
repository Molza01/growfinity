import { Schema, model } from 'mongoose';

const inquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    company: { type: String, trim: true, maxlength: 120 },
    service: { type: String, required: true },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    // Ready for a future admin dashboard.
    status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new', index: true },
    source: { type: String, default: 'website-contact-form' },
  },
  { timestamps: true },
);
inquirySchema.index({ createdAt: -1 });

export const Inquiry = model('Inquiry', inquirySchema);
