module.exports = {
  title: 'Inventory Slots: Arrays',
  summary: 'Store many values of one type in numbered slots.',
  xpBonus: 30,
  sections: [
    {
      type: 'text',
      body: 'Picture your inventory as a row of numbered slots. You can look at slot 0, slot 1, slot 2 and so on. An **array** is exactly that: one variable that holds many values of the same type, each in its own numbered slot.'
    },
    {
      type: 'heading',
      body: 'Creating an array'
    },
    {
      type: 'code',
      body: `int[] scores = {10, 20, 30};
String[] heroes = {"Aria", "Zed", "Mira"};
System.out.println(scores[0]);
System.out.println(heroes[1]);`,
      output: `10
Zed`
    },
    {
      type: 'list',
      items: [
        'The type has square brackets after it: `int[]` means "an array of ints".',
        'The values go between curly braces, separated by commas.',
        'Every slot holds the same type.'
      ]
    },
    {
      type: 'heading',
      body: 'Indexes start at 0'
    },
    {
      type: 'text',
      body: `Each slot has a number called its **index**. Counting starts at **0**, so the first item is \`scores[0]\`, the second is \`scores[1]\`, and the last of three is \`scores[2]\`.

Use an index on the left of \`=\` to replace what is in a slot.`
    },
    {
      type: 'code',
      body: `int[] scores = {10, 20, 30};
scores[1] = 25;
System.out.println(scores[1]);`,
      output: '25'
    },
    {
      type: 'heading',
      body: 'Making an empty array'
    },
    {
      type: 'text',
      body: 'Use `new` and a size when you do not know the values yet. `new int[5]` creates five slots. Number slots start at `0`, and text slots start as `null`, which means nothing is there yet.'
    },
    {
      type: 'code',
      body: `int[] slots = new int[5];
System.out.println(slots[0]);
System.out.println(slots.length);`,
      output: `0
5`
    },
    {
      type: 'heading',
      body: 'Length'
    },
    {
      type: 'text',
      body: '`length` tells you how many slots the array has. It is a field, so it has no brackets after it. The last valid index is always `length - 1`. The size of an array can never change after it is created.'
    },
    {
      type: 'heading',
      body: 'Looping over an array'
    },
    {
      type: 'text',
      body: 'Arrays and loops work well together. A normal `for` loop gives you the index. A **for-each** loop gives you each value directly. Read `for (int s : scores)` as "for each int `s` in `scores`".'
    },
    {
      type: 'code',
      body: `int[] scores = {10, 20, 30};
int total = 0;
for (int i = 0; i < scores.length; i++) {
    total += scores[i];
}
System.out.println(total);
for (int s : scores) {
    System.out.println(s);
}`,
      output: `60
10
20
30`
    },
    {
      type: 'warning',
      body: 'Reading outside the array, such as `scores[3]` when there are only three slots, crashes the program with an `ArrayIndexOutOfBoundsException`. The last index is `length - 1`.'
    },
    {
      type: 'tip',
      body: 'An array has a fixed size. When you need a list that can grow, you will meet `ArrayList` in the Archmage\'s Tower.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'An array holds many values of one type.',
        'Indexes start at 0 and end at `length - 1`.',
        '`new int[5]` makes an empty array of five slots.',
        'A for loop or a for-each loop visits every slot.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'What is the index of the first element of an array?',
      options: ['0', '1', '-1', 'It depends on the type'],
      answer: 0,
      explanation: 'Java arrays are zero-based: the first element is at index 0.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int[] hp = {5, 8, 3};
System.out.println(hp[1] + hp.length);`,
      answers: ['11'],
      explanation: 'hp[1] is 8 and hp.length is 3, so the sum is 11.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int[] a = {2, 4, 6};
int sum = 0;
for (int n : a) {
    sum += n;
}
System.out.println(sum);`,
      answers: ['12'],
      explanation: 'The for-each loop adds 2, 4 and 6, which makes 12.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Create an array that has room for 5 ints.',
      code: `int[] slots = new int[___];`,
      answers: ['5'],
      placeholder: 'size',
      explanation: '`new int[5]` creates five slots, all starting at 0.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'An array has length 3. What happens when the program reads scores[3]?',
      options: [
        'It returns 0',
        'It returns null',
        'An ArrayIndexOutOfBoundsException is thrown',
        'The program does not compile'
      ],
      answer: 2,
      explanation: 'The valid indexes are 0, 1 and 2. The program compiles, but reading index 3 fails while it runs.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this loop crashes on its last round. Tap the buggy line.',
      lines: ['int[] loot = {4, 7, 9};', 'for (int i = 0; i <= loot.length; i++) {', '    System.out.println(loot[i]);', '}'],
      bugLine: 1,
      hint: 'What is the last valid index of an array with 3 elements?',
      explanation: 'With `i <= loot.length` the loop reaches index 3, which does not exist. Use `i < loot.length`.'
    },
    {
      id: 'c7',
      type: 'order_lines',
      prompt: 'Arrange the code that prints every name in the team.',
      lines: ['String[] team = {"Ann", "Bo"};', 'for (String name : team) {', '    System.out.println(name);', '}'],
      explanation: 'Declare the array first, then loop over it and print each element.'
    }
  ]
}
