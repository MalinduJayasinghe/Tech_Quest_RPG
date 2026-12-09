module.exports = {
  title: 'Guarded Vaults: Encapsulation',
  summary: 'Protect data with private fields, getters and setters.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: '**Encapsulation** means hiding an object\'s data and letting other code reach it only through methods. Mark fields `private` and add `public` methods that check what goes in.'
    },
    {
      type: 'code',
      body: `class Vault {
    private int gold;

    public int getGold() {
        return gold;
    }

    public void deposit(int amount) {
        if (amount > 0) {
            gold += amount;
        }
    }
}`
    },
    {
      type: 'text',
      body: 'Access modifiers control who can see a member: `private` (only this class), `public` (everyone), `protected` (same package and subclasses) and no modifier (same package).'
    },
    {
      type: 'text',
      body: 'A `static` member belongs to the class itself instead of to each object, so every object shares it.'
    },
    {
      type: 'code',
      body: `class Orc {
    static int count = 0;
    Orc() {
        count++;
    }
}`
    },
    {
      type: 'tip',
      body: 'Start with `private` for every field and open things up only when something really needs it.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which modifier makes a field visible only inside its own class?',
      options: ['private', 'public', 'static', 'final'],
      answer: 0,
      explanation: '`private` members can only be used by code inside the same class.'
    },
    {
      id: 'c2',
      type: 'fill_blank',
      prompt: 'Hide the field from other classes.',
      code: `___ int gold;`,
      answers: ['private'],
      placeholder: 'modifier',
      explanation: 'A `private` field can only be reached through the class\'s own methods.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        Vault v = new Vault();
        v.deposit(50);
        v.deposit(-20);
        System.out.println(v.getGold());
    }
}

class Vault {
    private int gold;

    int getGold() {
        return gold;
    }

    void deposit(int amount) {
        if (amount > 0) {
            gold += amount;
        }
    }
}`,
      answers: ['50'],
      explanation: 'The deposit of 50 is accepted. The deposit of -20 fails the check and is ignored.'
    },
    {
      id: 'c4',
      type: 'multiple_choice',
      prompt: 'Why use a setter instead of a public field?',
      options: [
        'The setter can check the value before storing it',
        'Setters run faster than fields',
        'Public fields do not compile',
        'Setters let you skip the data type'
      ],
      answer: 0,
      explanation: 'A method can reject bad values such as a negative amount. A public field cannot protect itself.'
    },
    {
      id: 'c5',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        new Orc();
        new Orc();
        new Orc();
        System.out.println(Orc.count);
    }
}

class Orc {
    static int count = 0;
    Orc() {
        count++;
    }
}`,
      answers: ['3'],
      explanation: '`count` is static, so all three Orc objects share one counter and it reaches 3.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: Vault is written correctly, but this code in another class does not compile. Tap the buggy line.',
      lines: ['class Vault {', '    private int gold = 10;', '}', 'Vault v = new Vault();', 'System.out.println(v.gold);'],
      bugLine: 4,
      hint: 'Can code outside Vault read a private field?',
      explanation: '`gold` is private, so only Vault can read it. Add a public `getGold()` method and call that.'
    }
  ]
}
