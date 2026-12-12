module.exports = {
  title: 'Hero Forge: Classes & Objects',
  summary: 'Build your own types with fields, constructors and methods.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: 'A blacksmith uses one blueprint to forge many swords. In Java a **class** is the blueprint, and an **object** is one thing forged from it. Classes let you create your own types, like a `Hero`, with their own data and actions.'
    },
    {
      type: 'heading',
      body: 'Class and object'
    },
    {
      type: 'list',
      items: [
        'A **class** describes what something has and can do.',
        'An **object** is one real thing built from the class with `new`.',
        'One class can build as many objects as you need.'
      ]
    },
    {
      type: 'heading',
      body: 'A Hero class'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Hero aria = new Hero("Aria", 30);
        aria.shout();
    }
}

class Hero {
    String name;
    int hp;

    Hero(String name, int hp) {
        this.name = name;
        this.hp = hp;
    }

    void shout() {
        System.out.println(name + " has " + hp + " HP");
    }
}`,
      output: 'Aria has 30 HP'
    },
    {
      type: 'list',
      items: [
        '**Fields** (`name` and `hp`) are variables that belong to each object.',
        'The **constructor** `Hero(String name, int hp)` runs when you use `new`. It has the same name as the class and no return type.',
        '`this` means "the object being built", so `this.hp = hp` copies the parameter into the field.',
        'A **method** like `shout()` describes something the object can do.'
      ]
    },
    {
      type: 'heading',
      body: 'Many objects, one class'
    },
    {
      type: 'text',
      body: 'Every `new` builds a separate object with its own copy of the fields. Use the dot `.` to reach the fields and methods of a particular object.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Hero a = new Hero("Aria", 30);
        Hero b = new Hero("Zed", 20);
        a.hp = a.hp - 5;
        System.out.println(a.name + " " + a.hp);
        System.out.println(b.name + " " + b.hp);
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
      output: `Aria 25
Zed 20`
    },
    {
      type: 'text',
      body: 'Changing `a.hp` does not touch `b.hp`, because they are two different objects.'
    },
    {
      type: 'warning',
      body: 'Writing `hp = hp;` inside a constructor does nothing useful. Java sees two names that both mean the parameter. Write `this.hp = hp;` to store the value in the field.'
    },
    {
      type: 'tip',
      body: 'In a real project each class usually lives in its own file. These lessons show them together so the whole program fits on one screen.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A class is a blueprint, an object is one thing built from it.',
        'Fields store data, methods describe actions.',
        'The constructor sets up a new object.',
        '`this` refers to the current object.'
      ]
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
