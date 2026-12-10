const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 40 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    xp: { type: Number, default: 0, min: 0 },
    streak: {
      current: { type: Number, default: 0 },
      longest: { type: Number, default: 0 },
      lastActiveDay: { type: String, default: null }
    },
    activeDays: { type: [String], default: [] },

    // Forgot-password flow. Only a hash of the emailed code is stored, never the code itself.
    resetCodeHash: { type: String, default: null, select: false },
    resetCodeExpiresAt: { type: Date, default: null, select: false },
    resetAttempts: { type: Number, default: 0, select: false },
    resetRequestedAt: { type: Date, default: null, select: false }
  },
  { timestamps: true }
)

module.exports = mongoose.model('User', userSchema)
