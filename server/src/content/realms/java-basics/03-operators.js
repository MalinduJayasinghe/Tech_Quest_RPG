module.exports = {
  title: 'Rune Math: Operators & Expressions',
  summary: 'Do math, join text, and watch out for integer division.',
  sections: [
    {
      type: 'text',
      body: 'Operators combine values into **expressions**. The arithmetic operators are `+`, `-`, `*`, `/` and `%`. The `%` operator gives the **remainder** of a division.'
    },
    {
      type: 'code',
      body: `int a = 7;
int b = 2;
System.out.println(a + b); // 9
System.out.println(a / b); // 3
System.out.println(a % b); // 1`
    },
    {
      type: 'text',
      body: 'Dividing two `int` values gives an `int`, so the decimal part is dropped: `7 / 2` is `3`. Use a `double` on either side to keep decimals: `7 / 2.0` is `3.5`.'
    },
    {
      type: 'text',
      body: 'The `+` operator also joins text: `"Level " + 5` produces `"Level 5"`. Shortcuts save typing: `x += 3` means `x = x + 3`, and `x++` adds 1.'
    },
    {
      type: 'tip',
      body: '`*`, `/` and `%` run before `+` and `-`. Add parentheses whenever the order is not obvious.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'fill_blank',
      prompt: 'Which operator gives the remainder of a division?',
      code: 'int rest = 17 ___ 5;',
      answers: ['%'],
      placeholder: 'operator',
      explanation: '`17 % 5` is 2, because 17 = 3 * 5 + 2.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: 'System.out.println(10 / 4);',
      answers: ['2'],
      hint: 'Both numbers are int, so the result is an int.',
      explanation: 'Integer division drops the decimal part: 10 / 4 is 2, not 2.5.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: 'System.out.println(2 + 3 * 4);',
      answers: ['14'],
      explanation: 'Multiplication runs first: 3 * 4 is 12, then 2 + 12 is 14.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: 'System.out.println("Score: " + 5 + 3);',
      answers: ['Score: 53'],
      hint: 'Java evaluates + from left to right.',
      explanation: '`"Score: " + 5` becomes the text "Score: 5", then `+ 3` appends "3". The numbers are never added.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'What is x after this code runs?',
      code: `int x = 5;
x += 3;
x++;`,
      options: ['8', '9', '10', '5'],
      answer: 1,
      explanation: '`x += 3` makes x 8, then `x++` makes it 9.'
    }
  ]
}
