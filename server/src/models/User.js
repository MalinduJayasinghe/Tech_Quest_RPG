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
    activeDays: { type: [String], default: [] }
  },
  { timestamps: true }
)

module.exports = mongoose.model('User', userSchema)
