# Architecture notes

A short guide to the decisions behind Tech Quest RPG, useful when explaining the project.

## Big picture

```
 Expo app (React Native + Redux Toolkit)          Express API (Node)             MongoDB
 ┌──────────────────────────────────┐   HTTPS    ┌──────────────────────┐      ┌──────────────┐
 │ screens -> thunks -> services    │ ─────────▶ │ routes -> controllers │ ───▶ │ users        │
 │ slices keep global state         │ ◀───────── │ -> services           │      │ quests       │
 └──────────────────────────────────┘    JSON    │ content/ (lesson files)│     │ progresses   │
                                                  └──────────────────────┘      └──────────────┘
```

## Two ideas, one game loop

- **Habit tracker**: a *Quest* is a habit. It repeats on chosen weekdays, can be checked in
  once per day, has its own streak and seven-day dots. This is the app's full **CRUD** model
  (create, read, update, delete, plus a check-in action).
- **Java course**: *Realms -> Lessons -> Challenges* are content files. Solving challenges
  earns XP. A quest can be linked to a lesson, so finishing the lesson checks the habit in.
- Both feed one **player**: XP, level (`xp = 50 * (level - 1)^2`), title and a daily streak.

## State management (Redux Toolkit)

| slice      | holds                                              | notes                                                   |
| ---------- | -------------------------------------------------- | ------------------------------------------------------- |
| `auth`     | session status, submit state, form errors          | JWT kept in the device keychain via `expo-secure-store` |
| `player`   | XP, level, streak, week activity                   | updated from every XP-changing API response             |
| `quests`   | quest list, loading/saving/busy flags              | memoised selector `selectDueQuests`                     |
| `learn`    | lesson map, the open lesson                        | refetches the map when a lesson is completed            |
| `achievements` | badge list with progress                       | detects newly unlocked badges and raises a notice       |
| `settings` | daily reminder (persisted)                         | schedules a local notification                          |
| `ui`       | one global notice (XP gained, level up, errors)    | driven by `extraReducers`, shown by `<NoticeHost />`    |

Async handling: every thunk uses `createAsyncThunk` with `rejectWithValue`; slices expose
`status` / `loaded` / `error`. Screens show a spinner only for the first load and a
pull-to-refresh indicator afterwards. `QuestCard` and `LessonRow` are `React.memo`, lists use
`FlatList`, and selectors are memoised to avoid needless re-renders.

## Authentication

- `POST /auth/register` and `/auth/login` return a JWT (7 days) and the player.
- Passwords are hashed with bcrypt (10 rounds). Login errors are generic and use a dummy
  hash for unknown emails so timing does not reveal which emails exist.
- An axios interceptor adds `Authorization: Bearer <token>` and `X-Local-Date` to every call.
  A `401` while signed in logs the player out from anywhere (`setUnauthorizedHandler`).
- Route guards live in layouts: `(auth)` redirects signed-in players to Home, `(dashboard)`
  redirects signed-out players to Login.

## Fair play and correctness

- **Answers never leave the server.** The app receives challenges without answers or
  explanations. `POST .../answer` grades on the server and returns the explanation only for
  a correct answer.
- XP for a challenge is awarded once. Replaying a solved challenge changes nothing.
- Stars (1-3) come from the number of wrong attempts in the lesson.
- **Streaks use the player's local day.** The app sends `X-Local-Date`; the server only trusts
  it within one day of its own UTC date.

## Achievements

Badges are **not stored**. `GET /api/achievements` counts what already exists (solved
challenges, completed lessons, 3-star lessons, quests, check-ins, longest streak, level) and
`evaluateAchievements(stats)`, a pure function, turns the numbers into badges with
`current / target` progress. New badges are one object in `DEFINITIONS`, with no migration.
On the app, `fetchAchievements` compares the new list with the previous one and shows a
"Badge unlocked" notice for any badge that is new.

## Hardening

- `middleware/rateLimit.js`: in-memory fixed-window limiter on `/auth/login` and
  `/auth/register` (429 + `Retry-After`). Dependency-free; use Redis if you run several instances.
- `CORS_ORIGIN` restricts origins, `x-powered-by` is removed, responses carry `nosniff` and `no-store`.
- Request bodies are capped at 50 kB; every input goes through `Validator`.
- The app has a root `ErrorBoundary`, so a crashing screen shows a retry button.

## Extensibility

- `server/src/content/realms/**`: add files to add lessons (validated at boot).
- `server/src/challenges/` + `mobile/src/components/challenges/registry.ts`: add challenge
  types without touching the lesson screen.
- See `docs/ADDING_LESSONS.md`.

## API summary

| method | path                                              | purpose                         |
| ------ | ------------------------------------------------- | ------------------------------- |
| POST   | `/api/auth/register`, `/api/auth/login`           | create account, sign in         |
| GET    | `/api/auth/me`                                    | current player                  |
| GET    | `/api/quests`                                     | list quests                     |
| POST   | `/api/quests`                                     | create quest                    |
| GET    | `/api/quests/:id`                                 | read one quest                  |
| PUT    | `/api/quests/:id`                                 | update quest                    |
| DELETE | `/api/quests/:id`                                 | delete quest                    |
| POST   | `/api/quests/:id/complete`                        | check in for today (+XP)        |
| GET    | `/api/learn/map`                                  | realms and lessons with status  |
| GET    | `/api/learn/lessons/:lessonId`                    | lesson text and challenges      |
| POST   | `/api/learn/lessons/:lessonId/challenges/:id/answer` | submit an answer             |
| GET    | `/api/achievements`                               | badges with progress            |
