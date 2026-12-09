module.exports = {
  title: 'Many Paths: Switch & Ternary',
  summary: 'Pick between many options with switch, or choose in one line with ?:',
  sections: [
    {
      type: 'text',
      body: 'When one value can lead to many different actions, `switch` is tidier than a long chain of `if` statements. It compares the value with each `case` label and runs the one that matches.'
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
}
// Tue`
    },
    {
      type: 'text',
      body: '`break` ends the case. Without it Java keeps running the next case too, which is called **fall-through**. `default` runs when no case matches.'
    },
    {
      type: 'text',
      body: 'The **ternary operator** is a one-line `if`/`else` that produces a value: `condition ? valueIfTrue : valueIfFalse`.'
    },
    {
      type: 'code',
      body: `int hp = 40;
String state = (hp > 0) ? "alive" : "down";
// state is "alive"`
    },
    {
      type: 'tip',
      body: 'Forgetting `break` is the classic switch bug. If two cases should share code, leaving out `break` on purpose is fine, but add a comment.'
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
