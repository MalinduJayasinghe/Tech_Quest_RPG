module.exports = {
  title: 'Guild Contracts: Interfaces',
  summary: 'Promise behaviour with interfaces and implement several at once.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'An **interface** is a contract. It lists methods that a class promises to have, without saying how they work. A class signs the contract with `implements`.'
    },
    {
      type: 'code',
      body: `interface Healer {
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
}`
    },
    {
      type: 'text',
      body: 'A class can extend only one parent but may implement as many interfaces as it likes. Interface methods are `public`, so the implementing methods must be `public` as well. A `default` method gives the interface a ready-made body.'
    },
    {
      type: 'code',
      body: `interface Fighter {
    void fight();
    default void rest() {
        System.out.println("Resting");
    }
}`
    },
    {
      type: 'tip',
      body: 'Program against the interface: a `Healer` variable accepts any class that can heal, so you can swap implementations without touching the rest of the code.'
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
