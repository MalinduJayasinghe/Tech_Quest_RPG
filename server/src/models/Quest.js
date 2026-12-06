const mongoose = require('mongoose')
const { DIFFICULTIES, ALL_DAYS } = require('../services/questRules')

const questSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    notes: { type: String, trim: true, maxlength: 300, default: '' },
    difficulty: { type: String, enum: DIFFICULTIES, default: 'easy' },
    repeatDays: { type: [Number], default: ALL_DAYS },
    lessonId: { type: String, default: null },
    completions: { type: [String], default: [] }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Quest', questSchema)
