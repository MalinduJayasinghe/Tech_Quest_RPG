module.exports = {
  title: 'Bloodlines: Inheritance',
  summary: 'Reuse and extend a class with extends, super and overriding.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: 'Heroes inherit traits from their family. In Java a class can **inherit** the fields and methods of another class and then add or change things. This saves you from writing the same code twice.'
    },
    {
      type: 'heading',
      body: 'extends'
    },
    {
      type: 'text',
      body: 'The child class (the **subclass**) uses `extends` to name its parent (the **superclass**). Here a `Dragon` is a special kind of `Monster`.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Dragon d = new Dragon("Ember");
        d.attack();
    }
}

class Monster {
    String name;
    Monster(String name) {
        this.name = name;
    }
    void attack() {
        System.out.println(name + " attacks");
    }
}

class Dragon extends Monster {
    Dragon(String name) {
        super(name);
    }
    @Override
    void attack() {
        System.out.println(name + " breathes fire");
    }
}`,
      output: 'Ember breathes fire'
    },
    {
      type: 'list',
      items: [
        '`class Dragon extends Monster` makes Dragon inherit everything non-private from Monster.',
        '`super(name)` calls the parent\'s constructor. The parent part of the object must be built first.',
        '**Overriding** means the child writes its own version of a parent method, with the same name and parameters.',
        '`@Override` asks the compiler to check that you really are overriding something.'
      ]
    },
    {
      type: 'heading',
      body: 'Inheriting without overriding'
    },
    {
      type: 'text',
      body: 'A child keeps every parent method it does not override, and it can add new ones. Here `Dragon` uses the parent\'s `attack()` and adds `fly()`.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Dragon d = new Dragon("Ember");
        d.attack();
        d.fly();
    }
}

class Monster {
    String name;
    Monster(String name) {
        this.name = name;
    }
    void attack() {
        System.out.println(name + " attacks");
    }
}

class Dragon extends Monster {
    Dragon(String name) {
        super(name);
    }
    void fly() {
        System.out.println(name + " flies");
    }
}`,
      output: `Ember attacks
Ember flies`
    },
    {
      type: 'heading',
      body: 'Good to know'
    },
    {
      type: 'list',
      items: [
        'A class can extend **only one** parent.',
        'Private members are not directly available to a child.',
        'Constructors are not inherited. A child must call `super(...)` itself.',
        'Every class in Java secretly inherits from a class called `Object`.'
      ]
    },
    {
      type: 'warning',
      body: 'If the parent has no constructor without parameters, every child constructor must call `super(...)` with the right arguments on its first line. Otherwise the code does not compile.'
    },
    {
      type: 'tip',
      body: 'Use inheritance for "is a" relationships: a Dragon **is a** Monster. For "has a" relationships, such as a Hero having a Sword, use a field instead.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        '`extends` makes a subclass.',
        '`super(...)` calls the parent constructor.',
        'Overriding replaces a parent method with a new version.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which keyword makes one class inherit from another?',
      options: ['extends', 'implements', 'inherits', 'super'],
      answer: 0,
      explanation: '`class Dragon extends Monster` makes Dragon a child of Monster.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        Dragon d = new Dragon("Ember");
        d.attack();
    }
}

class Monster {
    String name;
    Monster(String name) {
        this.name = name;
    }
    void attack() {
        System.out.println(name + " attacks");
    }
}

class Dragon extends Monster {
    Dragon(String name) {
        super(name);
    }
    @Override
    void attack() {
        System.out.println(name + " breathes fire");
    }
}`,
      answers: ['Ember breathes fire'],
      explanation: 'Dragon overrides attack(), so its own version runs instead of the parent\'s.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'Dragon does not override attack() here. What does this code print? Write each line of output on its own line.',
      code: `public class Main {
    public static void main(String[] args) {
        Dragon d = new Dragon("Ember");
        d.attack();
        d.fly();
    }
}

class Monster {
    String name;
    Monster(String name) {
        this.name = name;
    }
    void attack() {
        System.out.println(name + " attacks");
    }
}

class Dragon extends Monster {
    Dragon(String name) {
        super(name);
    }
    void fly() {
        System.out.println(name + " flies");
    }
}`,
      answers: ['Ember attacks\nEmber flies'],
      explanation: 'attack() is inherited from Monster unchanged. fly() is new in Dragon.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Make Dragon inherit from Monster.',
      code: `class Dragon ___ Monster {
}`,
      answers: ['extends'],
      placeholder: 'keyword',
      explanation: '`extends` names the parent class.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'What does `super(name)` do inside a child constructor?',
      options: [
        'Calls the parent class constructor',
        'Creates a second object',
        'Deletes the parent class',
        'Overrides a method'
      ],
      answer: 0,
      explanation: 'The parent part of the object must be built first, and `super(...)` does that.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: ['class Monster {', '    Monster(String name) { }', '}', 'class Troll extends Monster {', '    Troll() { }', '}'],
      bugLine: 4,
      hint: 'What does a child constructor call automatically when you do not write super(...)?',
      explanation: 'Monster only has a constructor that needs a name, so Troll must call `super("Troll")` on its first line.'
    }
  ]
}
