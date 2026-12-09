module.exports = {
  title: 'The Treasure Vault: ArrayList, HashMap & HashSet',
  summary: 'Store growing lists, key-value pairs and unique items.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'Arrays have a fixed size. The **collections** in `java.util` grow and shrink as you add things. Import them first, for example `import java.util.ArrayList;`.'
    },
    {
      type: 'code',
      body: `ArrayList<String> loot = new ArrayList<>();
loot.add("Sword");
loot.add("Shield");
loot.get(0);          // "Sword"
loot.size();          // 2
loot.remove("Sword");`
    },
    {
      type: 'text',
      body: 'A `HashMap` stores **key-value pairs** and finds a value by its key. Putting the same key again replaces the old value.'
    },
    {
      type: 'code',
      body: `HashMap<String, Integer> gold = new HashMap<>();
gold.put("Aria", 50);
gold.put("Zed", 20);
gold.get("Aria");           // 50
gold.containsKey("Zed");    // true`
    },
    {
      type: 'text',
      body: 'A `HashSet` keeps each item only once. Adding a duplicate does nothing.'
    },
    {
      type: 'tip',
      body: 'Collections hold objects, so write `Integer` instead of `int` inside the angle brackets. Java converts for you (autoboxing).'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which collection stores key-value pairs?',
      options: ['HashMap', 'ArrayList', 'HashSet', 'int[]'],
      answer: 0,
      explanation: 'A `HashMap` maps each key to a value.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? (Assume the java.util imports are in place.)',
      code: `ArrayList<String> loot = new ArrayList<>();
loot.add("Sword");
loot.add("Shield");
loot.add("Potion");
loot.remove("Shield");
System.out.println(loot.size() + " " + loot.get(1));`,
      answers: ['2 Potion'],
      explanation: 'After removing Shield the list is Sword, Potion. Its size is 2 and index 1 is Potion.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print? (Assume the java.util imports are in place.)',
      code: `HashMap<String, Integer> gold = new HashMap<>();
gold.put("Aria", 50);
gold.put("Aria", 80);
gold.put("Zed", 20);
System.out.println(gold.get("Aria") + " " + gold.size());`,
      answers: ['80 2'],
      explanation: 'The second put replaces Aria\'s value with 80. There are two keys in total.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print? (Assume the java.util imports are in place.)',
      code: `HashSet<Integer> ids = new HashSet<>();
ids.add(3);
ids.add(5);
ids.add(3);
System.out.println(ids.size());`,
      answers: ['2'],
      explanation: 'A set keeps only one copy of 3, so it holds two items.'
    },
    {
      id: 'c5',
      type: 'fill_blank',
      prompt: 'Add "Aria" to the list.',
      code: `ArrayList<String> party = new ArrayList<>();
party.___("Aria");`,
      answers: ['add'],
      placeholder: 'method',
      explanation: '`add` appends an item to the end of the list.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: [
        'ArrayList<int> scores = new ArrayList<>();',
        'scores.add(10);',
        'scores.add(20);',
        'System.out.println(scores.size());'
      ],
      bugLine: 0,
      hint: 'Collections cannot hold primitive types directly.',
      explanation: 'Use the wrapper type: `ArrayList<Integer>`.'
    },
    {
      id: 'c7',
      type: 'multiple_choice',
      prompt: 'What is the main advantage of an ArrayList over an array?',
      options: [
        'It can grow and shrink',
        'It is always faster',
        'It can hold mixed types without any rules',
        'It does not need an import'
      ],
      answer: 0,
      explanation: 'An array has a fixed size, while an ArrayList resizes itself as items are added or removed.'
    }
  ]
}
