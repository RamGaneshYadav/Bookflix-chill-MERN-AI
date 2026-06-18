const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().max(80).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

exports.loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

exports.resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(8).required(),
});

exports.verifyEmailSchema = Joi.object({
  email: Joi.string().email().required(),
  token: Joi.string().required(),
});
