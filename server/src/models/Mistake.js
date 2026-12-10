const mongoose = require('mongoose')

/**
 * One challenge the player got wrong. It stays in their review pile until they answer it
 * correctly on two different days.
 */
const mistakeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    lessonId: { type: String, required: true },
    challengeId: { type: String, required: true },
    misses: { type: Number, default: 1 }, // how many times it has been answered wrong
    correctStreak: { type: Number, default: 0 }, // correct reviews in a row
    nextReviewDay: { type: String, required: true }, // the player's local day it is next due
    lastMissedAt: { type: Date, default: Date.now },
    masteredAt: { type: Date, default: null }
  },
  { timestamps: true }
)

mistakeSchema.index({ user: 1, lessonId: 1, challengeId: 1 }, { unique: true })
mistakeSchema.index({ user: 1, masteredAt: 1, nextReviewDay: 1 })

module.exports = mongoose.model('Mistake', mistakeSchema)
