const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const sendEmail = require('../services/email.service');
const { signAccessToken, signRefreshToken } = require('../utils/jwt');

const buildTokenResponse = (user, res) => {
  const token = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 24 * 60 * 60 * 1000 });
  return res.json({ user, token, refreshToken });
};

exports.register = async (req, res) => {
  const existingUser = await User.findOne({ email: req.body.email });
  if (existingUser) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const { name, email, password, role, adminCode } = req.body;
  
  // Validate admin registration
  let userRole = role || 'user';
  if (userRole === 'admin') {
    const validAdminCode = process.env.ADMIN_REGISTRATION_CODE || 'ADMIN2024';
    if (!adminCode || adminCode !== validAdminCode) {
      return res.status(403).json({ message: 'Invalid admin registration code' });
    }
  }

  const verificationToken = crypto.randomBytes(24).toString('hex');
  const user = await User.create({ name, email, password, role: userRole, verificationToken });
  const emailSent = await sendEmail({
    to: user.email,
    subject: 'Verify your Bookflix & Chill account',
    text: `Verify your email using token: ${verificationToken}`,
  });

  const responseMessage = emailSent
    ? 'Registration successful. Please verify your email.'
    : 'Registration successful. Email service is not configured; verification email was not sent.';

  res.status(201).json({ message: responseMessage });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const allowUnverified = process.env.ALLOW_UNVERIFIED_LOGIN === 'true';

  if (!user.verified && !allowUnverified) {
    return res.status(403).json({ message: 'Email verification required' });
  }

  if (!user.verified && allowUnverified) {
    // Warning: allowing unverified logins should only be enabled in development
    console.warn('[WARN] Allowing login for unverified user in non-production mode');
  }

  user.password = undefined;
  buildTokenResponse(user, res);
};

exports.refreshToken = async (req, res) => {
  const token = req.body.refreshToken;
  if (!token) {
    return res.status(400).json({ message: 'Refresh token missing' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(payload.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    buildTokenResponse(user, res);
  } catch (error) {
    res.status(403).json({ message: 'Invalid refresh token' });
  }
};

exports.logout = async (req, res) => {
  res.cookie('token', '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 0 });
  res.json({ message: 'Logged out successfully' });
};

exports.verifyEmail = async (req, res) => {
  const { email, token } = req.body;
  const user = await User.findOne({ email, verificationToken: token });
  if (!user) {
    return res.status(400).json({ message: 'Verification failed' });
  }
  user.verified = true;
  user.verificationToken = undefined;
  await user.save();
  res.json({ message: 'Email verified successfully' });
};

exports.forgotPassword = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(200).json({ message: 'If this email exists, password reset instructions were sent.' });
  }

  const resetToken = crypto.randomBytes(24).toString('hex');
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000;
  await user.save();

  const emailSent = await sendEmail({
    to: user.email,
    subject: 'Reset your Bookflix & Chill password',
    text: `Use this token to reset your password: ${resetToken}`,
  });

  const responseMessage = emailSent
    ? 'Password reset instructions sent to your email.'
    : 'Password reset was initiated, but email service is not configured; reset email was not sent.';

  res.json({ message: responseMessage });
};

exports.resetPassword = async (req, res) => {
  const user = await User.findOne({
    resetPasswordToken: req.body.token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: 'Reset token invalid or expired' });
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ message: 'Password has been reset successfully' });
};
