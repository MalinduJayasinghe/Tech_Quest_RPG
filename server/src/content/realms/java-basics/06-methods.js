module.exports = {
  title: 'Spellbook: Methods',
  summary: 'Package code into reusable, named actions.',
  sections: [
    {
      type: 'text',
      body: 'A wizard does not learn a spell again every time. They write it in a spellbook and cast it whenever it is needed. A **method** is a spell: a named block of code that you can run whenever you like.'
    },
    {
      type: 'heading',
      body: 'Why use methods?'
    },
    {
      type: 'list',
      items: [
        '**Reuse**: write the code once and use it many times.',
        '**Organise**: small named pieces are easier to read than one huge block.',
        '**Fix once**: change the method and every place that uses it gets the fix.'
      ]
    },
    {
      type: 'heading',
      body: 'The parts of a method'
    },
    {
      type: 'code',
      body: `public static int damage(int power, int bonus) {
    return power + bonus;
}`
    },
    {
      type: 'list',
      items: [
        '`public static` can be copied for now. You will learn what they mean in the classes lessons.',
        '`int` is the **return type**: the kind of value the method gives back.',
        '`damage` is the **name** of the method.',
        '`(int power, int bonus)` are the **parameters**: the inputs the method needs.',
        '`return` sends the result back and ends the method.'
      ]
    },
    {
      type: 'heading',
      body: 'Calling a method'
    },
    {
      type: 'text',
      body: 'To run a method you **call** it: write its name and give values in brackets. Those values are the **arguments**, and they are matched to the parameters in order.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static int damage(int power, int bonus) {
        return power + bonus;
    }

    public static void main(String[] args) {
        int hit = damage(10, 5);
        System.out.println(hit);
    }
}`,
      output: '15'
    },
    {
      type: 'text',
      body: 'Here `power` becomes `10` and `bonus` becomes `5`. The method returns `15`, which is stored in `hit`.'
    },
    {
      type: 'heading',
      body: 'Methods that return nothing'
    },
    {
      type: 'text',
      body: 'Use `void` as the return type when a method only does something, such as printing, and has nothing to give back.'
    },
    {
      type: 'code',
      body: `public class Main {
    static void greet(String name) {
        System.out.println("Welcome, " + name + "!");
    }

    public static void main(String[] args) {
        greet("Aria");
    }
}`,
      output: 'Welcome, Aria!'
    },
    {
      type: 'heading',
      body: 'Scope'
    },
    {
      type: 'text',
      body: 'A variable created inside a method only exists inside that method. This is called **scope**. Code outside the method cannot see it.'
    },
    {
      type: 'warning',
      body: 'If a method has a return type like `int`, every path through it must end with a `return`. A missing `return` is a compile error.'
    },
    {
      type: 'tip',
      body: 'Name methods with verbs, such as `calculateDamage` or `printScore`. Clear names make your code read like a story.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A method is a named block of code you can call again and again.',
        'Parameters are inputs and the return value is the output.',
        '`void` means the method gives nothing back.',
        'Variables inside a method stay inside that method.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which return type does a method use when it returns nothing?',
      options: ['null', 'void', 'empty', 'int'],
      answer: 1,
      explanation: '`void` means the method does its work but gives no value back.'
    },
    {
      id: 'c2',
      type: 'fill_blank',
      prompt: 'Fill in the return type so the method returns a whole number.',
      code: `public static ___ square(int x) {
    return x * x;
}`,
      answers: ['int'],
      placeholder: 'return type',
      explanation: '`x * x` is an `int`, so the method must be declared to return an `int`.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this program print?',
      code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
    }
}`,
      answers: ['5'],
      explanation: '`add(2, 3)` returns 5, and `println` prints that value.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this program print? Write each line of output on its own line.',
      code: `public class Main {
    static void greet(String name) {
        System.out.println("Hi " + name);
    }

    public static void main(String[] args) {
        greet("Aria");
        greet("Bo");
    }
}`,
      answers: ['Hi Aria\nHi Bo'],
      explanation: 'The same method runs twice with different arguments, so it prints two greetings.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'What happens if a method declared to return int has no return statement?',
      options: ['It returns 0', 'A compile error', 'It returns null', 'It becomes void'],
      answer: 1,
      explanation: 'The compiler reports a "missing return statement" error. Only `void` methods may skip `return`.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: the method is correct, but one line misuses it. Tap the buggy line.',
      lines: ['static int add(int a, int b) {', '    return a + b;', '}', 'int sum = add(2);'],
      bugLine: 3,
      hint: 'Compare the number of parameters with the number of arguments.',
      explanation: '`add` needs two arguments but the call passes only one. `add(2, 3)` is a valid call.'
    }
  ]
}
