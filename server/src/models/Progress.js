const mongoose = require('mongoose')

const answerSchema = new mongoose.Schema(
  {
    challengeId: { type: String, required: true },
    correct: { type: Boolean, default: false },
    attempts: { type: Number, default: 0 }
  },
  { _id: false }
)

const progressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    lessonId: { type: String, required: true },
    answers: { type: [answerSchema], default: [] },
    completed: { type: Boolean, default: false },
    stars: { type: Number, default: 0, min: 0, max: 3 },
    completedAt: { type: Date, default: null }
  },
  { timestamps: true }
)

progressSchema.index({ user: 1, lessonId: 1 }, { unique: true })

module.exports = mongoose.model('Progress', progressSchema)
