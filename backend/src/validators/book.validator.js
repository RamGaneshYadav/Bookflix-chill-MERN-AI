const Joi = require('joi');

exports.createBookSchema = Joi.object({
  title: Joi.string().required(),
  synopsis: Joi.string().required(),
  description: Joi.string().allow(''),
  author: Joi.string().required(),
  categories: Joi.array().items(Joi.string()).required(),
  tags: Joi.array().items(Joi.string()).default([]),
  coverImage: Joi.string().uri().allow(''),
  pdfUrl: Joi.string().uri().allow(''),
  price: Joi.number().min(0).default(0),
  priceINR: Joi.number().min(0).default(0),
  currency: Joi.string().default('INR'),
  premium: Joi.boolean().default(false),
});

exports.updateBookSchema = Joi.object({
  title: Joi.string(),
  synopsis: Joi.string(),
  description: Joi.string().allow(''),
  author: Joi.string(),
  categories: Joi.array().items(Joi.string()),
  tags: Joi.array().items(Joi.string()),
  coverImage: Joi.string().uri().allow(''),
  pdfUrl: Joi.string().uri().allow(''),
  price: Joi.number().min(0),
  priceINR: Joi.number().min(0),
  currency: Joi.string(),
  premium: Joi.boolean(),
});
