module.exports = {
  title: 'Training Grounds: Loops',
  summary: 'Repeat work with for and while.',
  sections: [
    {
      type: 'text',
      body: 'A hero trains by repeating the same move again and again. A **loop** lets your program repeat code without you writing it out over and over.'
    },
    {
      type: 'heading',
      body: 'The for loop'
    },
    {
      type: 'text',
      body: 'Use a `for` loop when you know how many times to repeat. It has three parts inside the brackets, separated by semicolons.'
    },
    {
      type: 'list',
      items: [
        '**Start**: `int i = 1` creates a counter that begins at 1.',
        '**Condition**: `i <= 3` means the loop keeps going while this is true.',
        '**Update**: `i++` runs after every round and adds 1 to the counter.'
      ]
    },
    {
      type: 'code',
      body: `for (int i = 1; i <= 3; i++) {
    System.out.println("Round " + i);
}`,
      output: `Round 1
Round 2
Round 3`
    },
    {
      type: 'text',
      body: 'Each trip through the block is called an **iteration**. After the third round `i` becomes 4, the condition is false, and the loop ends.'
    },
    {
      type: 'heading',
      body: 'The while loop'
    },
    {
      type: 'text',
      body: 'A `while` loop repeats as long as its condition stays true. Use it when you do not know in advance how many rounds you need.'
    },
    {
      type: 'code',
      body: `int hp = 3;
while (hp > 0) {
    System.out.println("HP: " + hp);
    hp--;
}
System.out.println("Defeated!");`,
      output: `HP: 3
HP: 2
HP: 1
Defeated!`
    },
    {
      type: 'warning',
      body: 'Something inside the loop must eventually make the condition false. Without `hp--` this loop would never stop. That is called an **infinite loop**.'
    },
    {
      type: 'heading',
      body: 'break and continue'
    },
    {
      type: 'list',
      items: [
        '`break` leaves the loop immediately.',
        '`continue` skips the rest of this round and jumps to the next one.'
      ]
    },
    {
      type: 'code',
      body: `for (int i = 1; i <= 5; i++) {
    if (i == 2) {
        continue;
    }
    if (i == 4) {
        break;
    }
    System.out.println(i);
}`,
      output: `1
3`
    },
    {
      type: 'text',
      body: 'Round 1 prints. Round 2 is skipped by `continue`. Round 3 prints. Round 4 hits `break`, so the loop ends before round 5.'
    },
    {
      type: 'heading',
      body: 'Adding things up'
    },
    {
      type: 'text',
      body: 'Loops are often used to build up a result, such as a total. Create a variable before the loop and update it inside.'
    },
    {
      type: 'code',
      body: `int total = 0;
for (int i = 1; i <= 5; i++) {
    total += i;
}
System.out.println(total);`,
      output: '15'
    },
    {
      type: 'tip',
      body: 'Not sure which loop to use? Use `for` when you can count the rounds, and `while` when you repeat until something changes.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        '`for` has a start, a condition and an update.',
        '`while` repeats as long as its condition is true.',
        'Make sure a loop can finish, or it runs forever.',
        '`break` ends a loop, and `continue` skips to the next round.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which loop keeps its counter, condition and update together in one line?',
      options: ['for', 'while', 'if', 'else'],
      answer: 0,
      explanation: 'A `for` header holds the start, condition and update, which makes counting loops easy to read.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `for (int i = 1; i <= 3; i++) {
    System.out.println(i);
}`,
      answers: ['1\n2\n3'],
      explanation: 'The loop runs for i = 1, 2 and 3, printing each value on its own line.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int total = 0;
for (int i = 1; i <= 4; i++) {
    total += i;
}
System.out.println(total);`,
      answers: ['10'],
      explanation: 'total adds 1, 2, 3 and 4, which makes 10.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Make the loop run while hp is above zero.',
      code: `int hp = 3;
___ (hp > 0) {
    hp--;
}`,
      answers: ['while'],
      placeholder: 'keyword',
      explanation: '`while (condition)` repeats its block until the condition becomes false.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'Why does this loop never end?',
      code: `int n = 1;
while (n > 0) {
    n++;
}`,
      options: [
        'n only grows, so n > 0 is always true',
        'while loops cannot use >',
        'n++ is not valid Java',
        'The loop body is empty'
      ],
      answer: 0,
      explanation: 'The loop body never makes the condition false. Starting at 1 and counting up keeps `n > 0` true forever.'
    },
    {
      id: 'c6',
      type: 'order_lines',
      prompt: 'Build a loop that prints 0, 1 and 2.',
      lines: ['for (int i = 0; i < 3; i++) {', '    System.out.println(i);', '}'],
      explanation: 'The loop header comes first, the body goes inside the braces, and the closing brace ends the loop.'
    },
    {
      id: 'c7',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this loop should print 1, 2 and 3, but it stops early. Tap the buggy line.',
      lines: ['for (int i = 1; i < 3; i++) {', '    System.out.println(i);', '}'],
      bugLine: 0,
      hint: 'Check the condition: does the loop run when i is 3?',
      explanation: 'With `i < 3` the loop stops before printing 3. Use `i <= 3` to include it.'
    }
  ]
}
