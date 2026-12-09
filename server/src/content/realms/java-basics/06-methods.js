module.exports = {
  title: 'Spellbook: Methods',
  summary: 'Package code into reusable, named actions.',
  sections: [
    {
      type: 'text',
      body: 'A **method** is a named block of code you can run whenever you need it. It can take **parameters** as input and send back a **return value**.'
    },
    {
      type: 'code',
      body: `public static int damage(int power, int bonus) {
    return power + bonus;
}

public static void main(String[] args) {
    int hit = damage(10, 5);
    System.out.println(hit); // 15
}`
    },
    {
      type: 'text',
      body: 'A method header has a return type (`int`), a name (`damage`) and a parameter list (`int power, int bonus`). Use `void` when the method returns nothing. The `return` statement ends the method and hands the value back.'
    },
    {
      type: 'text',
      body: 'When you call a method, the arguments are matched to the parameters in order. Variables declared inside a method only exist inside that method.'
    },
    {
      type: 'tip',
      body: 'Name methods with verbs: `calculateDamage`, `printScore`.'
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
