module.exports = {
  title: 'Hero Forge: Classes & Objects',
  summary: 'Build your own types with fields, constructors and methods.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: 'A **class** is a blueprint. An **object** is one thing built from that blueprint with `new`. Fields store the data, methods describe what the object can do, and the **constructor** sets up a new object.'
    },
    {
      type: 'code',
      body: `class Hero {
    String name;
    int hp;

    Hero(String name, int hp) {
        this.name = name;
        this.hp = hp;
    }

    void shout() {
        System.out.println(name + " has " + hp + " HP");
    }
}`
    },
    {
      type: 'text',
      body: 'A constructor has the same name as the class and no return type. Inside it, `this` means the object being built, which lets `this.hp = hp` tell the field apart from the parameter.'
    },
    {
      type: 'code',
      body: `Hero aria = new Hero("Aria", 30);
aria.shout();   // Aria has 30 HP`
    },
    {
      type: 'tip',
      body: 'Every `new` makes a separate object with its own copy of the fields. Changing one hero never changes another.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'How are a class and an object related?',
      options: [
        'A class is a blueprint, an object is one thing built from it',
        'An object is a blueprint, a class is one copy of it',
        'They are two names for the same thing',
        'A class is a method inside an object'
      ],
      answer: 0,
      explanation: 'The class describes the shape. Each `new` creates an object that follows that shape.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? (Main comes first so the program starts there.)',
      code: `public class Main {
    public static void main(String[] args) {
        Hero h = new Hero("Aria", 30);
        h.hp = h.hp - 5;
        System.out.println(h.name + " " + h.hp);
    }
}

class Hero {
    String name;
    int hp;
    Hero(String name, int hp) {
        this.name = name;
        this.hp = hp;
    }
}`,
      answers: ['Aria 25'],
      explanation: 'The constructor sets hp to 30, then the code subtracts 5.'
    },
    {
      id: 'c3',
      type: 'fill_blank',
      prompt: 'Create a new Hero object.',
      code: `Hero h = ___ Hero("Zed", 20);`,
      answers: ['new'],
      placeholder: 'keyword',
      explanation: '`new` calls the constructor and builds the object.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        Hero a = new Hero(10);
        Hero b = new Hero(10);
        a.hp = 99;
        System.out.println(a.hp + " " + b.hp);
    }
}

class Hero {
    int hp;
    Hero(int hp) {
        this.hp = hp;
    }
}`,
      answers: ['99 10'],
      explanation: 'a and b are separate objects. Changing a.hp does not touch b.hp.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'What does `this` refer to inside a constructor?',
      options: ['The object being created', 'The class itself', 'The previous object', 'The main method'],
      answer: 0,
      explanation: '`this` is the current object, so `this.hp` is that object\'s own hp field.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: every new Hero ends up with 0 HP. Tap the buggy line.',
      lines: ['class Hero {', '    int hp;', '    Hero(int hp) {', '        hp = hp;', '    }', '}'],
      bugLine: 3,
      hint: 'Which hp is being assigned to which hp?',
      explanation: '`hp = hp` assigns the parameter to itself and leaves the field untouched. Write `this.hp = hp;`.'
    },
    {
      id: 'c7',
      type: 'order_lines',
      prompt: 'Arrange a constructor that stores the name.',
      lines: ['Hero(String name) {', '    this.name = name;', '}'],
      explanation: 'The header comes first, the assignment goes inside the braces, and the closing brace ends the constructor.'
    }
  ]
}
