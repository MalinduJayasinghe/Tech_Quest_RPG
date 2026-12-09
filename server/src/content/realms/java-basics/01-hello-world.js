module.exports = {
  title: 'Awakening: Hello, World',
  summary: 'Write and read your first Java program.',
  sections: [
    {
      type: 'text',
      body: 'Every Java program lives inside a **class**. Execution starts at a method called `main`. Inside it, `System.out.println` prints a line of text to the screen.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`
    },
    {
      type: 'text',
      body: 'Each statement ends with a semicolon `;`. Blocks of code are wrapped in curly braces `{ }`. Java is case-sensitive, so `System` and `system` are different things.'
    },
    {
      type: 'tip',
      body: '`println` prints the text and moves to a new line. `print` prints the text and stays on the same line.'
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
