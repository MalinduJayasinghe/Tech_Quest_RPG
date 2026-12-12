module.exports = {
  title: 'Guild Contracts: Interfaces',
  summary: 'Promise behaviour with interfaces and implement several at once.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'Adventurers join a guild by signing a contract. The contract does not say **how** to do the work, only **what** you promise to do. A Java **interface** is that contract: it lists methods a class promises to have.'
    },
    {
      type: 'heading',
      body: 'A first interface'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Healer h = new Cleric();
        h.heal(7);
    }
}

interface Healer {
    void heal(int amount);
}

class Cleric implements Healer {
    public void heal(int amount) {
        System.out.println("Healed " + amount);
    }
}`,
      output: 'Healed 7'
    },
    {
      type: 'list',
      items: [
        '`interface Healer` lists the method `heal`, with no body.',
        '`class Cleric implements Healer` signs the contract, so Cleric must write `heal`.',
        'A `Healer` variable can hold any object whose class implements `Healer`.'
      ]
    },
    {
      type: 'heading',
      body: 'Many contracts at once'
    },
    {
      type: 'text',
      body: 'A class can extend only one parent, but it can implement as many interfaces as it needs. Separate them with commas.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Phoenix p = new Phoenix();
        p.heal(5);
        p.fly();
    }
}

interface Healer {
    void heal(int amount);
}

interface Flyer {
    void fly();
}

class Phoenix implements Healer, Flyer {
    public void heal(int amount) {
        System.out.println("Healed " + amount);
    }

    public void fly() {
        System.out.println("Whoosh");
    }
}`,
      output: `Healed 5
Whoosh`
    },
    {
      type: 'heading',
      body: 'Default methods'
    },
    {
      type: 'text',
      body: 'An interface can give a ready-made body to a method with the keyword `default`. Classes get it for free and may override it.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Hero h = new Hero();
        h.rest();
        h.fight();
    }
}

interface Fighter {
    void fight();
    default void rest() {
        System.out.println("Resting");
    }
}

class Hero implements Fighter {
    public void fight() {
        System.out.println("Fighting");
    }
}`,
      output: `Resting
Fighting`
    },
    {
      type: 'heading',
      body: 'Interface or abstract class?'
    },
    {
      type: 'list',
      items: [
        'Use an **interface** to describe what something can do. Unrelated classes can share one.',
        'Use an **abstract class** to share fields and code between closely related classes.',
        'A class can implement many interfaces but extend only one class.'
      ]
    },
    {
      type: 'warning',
      body: 'Methods in an interface are `public`, so the method that implements one must be `public` too. Writing `void heal()` without `public` is a compile error.'
    },
    {
      type: 'tip',
      body: 'Program against the interface. A method that takes a `Healer` works with every present and future healer.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'An interface is a contract of methods.',
        '`implements` signs the contract.',
        'Classes can implement several interfaces.',
        '`default` methods give an interface a ready-made body.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which keyword makes a class promise to follow an interface?',
      options: ['implements', 'extends', 'interface', 'contract'],
      answer: 0,
      explanation: '`class Cleric implements Healer` signs the contract.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        Healer h = new Cleric();
        h.heal(7);
    }
}

interface Healer {
    void heal(int amount);
}

class Cleric implements Healer {
    public void heal(int amount) {
        System.out.println("Healed " + amount);
    }
}`,
      answers: ['Healed 7'],
      explanation: 'The variable has the interface type, but the Cleric\'s own heal() runs.'
    },
    {
      id: 'c3',
      type: 'multiple_choice',
      prompt: 'How many interfaces can one class implement?',
      options: ['As many as it needs', 'Only one', 'Exactly two', 'None, only abstract classes can'],
      answer: 0,
      explanation: 'Unlike classes, which have a single parent, a class may implement any number of interfaces.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Make Phoenix follow both contracts.',
      code: `class Phoenix ___ Healer, Flyer {
}`,
      answers: ['implements'],
      placeholder: 'keyword',
      explanation: 'List every interface after `implements`, separated by commas.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `public class Main {
    public static void main(String[] args) {
        Hero h = new Hero();
        h.rest();
        h.fight();
    }
}

interface Fighter {
    void fight();
    default void rest() {
        System.out.println("Resting");
    }
}

class Hero implements Fighter {
    public void fight() {
        System.out.println("Fighting");
    }
}`,
      answers: ['Resting\nFighting'],
      explanation: 'Hero inherits the default rest() from the interface and supplies its own fight().'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: this does not compile. Tap the buggy line.',
      lines: [
        'interface Healer {',
        '    void heal();',
        '}',
        'class Cleric implements Healer {',
        '    void heal() {',
        '        System.out.println("Healed");',
        '    }',
        '}'
      ],
      bugLine: 4,
      hint: 'Interface methods are public. What about the method that implements one?',
      explanation: 'An implementing method cannot be less visible than the interface method. Write `public void heal()`.'
    }
  ]
}
