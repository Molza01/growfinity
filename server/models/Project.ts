import { Schema, model } from 'mongoose';
import { slugify } from '../utils/slug';

export const PROJECT_TYPES = ['website', 'ad-campaign', 'social-creative', 'case-study'] as const;

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, unique: true, trim: true, lowercase: true },
    type: { type: String, enum: PROJECT_TYPES, required: true, index: true },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    description: { type: String },
    clientName: { type: String, trim: true },
    services: [{ type: String, trim: true }],
    coverImage: { url: { type: String }, alt: { type: String } },
    gallery: [{ url: { type: String }, alt: { type: String } }],
    liveUrl: { type: String, trim: true },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false, index: true },
    completedAt: { type: Date },
  },
  { timestamps: true },
);

projectSchema.pre('validate', async function () {
  if (!this.slug && this.title) this.slug = slugify(this.title);
});

export const Project = model('Project', projectSchema);
