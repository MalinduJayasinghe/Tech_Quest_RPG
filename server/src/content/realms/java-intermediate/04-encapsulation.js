module.exports = {
  title: 'Guarded Vaults: Encapsulation',
  summary: 'Protect data with private fields, getters and setters.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: 'A treasure vault does not leave its door open. Only the guard decides who may put gold in or take it out. **Encapsulation** is the same idea for code: hide an object\'s data and let other code reach it only through methods.'
    },
    {
      type: 'heading',
      body: 'Private fields, public methods'
    },
    {
      type: 'text',
      body: 'Mark a field `private` so only its own class can touch it. Then add `public` methods that check values before changing anything.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Vault v = new Vault();
        v.deposit(50);
        v.deposit(-20);
        System.out.println(v.getGold());
    }
}

class Vault {
    private int gold;

    public int getGold() {
        return gold;
    }

    public void deposit(int amount) {
        if (amount > 0) {
            gold += amount;
        }
    }
}`,
      output: '50'
    },
    {
      type: 'text',
      body: 'The deposit of 50 is accepted. The deposit of -20 is refused by the `if`, so the gold stays at 50. If `gold` were public, anyone could set it to a nonsense value.'
    },
    {
      type: 'heading',
      body: 'Access modifiers'
    },
    {
      type: 'list',
      items: [
        '`private`: visible only inside the same class.',
        '`public`: visible everywhere.',
        '`protected`: visible in the same package and in subclasses.',
        'No modifier: visible in the same package.'
      ]
    },
    {
      type: 'heading',
      body: 'Getters and setters'
    },
    {
      type: 'text',
      body: 'A **getter** reads a private field, such as `getGold()`. A **setter** changes it, and can refuse bad values. This is the usual way to give controlled access.'
    },
    {
      type: 'heading',
      body: 'Why bother?'
    },
    {
      type: 'list',
      items: [
        'It protects data from invalid values.',
        'You can change how a class works inside without breaking other code.',
        'The public methods show clearly what the class is meant to do.'
      ]
    },
    {
      type: 'heading',
      body: 'static members'
    },
    {
      type: 'text',
      body: 'A `static` member belongs to the **class itself**, not to any single object. Every object shares it.'
    },
    {
      type: 'code',
      body: `public class Main {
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
      output: '3'
    },
    {
      type: 'warning',
      body: 'Reading `vault.gold` from another class when `gold` is private is a compile error. Use the getter `vault.getGold()` instead.'
    },
    {
      type: 'tip',
      body: 'Start by making every field `private`. Open things up only when something really needs it.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'Private fields plus public methods give you control.',
        'Setters can validate values.',
        '`static` members are shared by all objects of the class.'
      ]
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
