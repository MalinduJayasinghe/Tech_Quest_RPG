module.exports = {
  title: 'Dodging Traps: Exceptions',
  summary: 'Catch errors with try, catch and finally, or throw your own.',
  xpBonus: 35,
  sections: [
    {
      type: 'text',
      body: 'Every adventurer meets traps: a missing step, a locked door, a monster in the dark. Programs meet problems too. An **exception** is an error that happens while the program runs. If nothing handles it, the program stops.'
    },
    {
      type: 'heading',
      body: 'Things that go wrong'
    },
    {
      type: 'list',
      items: [
        'Dividing by zero: `ArithmeticException`.',
        'Using an index outside an array: `ArrayIndexOutOfBoundsException`.',
        'Turning bad text into a number, like `"abc"`: `NumberFormatException`.',
        'Using something that is `null`: `NullPointerException`.'
      ]
    },
    {
      type: 'heading',
      body: 'try, catch and finally'
    },
    {
      type: 'list',
      items: [
        '`try` wraps the risky code.',
        '`catch` handles one kind of exception when it happens.',
        '`finally` runs no matter what, whether or not there was a problem.'
      ]
    },
    {
      type: 'code',
      body: `try {
    int x = 10 / 0;
    System.out.println("Unreachable");
} catch (ArithmeticException e) {
    System.out.println("Trap!");
} finally {
    System.out.println("Done");
}`,
      output: `Trap!
Done`
    },
    {
      type: 'text',
      body: 'As soon as the division fails, Java jumps out of the `try` block to the matching `catch`. The line after the failing one never runs.'
    },
    {
      type: 'heading',
      body: 'Catching the right exception'
    },
    {
      type: 'code',
      body: `try {
    int n = Integer.parseInt("abc");
    System.out.println(n);
} catch (NumberFormatException e) {
    System.out.println("Not a number");
}`,
      output: 'Not a number'
    },
    {
      type: 'text',
      body: 'You can write several `catch` blocks. Java uses the first one that matches the exception.'
    },
    {
      type: 'code',
      body: `try {
    int[] a = new int[2];
    a[2] = 5;
} catch (ArithmeticException e) {
    System.out.println("Math problem");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Bad index");
}`,
      output: 'Bad index'
    },
    {
      type: 'heading',
      body: 'Throwing your own'
    },
    {
      type: 'text',
      body: 'Use `throw` to raise an exception yourself when something is not allowed. The method `getMessage()` gives you the text you wrote.'
    },
    {
      type: 'code',
      body: `public class Main {
    static void setHp(int hp) {
        if (hp < 0) {
            throw new IllegalArgumentException("hp cannot be negative");
        }
        System.out.println("hp is " + hp);
    }

    public static void main(String[] args) {
        try {
            setHp(10);
            setHp(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
      output: `hp is 10
Error: hp cannot be negative`
    },
    {
      type: 'warning',
      body: 'Never leave a `catch` block empty. Hiding an error makes bugs very hard to find. At least print a message.'
    },
    {
      type: 'tip',
      body: 'When an uncaught exception crashes your program, read the error message from the top. It names the exception and the exact line that failed.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'An exception is a run-time error.',
        '`try`, `catch` and `finally` let you handle it.',
        'Catch the most specific exception you can.',
        '`throw` raises an exception on purpose.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which block runs whether or not an exception happened?',
      options: ['finally', 'catch', 'try', 'else'],
      answer: 0,
      explanation: '`finally` is the cleanup block. It always runs.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `try {
    int[] a = new int[2];
    a[2] = 5;
    System.out.println("saved");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("trap");
}`,
      answers: ['trap'],
      explanation: 'Index 2 does not exist in a two-slot array, so the exception jumps straight to the catch block.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `try {
    System.out.println("A");
    int x = 5 / 0;
    System.out.println("B");
} catch (ArithmeticException e) {
    System.out.println("C");
} finally {
    System.out.println("D");
}`,
      answers: ['A\nC\nD'],
      explanation: 'A prints, then the division fails so B is skipped. The catch prints C and finally prints D.'
    },
    {
      id: 'c4',
      type: 'fill_blank',
      prompt: 'Raise an exception of your own.',
      code: `___ new IllegalArgumentException("Bad value");`,
      answers: ['throw'],
      placeholder: 'keyword',
      explanation: '`throw` hands an exception object to Java so it can be caught.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'What happens to an exception that nothing catches?',
      options: [
        'The program stops and prints an error message',
        'It is silently ignored',
        'Java fixes the problem',
        'It turns into a warning'
      ],
      answer: 0,
      explanation: 'An uncaught exception travels up the call chain and ends the program with an error report.'
    },
    {
      id: 'c6',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: the bad number crashes the program instead of printing the message. Tap the buggy line.',
      lines: [
        'try {',
        '    int x = Integer.parseInt("abc");',
        '} catch (ArithmeticException e) {',
        '    System.out.println("bad number");',
        '}'
      ],
      bugLine: 2,
      hint: 'Which exception does parseInt throw for text that is not a number?',
      explanation: '`parseInt` throws a `NumberFormatException`, not an `ArithmeticException`, so the catch never matches.'
    },
    {
      id: 'c7',
      type: 'order_lines',
      prompt: 'Arrange the try/catch block.',
      lines: ['try {', '    riskyMove();', '} catch (Exception e) {', '    System.out.println("Handled");', '}'],
      explanation: 'The risky code goes in `try`, and the handler follows in `catch`.'
    }
  ]
}
