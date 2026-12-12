module.exports = {
  title: 'Crossroads: Making Decisions',
  summary: 'Choose what runs with if, else if and else.',
  sections: [
    {
      type: 'text',
      body: 'Heroes make choices all the time: drink the potion or attack? Programs make choices too. A **condition** is a question with a yes-or-no answer, and the program decides what to run based on that answer.'
    },
    {
      type: 'heading',
      body: 'Comparison operators'
    },
    {
      type: 'list',
      items: [
        '`==` is equal to: `5 == 5` is `true`.',
        '`!=` is not equal to: `5 != 3` is `true`.',
        '`<` is less than and `>` is greater than.',
        '`<=` is less than or equal to, and `>=` is greater than or equal to.'
      ]
    },
    {
      type: 'text',
      body: 'Every comparison gives a **boolean** value: `true` or `false`.'
    },
    {
      type: 'warning',
      body: 'One equals sign `=` stores a value. Two equals signs `==` compare values. Mixing them up is one of the most common mistakes.'
    },
    {
      type: 'heading',
      body: 'The if statement'
    },
    {
      type: 'text',
      body: 'An `if` statement runs its block only when the condition is `true`. The block is the code between the curly braces.'
    },
    {
      type: 'code',
      body: `int hp = 30;
if (hp < 50) {
    System.out.println("You are wounded");
}`,
      output: 'You are wounded'
    },
    {
      type: 'heading',
      body: 'else and else if'
    },
    {
      type: 'text',
      body: '`else` runs when the condition is false. `else if` lets you check another condition. Java tests the branches from top to bottom and runs only the first one that matches.'
    },
    {
      type: 'code',
      body: `int hp = 30;
if (hp <= 0) {
    System.out.println("Defeated");
} else if (hp < 50) {
    System.out.println("Wounded");
} else {
    System.out.println("Healthy");
}`,
      output: 'Wounded'
    },
    {
      type: 'text',
      body: 'Here is how Java reads it:'
    },
    {
      type: 'list',
      items: [
        '`hp <= 0` is false, so that block is skipped.',
        '`hp < 50` is true, so Java prints `Wounded`.',
        'Java never looks at the `else`, because a branch has already run.'
      ]
    },
    {
      type: 'heading',
      body: 'Combining conditions'
    },
    {
      type: 'list',
      items: [
        '`&&` means **and**: both sides must be true.',
        '`||` means **or**: at least one side must be true.',
        '`!` means **not**: it flips `true` to `false` and `false` to `true`.'
      ]
    },
    {
      type: 'code',
      body: `int hp = 80;
boolean hasShield = true;
if (hp > 50 && hasShield) {
    System.out.println("Ready for battle");
}`,
      output: 'Ready for battle'
    },
    {
      type: 'tip',
      body: 'Use `==` to compare numbers, but compare Strings with `.equals()`, for example `name.equals("Aria")`. You will learn why in the Strings lesson.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A condition is a question that is `true` or `false`.',
        '`if`, `else if` and `else` choose which block runs.',
        'Only the first matching branch runs.',
        '`&&`, `||` and `!` combine conditions.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which operator checks whether two numbers are equal?',
      options: ['=', '==', '=>', '!='],
      answer: 1,
      explanation: '`=` assigns a value, while `==` compares two values.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int hp = 30;
if (hp <= 0) {
    System.out.println("Defeated");
} else if (hp < 50) {
    System.out.println("Wounded");
} else {
    System.out.println("Healthy");
}`,
      answers: ['Wounded'],
      hint: 'The first condition is false. Check the second.',
      explanation: '30 is not <= 0, but it is < 50, so the second branch runs.'
    },
    {
      id: 'c3',
      type: 'fill_blank',
      prompt: 'The player needs a key AND a torch. Complete the condition.',
      code: 'if (hasKey ___ hasTorch) {',
      answers: ['&&'],
      placeholder: 'operator',
      explanation: '`&&` is true only when both sides are true. `||` needs just one.'
    },
    {
      id: 'c4',
      type: 'multiple_choice',
      prompt: 'How do you check whether two Strings have the same text?',
      options: ['a == b', 'a.equals(b)', 'a = b', 'a.same(b)'],
      answer: 1,
      explanation: '`.equals()` compares the text. `==` on Strings compares object identity, which is rarely what you want.'
    },
    {
      id: 'c5',
      type: 'order_lines',
      prompt: 'Arrange the lines into a valid if/else statement.',
      lines: [
        'if (score >= 50) {',
        '    System.out.println("Pass");',
        '} else {',
        '    System.out.println("Retry");',
        '}'
      ],
      hint: 'The `else` shares a line with the closing brace of the `if` block.',
      explanation: 'An `if` block closes with `}` and the `else` opens on that same line.'
    },
    {
      id: 'c6',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int a = 4;
if (a % 2 == 0 && a > 5) {
    System.out.println("X");
} else {
    System.out.println("Y");
}`,
      answers: ['Y'],
      explanation: '`a % 2 == 0` is true, but `a > 5` is false. `&&` needs both, so the else branch runs.'
    },
    {
      id: 'c7',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this should announce a defeat when hp is zero, but it will not compile. Tap the buggy line.',
      lines: ['int hp = 0;', 'if (hp = 0) {', '    System.out.println("Defeated");', '}'],
      bugLine: 1,
      hint: 'One symbol in the condition is doing the wrong job.',
      explanation: '`=` assigns a value, while `==` compares. `if (hp == 0)` is the correct test.'
    }
  ]
}
