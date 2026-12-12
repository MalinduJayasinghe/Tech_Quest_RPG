module.exports = {
  title: 'Many Paths: Switch & Ternary',
  summary: 'Pick between many options with switch, or choose in one line with ?:',
  sections: [
    {
      type: 'text',
      body: 'Sometimes one value can lead to many different paths, like a crossroads with many signposts. You could write a long chain of `if` statements, but `switch` keeps it neat.'
    },
    {
      type: 'heading',
      body: 'The switch statement'
    },
    {
      type: 'text',
      body: 'A `switch` compares one value with several `case` labels and runs the code under the one that matches.'
    },
    {
      type: 'code',
      body: `int day = 2;
switch (day) {
    case 1:
        System.out.println("Mon");
        break;
    case 2:
        System.out.println("Tue");
        break;
    default:
        System.out.println("Other");
}`,
      output: 'Tue'
    },
    {
      type: 'list',
      items: [
        '`switch (day)` chooses the value to test.',
        '`case 2:` is a label. The code below it runs when `day` equals 2.',
        '`break;` ends the case and leaves the switch.',
        '`default:` runs when no case matches. It is optional but useful.'
      ]
    },
    {
      type: 'heading',
      body: 'Fall-through'
    },
    {
      type: 'text',
      body: 'If you forget `break`, Java keeps running the next case as well, even when it does not match. This is called **fall-through**.'
    },
    {
      type: 'code',
      body: `int n = 1;
switch (n) {
    case 1:
        System.out.println("A");
    case 2:
        System.out.println("B");
        break;
    case 3:
        System.out.println("C");
}`,
      output: `A
B`
    },
    {
      type: 'tip',
      body: 'Fall-through is sometimes useful on purpose, for example when two cases should do the same thing. Add a comment when you do it, so readers know it was not a mistake.'
    },
    {
      type: 'heading',
      body: 'switch with text'
    },
    {
      type: 'text',
      body: 'A switch works with `String` values too.'
    },
    {
      type: 'code',
      body: `String role = "mage";
switch (role) {
    case "warrior":
        System.out.println("Strong");
        break;
    case "mage":
        System.out.println("Clever");
        break;
    default:
        System.out.println("Unknown");
}`,
      output: 'Clever'
    },
    {
      type: 'heading',
      body: 'The ternary operator'
    },
    {
      type: 'text',
      body: 'The **ternary operator** is a one-line if/else that produces a value. It reads: condition, then `?`, the value if true, then `:`, the value if false.'
    },
    {
      type: 'code',
      body: `int hp = 40;
String state = (hp > 0) ? "alive" : "down";
System.out.println(state);`,
      output: 'alive'
    },
    {
      type: 'warning',
      body: 'Keep ternary expressions short. If you need more than one condition, a regular `if` statement is easier to read.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        '`switch` picks one path based on a value.',
        '`break` stops the fall-through.',
        '`default` handles everything else.',
        '`condition ? a : b` is a compact if/else.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which keyword stops a switch case from running into the next one?',
      options: ['break', 'stop', 'exit', 'end'],
      answer: 0,
      explanation: '`break` leaves the switch. Without it, execution falls through into the next case.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int level = 3;
switch (level) {
    case 1:
        System.out.println("Easy");
        break;
    case 3:
        System.out.println("Hard");
        break;
    default:
        System.out.println("Unknown");
}`,
      answers: ['Hard'],
      explanation: 'level is 3, so the `case 3` branch runs and `break` ends the switch.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'There is no break after case 1. What does this code print? Write each line of output on its own line.',
      code: `int n = 1;
switch (n) {
    case 1:
        System.out.println("A");
    case 2:
        System.out.println("B");
        break;
    case 3:
        System.out.println("C");
}`,
      answers: ['A\nB'],
      explanation: 'Case 1 prints A, then falls through into case 2, which prints B and breaks.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Make the last branch run when no case matches.',
      code: `switch (rank) {
    case 1:
        System.out.println("Gold");
        break;
    ___:
        System.out.println("Keep going");
}`,
      answers: ['default'],
      placeholder: 'label',
      explanation: '`default:` is the fallback label of a switch.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int hp = 0;
String state = (hp > 0) ? "alive" : "down";
System.out.println(state);`,
      answers: ['down'],
      explanation: 'hp > 0 is false, so the ternary picks the value after the colon.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: [
        'int rank = 2;',
        'switch (rank) {',
        '    case 1: System.out.println("Gold"); break;',
        '    case 2: System.out.println("Silver"); break',
        '    default: System.out.println("Bronze");',
        '}'
      ],
      bugLine: 3,
      hint: 'Every statement in Java ends with something.',
      explanation: 'The `break` on the case 2 line is missing its semicolon.'
    }
  ]
}
