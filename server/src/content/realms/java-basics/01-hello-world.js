module.exports = {
  title: 'Awakening: Hello, World',
  summary: 'Write and read your first Java program.',
  sections: [
    {
      type: 'text',
      body: 'Welcome, adventurer! Every hero starts with a first step, and in Java that first step is a tiny program that shows a message on the screen. If some words look strange, do not worry. We will unpack every one of them.'
    },
    {
      type: 'heading',
      body: 'What is a program?'
    },
    {
      type: 'text',
      body: `A **program** is a list of instructions that a computer follows one after another, from top to bottom. You write those instructions in a **programming language**.

Java is one of the most popular languages in the world. It is used to build Android apps, websites, games and much more.`
    },
    {
      type: 'heading',
      body: 'Your first Java program'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
      output: 'Hello, World!'
    },
    {
      type: 'text',
      body: 'That looks like a lot of words for one message, but there are only four ideas to learn right now.'
    },
    {
      type: 'list',
      items: [
        '`public class Main` creates a **class**, a container for your code. Think of it as the folder that holds your spell. Every Java program lives inside at least one class.',
        '`public static void main(String[] args)` is the **main method**. When the program runs, Java starts here, like the front door of a dungeon.',
        '`System.out.println("Hello, World!");` is a **statement**. It tells Java to print the text between the quotes.',
        'The curly braces `{ }` mark where a block of code begins and ends.'
      ]
    },
    {
      type: 'heading',
      body: 'Rules to remember'
    },
    {
      type: 'list',
      items: [
        'Every statement ends with a semicolon `;`.',
        'Text goes inside double quotes `" "`. Text in quotes is called a **string**.',
        'Java is **case-sensitive**: `System` and `system` are different things.',
        'The class name must match the file name, so the class `Main` lives in a file called `Main.java`.'
      ]
    },
    {
      type: 'heading',
      body: 'println or print?'
    },
    {
      type: 'text',
      body: '`println` prints the text and then moves to a new line. `print` prints the text and stays on the same line.'
    },
    {
      type: 'code',
      body: `System.out.println("Line one");
System.out.println("Line two");
System.out.print("Same ");
System.out.print("line");`,
      output: `Line one
Line two
Same line`
    },
    {
      type: 'heading',
      body: 'Comments'
    },
    {
      type: 'text',
      body: 'Anything after `//` on a line is a **comment**. Java ignores it, so you can leave notes for yourself and for other developers.'
    },
    {
      type: 'code',
      body: `// This line is a note, Java skips it
System.out.println("I can read this later!");`,
      output: 'I can read this later!'
    },
    {
      type: 'warning',
      body: 'Forgetting a semicolon or a closing brace is the most common beginner mistake. When Java refuses to run your code, look at the line the error points to and also at the line just above it.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A program is a list of instructions that run from top to bottom.',
        'Execution starts in the `main` method.',
        '`System.out.println` prints a line of text.',
        'Statements end with `;` and blocks use `{ }`.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which method is the starting point of a Java program?',
      options: ['start()', 'main()', 'run()', 'init()'],
      answer: 1,
      explanation: 'The JVM begins execution at `public static void main(String[] args)`.'
    },
    {
      id: 'c2',
      type: 'fill_blank',
      prompt: 'Complete the statement so it shows Hi on the screen.',
      code: 'System.out.___("Hi");',
      answers: ['println', 'print'],
      placeholder: 'method name',
      hint: 'It is a method of System.out that starts with "print".',
      explanation: 'Both `print` and `println` display text. `println` also adds a line break.'
    },
    {
      id: 'c3',
      type: 'order_lines',
      prompt: 'Put the lines in order to build a valid program.',
      lines: [
        'public class Main {',
        '    public static void main(String[] args) {',
        '        System.out.println("Quest accepted!");',
        '    }',
        '}'
      ],
      hint: 'The class wraps the method, and the method wraps the statement.',
      explanation: 'The class opens first, then `main`, then the statement. Braces close in the reverse order they were opened.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `System.out.println("Level");
System.out.println("Up!");`,
      answers: ['Level\nUp!'],
      hint: 'println ends each line, so there are two lines.',
      explanation: 'Each `println` prints its text and then starts a new line.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'Why does this line fail to compile?',
      code: 'System.out.println("Hello")',
      options: ['The semicolon is missing', 'println must be written Println', 'It needs curly braces', 'Nothing, it is valid'],
      answer: 0,
      explanation: 'Every Java statement must end with a semicolon `;`.'
    }
  ]
}
