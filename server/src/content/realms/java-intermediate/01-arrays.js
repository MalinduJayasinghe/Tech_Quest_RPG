module.exports = {
  title: 'Inventory Slots: Arrays',
  summary: 'Store many values of one type in numbered slots.',
  xpBonus: 30,
  sections: [
    {
      type: 'text',
      body: 'An **array** holds several values of the same type in numbered slots. Counting starts at **0**, so the first slot is index 0.'
    },
    {
      type: 'code',
      body: `int[] scores = {10, 20, 30};
String[] items = new String[3];   // 3 empty slots

System.out.println(scores[0]);    // 10
scores[1] = 25;                   // change slot 1
System.out.println(scores.length); // 3`
    },
    {
      type: 'text',
      body: '`length` is a field, so it has no brackets. The last valid index is `length - 1`. Reading outside the array throws an `ArrayIndexOutOfBoundsException`.'
    },
    {
      type: 'text',
      body: 'Loop over an array with a normal `for` loop when you need the index, or with a for-each loop when you only need the values.'
    },
    {
      type: 'code',
      body: `int total = 0;
for (int s : scores) {
    total += s;
}`
    },
    {
      type: 'tip',
      body: 'An array\'s size is fixed when it is created. If you need a list that grows, you will meet `ArrayList` in the Archmage\'s Tower.'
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
