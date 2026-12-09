module.exports = {
  title: 'Alchemy Lab: Type Casting & Math',
  summary: 'Convert between number types and use the Math toolbox.',
  sections: [
    {
      type: 'text',
      body: 'Java converts a smaller number type to a bigger one for you (`int` to `double`). Going the other way can lose information, so you must ask for it with a **cast** written in brackets.'
    },
    {
      type: 'code',
      body: `int big = 5;
double wide = big;          // 5.0 (automatic)

double price = 9.7;
int whole = (int) price;    // 9 (the decimals are cut off, not rounded)`
    },
    {
      type: 'text',
      body: 'Dividing two `int` values gives an `int`: the decimals are dropped. Make one side a `double` to keep them.'
    },
    {
      type: 'code',
      body: `System.out.println(7 / 2);     // 3
System.out.println(7 / 2.0);   // 3.5`
    },
    {
      type: 'text',
      body: 'The `Math` class is a toolbox of ready-made helpers:'
    },
    {
      type: 'code',
      body: `Math.max(3, 8)    // 8
Math.min(3, 8)    // 3
Math.abs(-5)      // 5
Math.sqrt(16)     // 4.0
Math.pow(2, 3)    // 8.0
Math.round(2.6)   // 3`
    },
    {
      type: 'tip',
      body: '`Math.random()` gives a number from 0.0 up to, but not including, 1.0. Multiply it to get a bigger range.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which conversion must be written with an explicit cast?',
      options: ['int to double', 'double to int', 'int to long', 'byte to int'],
      answer: 1,
      explanation: 'Going from `double` to `int` can lose the decimals, so Java makes you write `(int)` yourself.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `double price = 9.7;
int whole = (int) price;
System.out.println(whole);`,
      answers: ['9'],
      explanation: 'A cast to `int` cuts off the decimals. It does not round.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `System.out.println(7 / 2);`,
      answers: ['3'],
      explanation: 'Both numbers are `int`, so the division result is an `int` and the .5 is dropped.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `System.out.println(7 / 2.0);`,
      answers: ['3.5'],
      explanation: 'One side is a `double`, so the result keeps its decimals.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `System.out.println(Math.max(4, 9) + Math.abs(-3));`,
      answers: ['12'],
      explanation: '`Math.max(4, 9)` is 9 and `Math.abs(-3)` is 3, and 9 + 3 is 12.'
    },
    {
      id: 'c6',
      type: 'fill_blank',
      prompt: 'Complete the cast so the decimal part is dropped.',
      code: `double d = 8.9;
int n = ___ d;`,
      answers: ['(int)'],
      placeholder: 'cast',
      explanation: '`(int) d` converts the `double` to an `int`, giving 8.'
    },
    {
      id: 'c7',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: ['double speed = 7.5;', 'int rounded = speed;', 'System.out.println(rounded);'],
      bugLine: 1,
      hint: 'Which direction is this conversion going?',
      explanation: 'A `double` cannot be stored in an `int` without a cast. Write `int rounded = (int) speed;`.'
    }
  ]
}
