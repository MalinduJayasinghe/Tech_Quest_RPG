
export type Difficulty = 'easy' | 'medium' | 'hard'
export type LoadStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface Player {
  id: string
  name: string
  email: string
  level: number
  title: string
  xp: number
  xpIntoLevel: number
  xpForNextLevel: number
  streak: { current: number; longest: number; activeToday: boolean }
  week: { day: string; active: boolean }[]
  joinedAt: string
}

export interface LevelUp {
  from: number
  to: number
  title: string
}


export interface Quest {
  id: string
  title: string
  notes: string
  difficulty: Difficulty
  xp: number
  repeatDays: number[]
  lessonId: string | null
  lessonTitle: string | null
  status: 'active' | 'abandoned' | 'completed'
  dueToday: boolean
  completedToday: boolean
  streak: number
  totalCompletions: number
  recent: { day: string; due: boolean; done: boolean }[]
  createdAt: string
}

/** Numbers behind the Roll button: how many quests fit on the board and how many rolls are left today. */
export interface QuestMeta {
  maxActive: number
  activeCount: number
  rollsPerDay: number
  rollsLeftToday: number
}

export interface QuestsPayload {
  quests: Quest[]
  meta: QuestMeta
}

export interface CompleteQuestResult {
  quest: Quest
  xpGained: number
  levelUp: LevelUp | null
  player: Player
}


export type LessonStatus = 'locked' | 'available' | 'completed'

export interface LessonSummary {
  id: string
  order: number
  title: string
  summary: string
  xpBonus: number
  challengeCount: number
  solvedCount: number
  stars: number
  status: LessonStatus
}

export interface Realm {
  id: string
  title: string
  tagline: string
  icon: string
  lessons: LessonSummary[]
}

/** One block of a lesson page. `code` can show the program's output under the code. */
export type LessonSection =
  | { type: 'text' | 'heading' | 'tip' | 'warning'; body: string }
  | { type: 'code'; body: string; output?: string }
  | { type: 'list'; items: string[] }

interface ChallengeBase {
  id: string
  prompt: string
  code: string | null
  hint: string | null
  xp: number
}

export interface MultipleChoiceChallenge extends ChallengeBase {
  type: 'multiple_choice'
  options: string[]
}

export interface TextChallenge extends ChallengeBase {
  type: 'fill_blank' | 'predict_output'
  placeholder: string
  multiline: boolean
}

export interface OrderLinesChallenge extends ChallengeBase {
  type: 'order_lines'
  lines: { id: number; text: string }[]
}

export interface BugHuntChallenge extends ChallengeBase {
  type: 'bug_hunt'
  lines: string[]
}

export type Challenge = MultipleChoiceChallenge | TextChallenge | OrderLinesChallenge | BugHuntChallenge

export type Answer = number | string | number[]

export interface Lesson {
  id: string
  realmId: string
  order: number
  title: string
  summary: string
  xpBonus: number
  sections: LessonSection[]
  challenges: Challenge[]
}

export interface LessonProgress {
  completed: boolean
  stars: number
  solved: string[]
}

export interface LessonPayload {
  lesson: Lesson
  progress: LessonProgress
}

export interface AnswerResult {
  correct: boolean
  explanation: string | null
  xpGained: number
  bonusXp: number
  lessonCompleted: boolean
  stars: number | null
  levelUp: LevelUp | null
  completedQuests: Quest[]
  player: Player
}


export interface Achievement {
  id: string
  icon: string
  title: string
  description: string
  current: number
  target: number
  unlocked: boolean
}

export interface AchievementsPayload {
  achievements: Achievement[]
  unlocked: number
}

/* ---------- Mistake review ---------- */

export interface ReviewSummary {
  due: number
  open: number
  mastered: number
}

export interface ReviewItem {
  lessonId: string
  lessonTitle: string
  challenge: Challenge
  misses: number
  correctStreak: number
}

export interface ReviewResult {
  correct: boolean
  explanation: string
  xpGained: number
  mastered: boolean
  correctStreak: number
  levelUp: LevelUp | null
  player: Player
}
