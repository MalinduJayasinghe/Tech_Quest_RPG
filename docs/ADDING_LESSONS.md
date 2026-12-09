# Adding lessons, realms and challenge types

Lessons are **content files**, not code. The server finds them by scanning folders,
validates them when it starts, and the app renders whatever it receives. You never touch
the mobile app or the database to add a lesson.

```
server/src/content/realms/
  java-basics/            <- a realm (a course)
    realm.js              <- title, tagline, icon, order
    01-hello-world.js     <- a lesson; files are sorted by name
    02-variables.js
    ...
```

## Add a lesson to an existing realm

1. Create `server/src/content/realms/java-basics/07-arrays.js`.
2. Fill it in (template below).
3. Run the checks, then restart the server:

```bash
cd server
npm run validate:content     # structure, ids, answers
npm run verify:java          # optional: runs every predict_output with a real JDK
npm test
```

The lesson appears in the app's Learn tab. It unlocks when the previous lesson in the
realm is completed. The lesson id is `<realm-folder>-<file name without the number prefix>`
(here `java-basics-arrays`).

> Do not rename a lesson file after players have progress on it: the id comes from the
> file name, so renaming would orphan their progress. To rename safely, add
> `id: 'java-basics-arrays'` to the lesson file so the id is pinned.

### Lesson template

```js
module.exports = {
  title: 'Arrays',
  summary: 'Store many values under one name.',
  xpBonus: 25, // optional, default 25 (awarded once, when the lesson is completed)

  // What the player reads first. Inline formatting: **bold** and `code`.
  sections: [
    { type: 'text', body: 'An **array** holds several values of the same type.' },
    { type: 'code', body: 'int[] scores = {10, 20, 30};\nSystem.out.println(scores[1]); // 20' },
    { type: 'tip', body: 'Indexes start at 0, so the last index is `length - 1`.' }
  ],

  // What the player must solve. Every challenge needs a unique id, a prompt and an explanation.
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'What is scores[0]?',
      code: 'int[] scores = {10, 20, 30};', // optional code shown above the answer
      options: ['0', '10', '20', '30'],
      answer: 1, // index of the correct option
      hint: 'Indexes start at 0.', // optional, shown after a wrong answer
      explanation: 'The first element has index 0, so `scores[0]` is 10.',
      xp: 10 // optional, default 10
    }
  ]
}
```

## Challenge types

| type             | what the player does                      | fields                                                        |
| ---------------- | ----------------------------------------- | ------------------------------------------------------------- |
| `multiple_choice`| picks one option                          | `options` (2-5), `answer` (index)                             |
| `fill_blank`     | types the missing code                    | `code` containing `___`, `answers` (all accepted), `placeholder` |
| `predict_output` | types what the code prints                | `code`, `answers` (use `\n` between lines of output)          |
| `order_lines`    | taps lines into the right order           | `lines` (2-8, written in the **correct** order)               |
| `bug_hunt`       | taps the one line that contains the bug   | `lines` (3-12 lines of code), `bugLine` (index of the buggy line) |

Notes:

- Text answers ignore extra spaces and blank lines at the ends but are **case-sensitive**.
  Add several strings to `answers` to accept alternatives.
- `bug_hunt` needs exactly one defensible bug: make sure the other lines are correct.
- `order_lines` is graded by line text, so two identical lines (two `}`) are interchangeable.
- Players never receive `answer`, `answers` or `explanation` before answering. The server
  grades every answer and only returns the explanation after a correct one.
- For `predict_output`, run `npm run verify:java`. A snippet without a class is wrapped in
  `main`; a snippet that declares `class Main` runs as written.

## Add a new realm (course)

1. Create `server/src/content/realms/<realm-id>/realm.js` (lowercase-hyphen folder name):

```js
module.exports = { title: 'Java OOP', tagline: 'Classes and objects', icon: '🏰', order: 2 }
```

2. Add lesson files next to it as above. Realms are ordered by `order`; the first lesson of
   every realm is unlocked from the start.

The same engine works for any subject. Nothing in the loader is specific to Java.

## Add a new challenge type

Example: a `true_false` type.

**Server**

1. Create `server/src/challenges/trueFalse.js` exporting `validate(c)`, `toPublic(c)` and
   `grade(c, answer)` (see `multipleChoice.js` for a 20-line example).
2. Register it in `server/src/challenges/index.js`.
3. Add tests in `server/test/challenges.test.js`.

**Mobile**

4. Add its shape to the `Challenge` union in `mobile/src/types/index.ts`.
5. Build `mobile/src/components/challenges/TrueFalse.tsx`. It receives
   `{ challenge, locked, onChange, lastWrong }` and calls `onChange(answer)` with the
   player's current answer (or `null` while incomplete).
6. Register it in `mobile/src/components/challenges/registry.ts`.

The lesson screen, scoring, XP, streaks and progress need no changes.

## Add a new section type

Add it to `SECTION_TYPES` in `server/src/content/index.js`, to `LessonSection` in
`mobile/src/types/index.ts`, and to the `renderers` map in
`mobile/src/components/lesson/SectionView.tsx`.
