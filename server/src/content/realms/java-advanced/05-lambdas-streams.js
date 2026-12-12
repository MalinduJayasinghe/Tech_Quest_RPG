module.exports = {
  title: 'Quick Spells: Lambdas & Streams',
  summary: 'Write short inline functions and process lists in a pipeline.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A quick spell is one you can cast in a heartbeat, without a long ritual. A **lambda** is a short, nameless piece of code that you can pass around. **Streams** use lambdas to process lists step by step, like items moving along a conveyor belt.'
    },
    {
      type: 'heading',
      body: 'Lambda basics'
    },
    {
      type: 'text',
      body: 'A lambda has parameters, an arrow `->` and a body. `n -> n * 2` reads as "given `n`, give back `n * 2`".'
    },
    {
      type: 'code',
      body: `Function<Integer, Integer> doubler = n -> n * 2;
System.out.println(doubler.apply(21));`,
      output: '42'
    },
    {
      type: 'list',
      items: [
        '`Function<Integer, Integer>` is a type for "takes an Integer, gives back an Integer".',
        '`n -> n * 2` is the lambda.',
        '`apply(21)` runs it.'
      ]
    },
    {
      type: 'heading',
      body: 'forEach'
    },
    {
      type: 'text',
      body: 'Lists have a `forEach` method that runs a lambda on every item.'
    },
    {
      type: 'code',
      body: `List<String> names = List.of("Ann", "Bob");
names.forEach(n -> System.out.println(n));`,
      output: `Ann
Bob`
    },
    {
      type: 'heading',
      body: 'Streams'
    },
    {
      type: 'text',
      body: 'A **stream** takes the items of a collection through a pipeline of steps. The usual steps are:'
    },
    {
      type: 'list',
      items: [
        '`filter` keeps only the items that pass a test.',
        '`map` changes each item into something else.',
        '`mapToInt` turns items into plain numbers so you can add them up.',
        '`sum` or `count` ends the pipeline and gives a result.'
      ]
    },
    {
      type: 'code',
      body: `List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
int total = nums.stream()
        .filter(n -> n % 2 == 0)
        .mapToInt(n -> n * 10)
        .sum();
System.out.println(total);`,
      output: '120'
    },
    {
      type: 'text',
      body: 'Step by step: `filter` keeps 2, 4 and 6. `mapToInt` turns them into 20, 40 and 60. `sum` adds them up to 120.'
    },
    {
      type: 'code',
      body: `List<String> names = List.of("Ann", "Bob", "Alice", "Zed");
long count = names.stream()
        .filter(n -> n.startsWith("A"))
        .count();
System.out.println(count);`,
      output: '2'
    },
    {
      type: 'heading',
      body: 'Transforming items'
    },
    {
      type: 'code',
      body: `List<String> heroes = List.of("aria", "zed");
heroes.stream()
        .map(h -> h.toUpperCase())
        .forEach(h -> System.out.println(h));`,
      output: `ARIA
ZED`
    },
    {
      type: 'warning',
      body: '`sum()` only exists on streams of plain numbers. A stream of `Integer` objects needs `mapToInt(n -> n)` first.'
    },
    {
      type: 'tip',
      body: 'A stream never changes the original list. It builds a new result from it.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A lambda is a short function written as `parameters -> body`.',
        '`forEach` runs a lambda on every item.',
        'Streams chain `filter`, `map` and a final step such as `sum` or `count`.'
      ]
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
