module.exports = {
  title: 'Quick Spells: Lambdas & Streams',
  summary: 'Write short inline functions and process lists in a pipeline.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A **lambda** is a short, nameless function. The arrow `->` separates the parameters from the body, for example `(a, b) -> a + b` or `n -> n * 2`. Lambdas are used wherever Java expects an interface with a single method.'
    },
    {
      type: 'text',
      body: 'A **stream** passes the items of a collection through a pipeline of steps. `filter` keeps some items, `map` changes them, and a final step such as `sum`, `count` or `forEach` produces the result.'
    },
    {
      type: 'code',
      body: `List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);

int total = nums.stream()
        .filter(n -> n % 2 == 0)     // 2, 4, 6
        .mapToInt(n -> n * 10)       // 20, 40, 60
        .sum();                      // 120`
    },
    {
      type: 'code',
      body: `List<String> names = List.of("Ann", "Bob");
names.forEach(n -> System.out.println(n));`
    },
    {
      type: 'tip',
      body: 'A stream never changes the original list. It builds a new result from it.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which symbol separates a lambda\'s parameters from its body?',
      options: ['->', '=>', '::', '<-'],
      answer: 0,
      explanation: 'Java lambdas use the arrow `->`.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? (Assume the imports are in place.)',
      code: `List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
int total = nums.stream()
        .filter(n -> n % 2 == 0)
        .mapToInt(n -> n * 10)
        .sum();
System.out.println(total);`,
      answers: ['120'],
      explanation: 'filter keeps 2, 4 and 6. Multiplying by 10 gives 20, 40 and 60, which add up to 120.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print? (Assume the imports are in place.)',
      code: `List<String> names = List.of("Ann", "Bob", "Alice", "Zed");
long count = names.stream()
        .filter(n -> n.startsWith("A"))
        .count();
System.out.println(count);`,
      answers: ['2'],
      explanation: 'Ann and Alice start with A.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Complete the lambda that doubles n.',
      code: `Function<Integer, Integer> doubler = n ___ n * 2;`,
      answers: ['->'],
      placeholder: 'symbol',
      explanation: 'The arrow separates the parameter `n` from the result `n * 2`.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line. (Assume the imports are in place.)',
      code: `List<String> heroes = List.of("aria", "zed");
heroes.stream()
        .map(h -> h.toUpperCase())
        .forEach(h -> System.out.println(h));`,
      answers: ['ARIA\nZED'],
      explanation: 'map turns each name into capitals, then forEach prints every result.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: [
        'List<Integer> xp = List.of(10, 20, 30);',
        'int total = xp.stream()',
        '        .filter(n -> n > 10)',
        '        .sum();',
        'System.out.println(total);'
      ],
      bugLine: 3,
      hint: 'A stream of Integer objects needs one more step before it can be summed.',
      explanation: '`sum()` only exists on number streams. Add `.mapToInt(n -> n)` before it.'
    }
  ]
}
