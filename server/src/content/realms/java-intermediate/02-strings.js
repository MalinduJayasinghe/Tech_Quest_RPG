module.exports = {
  title: 'Scrolls & Spells: Strings',
  summary: 'Read, slice and compare text with String methods.',
  xpBonus: 30,
  sections: [
    {
      type: 'text',
      body: 'A **String** is a piece of text, like a scroll covered in letters. It is an object, which means it comes with many handy methods built in.'
    },
    {
      type: 'heading',
      body: 'Useful String methods'
    },
    {
      type: 'code',
      body: `String spell = "Fireball";
System.out.println(spell.length());
System.out.println(spell.charAt(0));
System.out.println(spell.substring(0, 4));
System.out.println(spell.indexOf("ball"));
System.out.println(spell.toUpperCase());
System.out.println(spell.contains("ire"));`,
      output: `8
F
Fire
4
FIREBALL
true`
    },
    {
      type: 'list',
      items: [
        '`length()` counts the characters.',
        '`charAt(0)` gives the character at an index.',
        '`substring(0, 4)` cuts out a piece of the text.',
        '`indexOf("ball")` tells you where a piece of text starts, or `-1` if it is not there.',
        '`toUpperCase()` and `toLowerCase()` change the letter case.',
        '`contains("ire")` checks whether some text appears inside.'
      ]
    },
    {
      type: 'heading',
      body: 'Positions start at 0'
    },
    {
      type: 'text',
      body: `Just like arrays, the characters of a String are numbered from 0. In \`"Fireball"\`, \`F\` is at 0, \`i\` is at 1, and so on.

\`substring(0, 4)\` starts at index 0 and stops **before** index 4, which is why the result is \`Fire\`.`
    },
    {
      type: 'heading',
      body: 'Strings never change'
    },
    {
      type: 'text',
      body: 'A String is **immutable**: its text can never be changed. Methods like `toUpperCase()` do not change the original. They hand you back a **new** String, so you must save it if you want to keep it.'
    },
    {
      type: 'code',
      body: `String s = "hi";
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);`,
      output: `hi
HI`
    },
    {
      type: 'heading',
      body: 'Comparing strings'
    },
    {
      type: 'text',
      body: 'Use `equals()` to compare the text inside two Strings. The `==` operator checks something different: whether both variables point at the very same object.'
    },
    {
      type: 'code',
      body: `String a = "orc";
String b = new String("orc");
System.out.println(a == b);
System.out.println(a.equals(b));`,
      output: `false
true`
    },
    {
      type: 'tip',
      body: 'Use `equalsIgnoreCase` when capital letters should not matter, for example `"Aria".equalsIgnoreCase("ARIA")`.'
    },
    {
      type: 'heading',
      body: 'Joining and cleaning'
    },
    {
      type: 'code',
      body: `String first = "Dragon";
String second = "Slayer";
System.out.println(first + " " + second);
System.out.println("a-b-c".replace("-", "+"));
System.out.println("  hello  ".trim());`,
      output: `Dragon Slayer
a+b+c
hello`
    },
    {
      type: 'text',
      body: '`replace` swaps one piece of text for another, and `trim` removes spaces from both ends.'
    },
    {
      type: 'warning',
      body: 'Calling a method on a String that is `null` (no text at all) crashes the program with a `NullPointerException`. Check for `null` first when a String might be missing.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Strings have helpful methods such as `length`, `charAt`, `substring` and `indexOf`.',
        'Strings are immutable, so methods return new Strings.',
        'Compare text with `equals`, not `==`.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which one compares the text inside two strings?',
      options: ['==', 'equals()', '=', 'compare'],
      answer: 1,
      explanation: '`a.equals(b)` compares the characters. `==` compares object identity.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `String name = "Merlin";
System.out.println(name.length());`,
      answers: ['6'],
      explanation: '"Merlin" has six characters.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `String s = "Fireball";
System.out.println(s.substring(0, 4));`,
      answers: ['Fire'],
      explanation: '`substring(0, 4)` takes the characters from index 0 up to, but not including, index 4.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `String s = "hi";
s.toUpperCase();
System.out.println(s);`,
      answers: ['hi'],
      explanation: 'Strings are immutable. `toUpperCase()` returned a new string that was never stored.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `String s = "dragon";
System.out.println(s.charAt(2) + " " + s.indexOf("on"));`,
      answers: ['a 4'],
      explanation: 'The character at index 2 is a, and "on" starts at index 4.'
    },
    {
      id: 'c6',
      type: 'fill_blank',
      prompt: 'Turn the name into capital letters.',
      code: `String shout = name.___();`,
      answers: ['toUpperCase'],
      placeholder: 'method name',
      explanation: '`toUpperCase()` returns the text in capital letters.'
    },
    {
      id: 'c7',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: both strings hold the same text, but the message never prints. Tap the buggy line.',
      lines: ['String a = "orc";', 'String b = new String("orc");', 'if (a == b) {', '    System.out.println("same text");', '}'],
      bugLine: 2,
      hint: 'How should you compare the text inside strings?',
      explanation: '`==` compares objects, and `b` is a separate object. Use `a.equals(b)` to compare the text.'
    }
  ]
}
