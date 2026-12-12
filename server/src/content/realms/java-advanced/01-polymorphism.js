module.exports = {
  title: 'Shape-Shifters: Polymorphism & Abstract Classes',
  summary: 'One call, many behaviours, and classes that only describe a plan.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A shape-shifter can look like many creatures, yet it always answers to the same call. **Polymorphism** ("many forms") is the same idea in Java: you give an order to a general type, and each real object responds in its own way.'
    },
    {
      type: 'heading',
      body: 'A parent type can hold any child'
    },
    {
      type: 'text',
      body: 'A variable of a parent type, such as `Monster`, can hold any child object, such as a `Goblin` or a `Slime`. When you call a method, Java runs the version that belongs to the **real** object at that moment.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Monster m = new Goblin();
        m.attack();
        m = new Slime();
        m.attack();
    }
}

abstract class Monster {
    abstract void attack();
}

class Goblin extends Monster {
    void attack() {
        System.out.println("stab");
    }
}

class Slime extends Monster {
    void attack() {
        System.out.println("splat");
    }
}`,
      output: `stab
splat`
    },
    {
      type: 'text',
      body: 'The same variable `m` first holds a Goblin and then a Slime. The call `m.attack()` is identical both times, yet it does a different thing.'
    },
    {
      type: 'heading',
      body: 'Abstract classes'
    },
    {
      type: 'text',
      body: `Sometimes a parent class is only a plan. You never want to create a plain "Monster", only specific ones. Mark the class \`abstract\` to say it cannot be created with \`new\`.

An **abstract method** has no body. Every concrete child must write its own version.`
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Monster[] party = { new Goblin(), new Slime(), new Goblin() };
        for (Monster m : party) {
            m.attack();
        }
    }
}

abstract class Monster {
    abstract void attack();
}

class Goblin extends Monster {
    void attack() {
        System.out.println("stab");
    }
}

class Slime extends Monster {
    void attack() {
        System.out.println("splat");
    }
}`,
      output: `stab
splat
stab`
    },
    {
      type: 'list',
      items: [
        'The array type is `Monster`, but each element is really a Goblin or a Slime.',
        '`m.attack()` runs the Goblin\'s or the Slime\'s version, depending on the object.',
        'The loop does not need to know which kind of monster it is dealing with.'
      ]
    },
    {
      type: 'heading',
      body: 'Why this is powerful'
    },
    {
      type: 'list',
      items: [
        'You write the loop once and it works for every future Monster too.',
        'Adding a new monster means adding a class, not changing the old code.',
        'Abstract methods guarantee that every monster really can `attack()`.'
      ]
    },
    {
      type: 'warning',
      body: 'An abstract class cannot be created with `new`. `new Monster()` is a compile error. A child class that forgets to write an abstract method is also a compile error, unless that child is abstract too.'
    },
    {
      type: 'tip',
      body: 'An abstract class can still have normal fields, constructors and methods. Use it to share common code between related classes.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Polymorphism lets one call behave differently for different objects.',
        '`abstract` classes cannot be created directly.',
        'Abstract methods have no body and must be written by every concrete child.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'What can you NOT do with an abstract class?',
      options: [
        'Create an object of it with new',
        'Extend it',
        'Give it fields',
        'Give it constructors'
      ],
      answer: 0,
      explanation: 'An abstract class is only a plan. You create objects of its concrete children instead.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `public class Main {
    public static void main(String[] args) {
        Monster[] party = { new Goblin(), new Slime(), new Goblin() };
        for (Monster m : party) {
            m.attack();
        }
    }
}

abstract class Monster {
    abstract void attack();
}

class Goblin extends Monster {
    void attack() {
        System.out.println("stab");
    }
}

class Slime extends Monster {
    void attack() {
        System.out.println("splat");
    }
}`,
      answers: ['stab\nsplat\nstab'],
      explanation: 'Each element runs the attack() of its real class, even though the array type is Monster.'
    },
    {
      id: 'c3',
      type: 'fill_blank',
      prompt: 'Declare a method with no body that every child class must write.',
      code: `abstract class Shape {
    ___ double area();
}`,
      answers: ['abstract'],
      placeholder: 'modifier',
      explanation: 'An `abstract` method has a header but no body.'
    },
    {
      id: 'c4',
      type: 'multiple_choice',
      prompt: 'Monster is abstract. Goblin and Slime both extend it. Which line is valid?',
      options: [
        'Monster m = new Goblin();',
        'Monster m = new Monster();',
        'Goblin g = new Slime();',
        'Goblin g = new Monster();'
      ],
      answer: 0,
      explanation: 'A parent-type variable can hold a child object. Monster is abstract, so `new Monster()` is not allowed, and Slime is not a Goblin.'
    },
    {
      id: 'c5',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: ['abstract class Shape {', '    abstract double area();', '}', 'class Square extends Shape {', '    double side = 2;', '}'],
      bugLine: 3,
      hint: 'Square promised something it never delivered.',
      explanation: 'Square extends Shape but does not write `area()`, so the compiler rejects the class declaration. Add the method or make Square abstract too.'
    },
    {
      id: 'c6',
      type: 'order_lines',
      prompt: 'Arrange an abstract class with one abstract method.',
      lines: ['abstract class Shape {', '    abstract double area();', '}'],
      explanation: 'The class header opens the block, the abstract method sits inside with no body, and the brace closes it.'
    }
  ]
}
