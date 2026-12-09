module.exports = {
  title: 'Scrolls & Spells: Strings',
  summary: 'Read, slice and compare text with String methods.',
  xpBonus: 30,
  sections: [
    {
      type: 'text',
      body: 'A `String` is an object that holds text. It comes with many useful methods.'
    },
    {
      type: 'code',
      body: `String spell = "Fireball";
spell.length();          // 8
spell.charAt(0);         // 'F'
spell.substring(0, 4);   // "Fire"
spell.toUpperCase();     // "FIREBALL"
spell.indexOf("ball");   // 4`
    },
    {
      type: 'text',
      body: 'Strings are **immutable**: a method never changes the original, it returns a new string. Save the result if you want to keep it.'
    },
    {
      type: 'code',
      body: `String s = "hi";
s.toUpperCase();        // result thrown away, s is still "hi"
s = s.toUpperCase();    // now s is "HI"`
    },
    {
      type: 'tip',
      body: 'Compare text with `equals()`, not `==`. The `==` operator checks whether two variables point to the same object, not whether the text matches.'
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
