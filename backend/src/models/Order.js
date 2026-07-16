const { Schema, model } = require('mongoose');

const orderSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    productName: { type: String, required: true },
    priceCents: { type: Number, required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    country: { type: String, required: true, trim: true },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'cancelled'], default: 'pending' },
    squarePaymentId: { type: String, index: true },
  },
  { timestamps: true },
);

orderSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    productName: this.productName,
    priceCents: this.priceCents,
    email: this.email,
    status: this.status,
    createdAt: this.createdAt,
  };
};

module.exports = model('Order', orderSchema);
