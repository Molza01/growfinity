import { Schema, model } from 'mongoose';
import { slugify } from '../utils/slug';

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, unique: true, trim: true, lowercase: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    /** Light markdown: "## Heading", "### Subheading", "- list item", blank-line separated paragraphs. */
    content: { type: String, required: true },
    category: { type: String, required: true, trim: true, index: true },
    tags: [{ type: String, trim: true }],
    coverImage: { url: { type: String }, alt: { type: String } },
    author: { name: { type: String, default: 'Growfinity Team' } },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
    seo: { title: { type: String }, description: { type: String } },
    /** Flag development-only content so the UI can label it. */
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true },
);

blogPostSchema.pre('validate', async function () {
  if (!this.slug && this.title) this.slug = slugify(this.title);
  if (this.isPublished && !this.publishedAt) this.publishedAt = new Date();
});
blogPostSchema.index({ isPublished: 1, publishedAt: -1 });

export const BlogPost = model('BlogPost', blogPostSchema);
