module.exports = {
  title: 'Bloodlines: Inheritance',
  summary: 'Reuse and extend a class with extends, super and overriding.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: '**Inheritance** lets a class reuse another class\'s fields and methods. The child class uses `extends` to name its parent. A class can extend only one parent.'
    },
    {
      type: 'code',
      body: `class Monster {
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
}`
    },
    {
      type: 'text',
      body: '`super(name)` calls the parent\'s constructor, which must run first. **Overriding** means the child writes its own version of a parent method with the same name and parameters. `@Override` asks the compiler to check that you really did override something.'
    },
    {
      type: 'tip',
      body: 'If the parent has no constructor without parameters, every child constructor must call `super(...)` with the right arguments on its first line.'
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
