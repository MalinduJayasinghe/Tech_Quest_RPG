module.exports = {
  title: 'Rune Math: Operators & Expressions',
  summary: 'Do math, join text, and watch out for integer division.',
  sections: [
    {
      type: 'text',
      body: 'Operators are the symbols you use to do things with values: add them, compare them, change them. When you combine values and operators you get an **expression**, like `3 + 4`.'
    },
    {
      type: 'heading',
      body: 'Arithmetic operators'
    },
    {
      type: 'list',
      items: [
        '`+` adds: `5 + 2` is `7`.',
        '`-` subtracts: `5 - 2` is `3`.',
        '`*` multiplies: `5 * 2` is `10`.',
        '`/` divides: `5 / 2` is `2` for whole numbers (more on this below).',
        '`%` gives the **remainder** after a division: `7 % 2` is `1`.'
      ]
    },
    {
      type: 'code',
      body: `int a = 7;
int b = 2;
System.out.println(a + b);
System.out.println(a - b);
System.out.println(a * b);
System.out.println(a / b);
System.out.println(a % b);`,
      output: `9
5
14
3
1`
    },
    {
      type: 'heading',
      body: 'Integer division'
    },
    {
      type: 'text',
      body: `When both numbers are \`int\`, the answer is an \`int\` too, so the decimal part is thrown away. \`7 / 2\` is \`3\`, not \`3.5\`.

Make at least one side a \`double\` to keep the decimals.`
    },
    {
      type: 'code',
      body: `System.out.println(7 / 2);
System.out.println(7 / 2.0);`,
      output: `3
3.5`
    },
    {
      type: 'tip',
      body: 'The remainder operator answers questions like "is this number even?". A number `n` is even when `n % 2` equals `0`.'
    },
    {
      type: 'heading',
      body: 'Joining text'
    },
    {
      type: 'text',
      body: 'The `+` sign also **joins** text together, which is called **concatenation**. If one side is text, Java turns the other side into text as well.'
    },
    {
      type: 'code',
      body: `int level = 5;
System.out.println("Level " + level);
System.out.println("Total: " + 2 + 3);
System.out.println("Total: " + (2 + 3));`,
      output: `Level 5
Total: 23
Total: 5`
    },
    {
      type: 'warning',
      body: 'Java reads left to right. In the second line `"Total: " + 2` becomes text first, and then `3` is joined as text too, which gives `23`. Use parentheses when you want the math to happen first.'
    },
    {
      type: 'heading',
      body: 'Shortcut operators'
    },
    {
      type: 'list',
      items: [
        '`x += 3` means `x = x + 3`.',
        '`x -= 3` means `x = x - 3`.',
        '`x++` adds 1 to `x`.',
        '`x--` subtracts 1 from `x`.'
      ]
    },
    {
      type: 'code',
      body: `int xp = 10;
xp += 5;
xp++;
System.out.println(xp);`,
      output: '16'
    },
    {
      type: 'heading',
      body: 'Order of operations'
    },
    {
      type: 'text',
      body: '`*`, `/` and `%` run before `+` and `-`, just like in school math. Parentheses always go first.'
    },
    {
      type: 'code',
      body: `System.out.println(2 + 3 * 4);
System.out.println((2 + 3) * 4);`,
      output: `14
20`
    },
    {
      type: 'tip',
      body: 'When the order is not obvious, add parentheses. They cost nothing and make your code easier to read.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Use `+ - * / %` for arithmetic.',
        'Two `int` values divide into an `int`.',
        '`+` also joins text, and Java reads left to right.',
        '`+=`, `-=`, `++` and `--` are shortcuts.'
      ]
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
