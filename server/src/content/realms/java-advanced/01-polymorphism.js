module.exports = {
  title: 'Shape-Shifters: Polymorphism & Abstract Classes',
  summary: 'One call, many behaviours, and classes that only describe a plan.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: '**Polymorphism** means one call can behave differently depending on the real object behind it. A variable of a parent type can hold any child object, and Java picks the child\'s version of the method while the program runs.'
    },
    {
      type: 'text',
      body: 'An **abstract class** cannot be created with `new`. It can contain **abstract methods**, which have no body and must be written by every concrete child.'
    },
    {
      type: 'code',
      body: `abstract class Monster {
    abstract void attack();
}

class Goblin extends Monster {
    void attack() { System.out.println("stab"); }
}

class Slime extends Monster {
    void attack() { System.out.println("splat"); }
}`
    },
    {
      type: 'code',
      body: `Monster m = new Goblin();
m.attack();   // stab
m = new Slime();
m.attack();   // splat`
    },
    {
      type: 'tip',
      body: 'Use abstract classes when several classes share fields and code, and each one must supply its own version of a few methods.'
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
