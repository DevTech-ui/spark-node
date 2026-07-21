const { Schema, model } = require('mongoose');

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    tagline: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 2000 },
    priceCents: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: [
        'SaaS Marketing',
        'Admin Dashboard',
        'Landing Page',
        'Website',
        'Portfolio',
        'Documentation',
        'Angular App',
        'Node.js API',
        'WordPress Theme',
        'Tailwind UI Kit',
        'E-commerce',
        'Mobile App',
      ],
    },
    techStack: { type: [String], default: [] },
    features: { type: [String], default: [] },
    demoUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

productSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    slug: this.slug,
    tagline: this.tagline,
    description: this.description,
    priceCents: this.priceCents,
    category: this.category,
    techStack: this.techStack,
    features: this.features,
    demoUrl: this.demoUrl,
    imageUrl: this.imageUrl,
    featured: this.featured,
  };
};

module.exports = model('Product', productSchema);
