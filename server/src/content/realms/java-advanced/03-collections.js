module.exports = {
  title: 'The Treasure Vault: ArrayList, HashMap & HashSet',
  summary: 'Store growing lists, key-value pairs and unique items.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'An array has a fixed number of slots, like a chest that can never grow. Java\'s **collections** are magic chests that stretch and shrink as you add and remove things. They live in the `java.util` package, so you import them first, for example `import java.util.ArrayList;`.'
    },
    {
      type: 'heading',
      body: 'ArrayList: a growing list'
    },
    {
      type: 'code',
      body: `ArrayList<String> loot = new ArrayList<>();
loot.add("Sword");
loot.add("Shield");
loot.add("Potion");
System.out.println(loot.get(0));
System.out.println(loot.size());
loot.remove("Shield");
System.out.println(loot);`,
      output: `Sword
3
[Sword, Potion]`
    },
    {
      type: 'list',
      items: [
        '`<String>` says what kind of items the list holds.',
        '`add` puts an item at the end, `get(0)` reads by index, and `size()` counts the items.',
        '`remove` takes an item out, and the items after it move down.'
      ]
    },
    {
      type: 'heading',
      body: 'HashMap: key and value pairs'
    },
    {
      type: 'text',
      body: 'A `HashMap` is like a notebook where you look things up by name. Each **key** points to one **value**. Putting the same key again replaces the old value.'
    },
    {
      type: 'code',
      body: `HashMap<String, Integer> gold = new HashMap<>();
gold.put("Aria", 50);
gold.put("Zed", 20);
gold.put("Aria", 80);
System.out.println(gold.get("Aria"));
System.out.println(gold.containsKey("Zed"));
System.out.println(gold.size());`,
      output: `80
true
2`
    },
    {
      type: 'heading',
      body: 'HashSet: only unique items'
    },
    {
      type: 'text',
      body: 'A `HashSet` keeps each item only once. Adding a duplicate does nothing, which makes it perfect for checking "have I seen this before?".'
    },
    {
      type: 'code',
      body: `HashSet<Integer> ids = new HashSet<>();
ids.add(3);
ids.add(5);
ids.add(3);
System.out.println(ids.size());
System.out.println(ids.contains(5));`,
      output: `2
true`
    },
    {
      type: 'heading',
      body: 'Visiting every item'
    },
    {
      type: 'code',
      body: `ArrayList<String> party = new ArrayList<>();
party.add("Aria");
party.add("Zed");
for (String member : party) {
    System.out.println("Hello, " + member);
}`,
      output: `Hello, Aria
Hello, Zed`
    },
    {
      type: 'heading',
      body: 'Which one should I use?'
    },
    {
      type: 'list',
      items: [
        'Use an **ArrayList** for an ordered list you read by position.',
        'Use a **HashMap** to look up a value by a key.',
        'Use a **HashSet** when duplicates must not exist.'
      ]
    },
    {
      type: 'warning',
      body: 'Collections hold objects, so `ArrayList<int>` does not compile. Use the wrapper class `ArrayList<Integer>`. Java converts between `int` and `Integer` for you.'
    },
    {
      type: 'tip',
      body: '`System.out.println(list)` prints a whole list in square brackets, which is handy for checking what is inside.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Collections grow and shrink, unlike arrays.',
        '`ArrayList` is a list, `HashMap` stores pairs, and `HashSet` stores unique items.',
        'Use `Integer`, `Double` and so on inside the angle brackets.'
      ]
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
