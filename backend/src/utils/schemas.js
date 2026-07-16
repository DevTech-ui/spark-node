const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().toLowerCase(),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  message: z.string().trim().min(10).max(4000),
});

const newsletterSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
});

const createOrderSchema = z.object({
  slug: z.string().trim().min(1),
  email: z.string().trim().email().toLowerCase(),
  country: z.string().trim().min(2).max(80),
});

const payOrderSchema = z.object({
  orderId: z.string().trim().min(1),
  sourceId: z.string().trim().min(1),
});

const createPaymentSessionSchema = z.object({
  orderId: z.string().trim().min(1),
  provider: z.enum(['taptapup', 'google-pay']),
});

module.exports = {
  registerSchema,
  loginSchema,
  contactSchema,
  newsletterSchema,
  createOrderSchema,
  payOrderSchema,
  createPaymentSessionSchema,
};
