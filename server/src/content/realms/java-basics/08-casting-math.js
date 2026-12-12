module.exports = {
  title: 'Alchemy Lab: Type Casting & Math',
  summary: 'Convert between number types and use the Math toolbox.',
  sections: [
    {
      type: 'text',
      body: 'An alchemist pours a potion into a different bottle. Sometimes it fits, and sometimes it spills. Converting a value from one number type to another works the same way and is called **type casting**.'
    },
    {
      type: 'heading',
      body: 'Widening: automatic'
    },
    {
      type: 'text',
      body: 'Going from a smaller type to a bigger one is safe, so Java does it for you. An `int` fits inside a `double`, so no special code is needed.'
    },
    {
      type: 'code',
      body: `int big = 5;
double wide = big;
System.out.println(wide);`,
      output: '5.0'
    },
    {
      type: 'heading',
      body: 'Narrowing: you must ask'
    },
    {
      type: 'text',
      body: 'Going from a bigger type to a smaller one can lose information, so Java makes you ask for it with a **cast**: the target type in brackets in front of the value.'
    },
    {
      type: 'code',
      body: `double price = 9.7;
int whole = (int) price;
System.out.println(whole);`,
      output: '9'
    },
    {
      type: 'warning',
      body: 'A cast to `int` cuts off the decimals. It does not round. `(int) 9.99` is `9`.'
    },
    {
      type: 'heading',
      body: 'Integer division, again'
    },
    {
      type: 'text',
      body: 'Casting is also how you keep decimals when dividing two `int` values: cast one of them to `double` first.'
    },
    {
      type: 'code',
      body: `int hits = 7;
int rounds = 2;
System.out.println(hits / rounds);
System.out.println((double) hits / rounds);`,
      output: `3
3.5`
    },
    {
      type: 'heading',
      body: 'The Math toolbox'
    },
    {
      type: 'text',
      body: 'Java comes with a ready-made class called `Math` full of helpful methods. You do not need to import anything to use it.'
    },
    {
      type: 'list',
      items: [
        '`Math.max(3, 8)` gives the bigger value: `8`.',
        '`Math.min(3, 8)` gives the smaller value: `3`.',
        '`Math.abs(-5)` removes the minus sign: `5`.',
        '`Math.sqrt(16)` is the square root: `4.0`.',
        '`Math.pow(2, 3)` is 2 to the power of 3: `8.0`.',
        '`Math.round(2.6)` rounds to the nearest whole number: `3`.'
      ]
    },
    {
      type: 'code',
      body: `System.out.println(Math.max(3, 8));
System.out.println(Math.abs(-5));
System.out.println(Math.sqrt(16));
System.out.println(Math.pow(2, 3));
System.out.println(Math.round(2.6));`,
      output: `8
5
4.0
8.0
3`
    },
    {
      type: 'tip',
      body: '`Math.random()` gives a number from 0.0 up to, but not including, 1.0. Multiply it to get a bigger range. A dice roll is `(int) (Math.random() * 6) + 1`.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Smaller to bigger types converts automatically.',
        'Bigger to smaller types needs a cast like `(int)`.',
        'A cast cuts off decimals instead of rounding.',
        '`Math` has helpers such as `max`, `min`, `abs`, `sqrt`, `pow` and `round`.'
      ]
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
